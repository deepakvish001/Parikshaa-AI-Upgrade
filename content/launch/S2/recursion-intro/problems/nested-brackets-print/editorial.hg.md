## Samasya

**Har depth `d` ke liye `d` opening brackets aur phir `d` closing brackets print karo, ek recursive function `brackets(d) = "(" + brackets(d − 1) + ")"` se banakar. Depth 0 ek khaali line hai.**

```text
Input    Output
3        (())
2
0        ((()))
3
```

Depth 2 matlab dabbe ke andar dabba: `(())`. Depth 0 me koi dabba nahi, to uski line khaali hai. Depth 3 `((()))` hai.

## Samasya samjho

Turant code par mat koodo. Agar pehle ek system se samasya samjhoge, to baad me galti kam hogi.

> **Note:** Interview me code likhne se pehle apne sawaal poochho. Jab output ek tasveer ho, to pehle sabse chhoti tasveer poochho: wahi aksar tumhara base case hoti hai.

Chalo statement ko uske **key hisson** me todte hain:

- Hume `t` **depths** milti hain.
- Har depth `d` se **ek line** banti hai: `d` baar `(`, phir `d` baar `)`.
- Pairs **nested** hain, ek ke andar doosra, agal-bagal nahi.
- `d = 0` se ek **khaali line** banti hai, par line phir bhi hoti hai.
- String **recursion** se banti hai: `d − 1` ke jawab ke charon taraf ek pair.

Koi logic likhne se pehle, chalo function ka dhaancha likh lete hain jise hum bharenge:

```cpp
string brackets(int d) {
    // base case: d == 0, no box
    // recursive case: one pair around the smaller packing
}
```

Har line abhi nahi pata. Par ye pata hai ki ye ek depth leta hai aur ek string lautata hai, aur `d − 1` ke saath khud ko bulata hai.

### Input ke baare me sawaal

- Kya `d` 0 ho sakta hai? **Haan**, aur tab hum khaali line print karte hain.
- `d` kitna bada ho sakta hai? **2000.** Tab line me 4000 characters hote hain, aur recursion 2001 frames gehri hai.
- Kul kitni depths? **1000 tak**, aur unka jod zyada se zyada 200000, to output chhota rehta hai.

### Output ke baare me sawaal

- Kya brackets ke beech space hai? **Nahi.**
- Kya `d = 0` ki line chhod di jaati hai? **Nahi**: wo khaali line hai, taaki agla jawab apni line par rahe.

> **Note:** "0 ke liye kya print karun?" asli sawaal hai, chhoti baat nahi. Agar khaali line chhod di, to uske baad ka har jawab ek line upar khisak jaata hai aur sab galat maane jaate hain.

Ab input aur output samajh aa gaye. Chalo hal dhoondhte hain.

## Hal tak pahuncho

Pehle kuch examples dekhte hain.

```text
d = 0   ->  (empty line)
```

**Kyun ye example?** Ye sabse chhota input hai, aur yahi base case deta hai: khaali string.

```text
d = 1   ->  ()
```

**Kyun ye example?** Ek dabba. Ye khaali string ke charon taraf ek pair hai: `"(" + "" + ")"`.

```text
d = 3   ->  ((()))
```

**Kyun ye example?** Yahan nesting sach me dikhti hai. Agal-bagal hota to `()()()`, jo galat hai. Ise aise dekho: `(` + `(())` + `)`: depth-2 ka jawab, ek baar aur lapeta hua.

Haath se chalane ke liye hum pehla sample lenge: isme ek normal depth, khaali case, aur ek gehri depth hai.

Kuch observations:

- Har jawab me ek kam wala jawab beech me **shaamil** hai.
- Pehla aadha sirf `(` hai aur doosra aadha sirf `)`. Aakhri `(` se pehle koi `)` nahi aata.
- Line ki lambai `2d` hai.

### Brute force

Sabse seedha idea string repetition hai: `d` opening brackets, phir `d` closing.

```python
line = "(" * d + ")" * d
```

Ye sahi aur chhota hai. Par ye nesting chhupa deta hai, aur ye chapter samasya ko apni chhoti copy ki tarah dekhne ka hai.

### Optimal

Chalo **leap of faith** lete hain. Maan lo `brackets(d − 1)` pehle se depth `d − 1` ki packing lautata hai. Depth `d` ki packing uske upar ek aur dabba hai.

- **Base case:** `d == 0`. Khaali string `""` lautao.
- **Recursive case:** `"(" + brackets(d − 1) + ")"` lautao.

```python
def brackets(d):
    if d == 0:
        return ""
    return "(" + brackets(d - 1) + ")"
```

Chalo `d = 3` par haath se chalate hain aur call stack banate hain:

```text
brackets(3)  waits
  brackets(2)  waits
    brackets(1)  waits
      brackets(0)  base case, returns ""
    brackets(1)  returns "(" + "" + ")" = ()
  brackets(2)  returns "(" + "()" + ")" = (())
brackets(3)  returns "(" + "(())" + ")" = ((()))
```

Har frame andar wali string ka intezaar karta hai, phir **uske pehle ek `(` aur uske baad ek `)`** jodta hai. Sabse andar ka pair sabse pehle banta hai, base case ke theek upar wale frame se.

> **Note:** Frame 3 ka `(` pehla character hai aur uska `)` aakhri. Frame 3 sabse pehle "khulta" hai aur sabse baad me "band" hota hai, bilkul call ki tarah: pehle shuru, aakhir me khatam.

Ek galat raasta jo dekhna chahiye: pair ko chhote jawab ke charon taraf nahi, uske **bagal me** rakh do.

```python
def brackets(d):
    if d == 0:
        return ""
    return "()" + brackets(d - 1)
```

`d = 1` ke liye ye `()` deta hai, jo sahi hai. `d = 3` ke liye ye `()()()` deta hai: teen dabbe ek line me, ek ke andar doosra nahi. Ek aur galat raasta hai base case jo `"()"` lautaye: tab har jawab me ek pair zyada hota hai, aur `d = 0` khaali line ki jagah `()` print karta hai. **Seekh: sabse chhota case (base) aur uske baad ka pehla case (ek lapet) haath se jaancho.**

## Code likho

Agar examples aur plan ho gaye, to ye hissa aasan hai. Likhne se pehle kuch sanity checks:

- Kya base case **khaali** string lautata hai? Haan.
- Kya recursive case pair ko andar wali string ke **charon taraf** rakhta hai? Haan: `(` pehle, `)` baad me.
- Kya `d = 0` phir bhi ek line print karta hai? Haan, hum khaali string aur newline print karte hain.
- Kya gehraai surakshit hai? Zyada se zyada 2001 frames.

C me hum string banane ki jagah print karte hain: call se pehle `(` aur call ke baad `)`. Idea wahi hai, aur ye lesson ka "call se pehle / call ke baad" niyam dikhata hai.

[[code-tabs]]

Dekho ye hissa kitna chhota hai. Asli kaam sochne me tha.

## Jaancho aur seekho

Chalo pehle sample par code ko kadam-kadam chalte dekhte hain: base case khaali string lautata hai, aur har frame use ek baar aur lapet'ta hai.

[[visual:brackets-dry-run]]

### Time complexity kya hai?

`d + 1` calls hain, par har ek andar wali string copy karke lambi string banati hai: `2 + 4 + ... + 2d`, lagbhag `d²` characters. To Time complexity har line ke liye `O(d²)` hai, `d = 2000` ke liye zyada se zyada lagbhag 4 million character copies. C wala version, jo print karta hai, `O(d)` hai.

### Space complexity kya hai?

Stack par `d + 1` frames, aur banti hui strings: purani strings free hon to kisi bhi pal `O(d)`, aur output.

### Dilchasp observations

- Pehle `d` characters **neeche jaate waqt** frames se aate hain (call se pehle wala `(`), aur aakhri `d` **upar aate waqt** (call ke baad wala `)`). C version ye saaf dikhata hai.
- `+` se string banana aasan hai par bahut copy karta hai. `d = 2000` ke liye theek; `d = 10^6` ke liye tum print karte ya builder use karte.
- Ye shakal, "kholo, andar ka kaam karo, band karo", kai nested cheezon ki hai: brackets, folders ke andar folders, khud function calls.

### Aam galtiyan

- Pairs agal-bagal: `()()()`.
- Base case `"()"`: har jagah ek pair zyada.
- `d = 0` ki line chhod dena: baad ka har jawab ek line upar.
- Brackets ke beech spaces print karna.

### Edge cases jo hamare tests jaanchte hain

`d = 0` akela aur doosri depths ke beech, `d = 1`, `d = 2`, sabse bada `d = 2000`, lagaataar kai zeros, aur ek test me 1000 depths.

### Interview follow-ups

- "Iske badle `d` pairs agal-bagal print karo." `"()" + brackets(d − 1)` lautao: upar wala galat raasta sahi jawab ban jaata hai.
- "Jaancho ki brackets ki ek string aise nested hai ya nahi." Aage se ek `(` aur peeche se ek `)` hatao, aur beech wale ko recursion se jaancho.

**Reflection naye idea ko purane se jodta hai: strings chapter ka `+` se string banana, aur is lesson ka call stack, milkar khud stack ki tasveer banate hain: har pair ek frame hai.**
