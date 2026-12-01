## Samasya

**Boxes aur arrows ki ek chhoti script (`new`, `=`, `.val`, `null`) chalao aur har `print` aur `same` line jo dikhati hai wo print karo.**

```text
Input              Output
11                 7
a = new 5          NO
b = a              YES
b.val = 7          9
print a            7
c = new 7
same a c
same a b
a = c
c.val = 9
print a
print b
```

`b = a` ek box ki taraf do arrows banata hai, to `b.val = 7` `a` se bhi dikhta hai. Box `a` aur `c` dono me 7 hai par wo alag boxes hain, to `same a c` `NO` hai.

## Samasya samjho

Turant code par mat koodo. Agar pehle ek system se samasya samjhoge, to baad me galti kam hogi.

> **Note:** Interview me code likhne se pehle apne sawaal poochho. Trace wale sawaalon me asli sawaal ye hai: "kya ye line ek box badalti hai, ya ek arrow hilati hai?"

Chalo statement ko uske **key hisson** me todte hain:

- Ek **variable** me arrow hota hai, number nahi.
- **Box** me number hota hai. Boxes sirf `new` se bante hain.
- `x = y` **arrow copy karta hai**. Box kabhi copy nahi karta.
- `x.val = v` **box badalta hai**. Wahan point karne wala har naam ise dekhta hai.
- `same` **boxes** ki tulna karta hai, numbers ki nahi.
- Jis variable ko kabhi kuch assign nahi hua wo `null` hai.

Koi logic likhne se pehle, chalo function ka dhaancha likh lete hain jise hum bharenge:

```cpp
vector<string> runScript(const vector<string>& lines) {
    // keep: for every name, which box it points to (or null)
    // keep: for every box, its number
    // for each line: change a box, move an arrow, or print
}
```

Har line abhi nahi pata, par ye pata hai ki do tables chahiye: naam se box, aur box se number.

### Input ke baare me sawaal

- Kya koi naam set hone se pehle use ho sakta hai? **Haan**, aur tab wo `null` hai.
- Kya `x.val = v` tab ho sakta hai jab `x` `null` ho? **Nahi**, input iska vaada karta hai.
- Kya numbers negative ho sakte hain? **Haan**, `-10^9` se `10^9` tak.
- Kitni lines? **20000 tak.**

### Output ke baare me sawaal

- `same` me do `null` naam? **YES.**
- Alag boxes me barabar numbers? **NO.**

Ab input aur output samajh aa gaye. Chalo hal dhoondhte hain.

## Hal tak pahuncho

Pehle kuch examples dekhte hain.

```text
p = new 3 / q = p / p = null / print p / print q   ->  null, 3
```

**Kyun ye example?** `p` ko `null` par le jaana sirf `p` ka arrow hilata hai. 3 wala box abhi bhi wahin hai, aur `q` abhi bhi usi tak le jaata hai.

```text
a = new 7 / b = new 7 / same a b   ->  NO
```

**Kyun ye example?** Barabar numbers, alag boxes. Ye Java ka `==` hai do aise objects par jinke fields barabar hain.

```text
a = new 1 / b = a / a = new 2 / print b   ->  1
```

**Kyun ye example?** `a = new 2` ek naya box banata hai aur `a` ko hilata hai. Ye us box ko nahi chhoota jo `b` ke paas abhi bhi hai.

Kuch observations:

- Har line theek teen me se ek kaam karti hai: **box banati hai**, **ek arrow hilati hai**, ya **ek box badalti hai**.
- Arrow ko box number ki tarah rakha ja sakta hai. Tab "same box?" bas un box numbers par "same number?" hai.
- Koi line kabhi box copy nahi karti. To hum boxes ke beech numbers kabhi copy nahi karte.

### Brute force

Sabse seedha tareeka hai language ko hi karne do. Python me har `new` ke liye ek asli `Box` object banao, naamon se objects (ya `None`) ki ek dictionary rakho, aur `same` ka jawab `is` se do. Script ka matlab bilkul yahi hai, aur yahi hamara `brute.py` hai. Ye sahi hai; bas arrows ko Python ke andar chhupa deta hai.

### Optimal

Chalo arrows ko dikhne layak banate hain. Har box ko ek id do `0, 1, 2, …` us kram me jisme `new` unhe banata hai.

- `ref[name]` = us box ki id jiski taraf naam point karta hai, ya `null` ke liye `-1`.
- `vals[id]` = box `id` ke andar ka number.

Tab har line ek step hai:

```python
if p[0] == "print":
    box = ref.get(p[1], -1)
    out.append("null" if box == -1 else str(vals[box]))
elif p[0] == "same":
    out.append("YES" if ref.get(p[1], -1) == ref.get(p[2], -1) else "NO")
elif p[0].endswith(".val"):
    vals[ref[p[0][:-4]]] = int(p[2])
elif p[2] == "new":
    vals.append(int(p[3]))
    ref[p[0]] = len(vals) - 1
elif p[2] == "null":
    ref[p[0]] = -1
else:
    ref[p[0]] = ref.get(p[2], -1)
```

Chalo pehle sample par, pehli line se, haath se chalate hain:

```text
a = new 5   vals = [5]       ref: a->0
b = a       vals = [5]       ref: a->0, b->0
b.val = 7   vals = [7]       box 0 changes
print a     prints 7         a->0 holds 7
c = new 7   vals = [7, 7]    ref: c->1
same a c    prints NO        0 != 1
same a b    prints YES       0 == 0
a = c       ref: a->1        only a moves
c.val = 9   vals = [7, 9]    box 1 changes
print a     prints 9
print b     prints 7         b still at box 0
```

> **Note:** `same a c` dekho: dono boxes me 7 hai, phir bhi jawab `NO` hai. Hum ids `0` aur `1` ki tulna karte hain, kabhi `vals[0]` aur `vals[1]` ki nahi.

Ek galat raasta jo dekhna chahiye: numbers ko seedha variables me rakho, taaki `b = a` 5 ko `b` me copy kare. Tab `b.val = 7` sirf `b` ko badalta hai, aur `print a` 7 ki jagah 5 print karta hai. **Seekh: objects par `b = a` arrow copy karta hai; uske baad ek box hai, do nahi.**

Doosra galat raasta `x = new v` me hai: "x ke paas pehle se box hai, to bas usme `v` likh do". Ye purana box har alias ke liye badal deta hai. Upar ke teesre example, `a = new 1 / b = a / a = new 2 / print b`, par ye 1 ki jagah 2 print karta hai. **Seekh: `new` hamesha naya box banata hai, aur sirf baayi taraf wala naam uski taraf jaata hai.**

## Code likho

Agar examples aur plan ho gaye, to ye hissa aasan hai. Likhne se pehle kuch sanity checks:

- Kya missing naam `-1` (`null`) padha jaata hai? Haan.
- Kya `same` box ids ki tulna karta hai, numbers ki nahi? Haan.
- Kya `new` hamesha ek naya box jodta hai? Haan.
- Kya numbers 64-bit ya kam se kam 32-bit signed me rakhe hain? Haan, `|v| ≤ 10^9` `int` me aa jaata hai.

[[code-tabs]]

Dekho ye hissa kitna chhota hai. Asli kaam sochne me tha.

## Jaancho aur seekho

Chalo pehle sample par code ko kadam-kadam chalte dekhte hain: `ref` (arrows) aur `vals` (boxes) ko ek-ek line par badalte dekho.

[[visual:drill-dry-run]]

### Time complexity kya hai?

Har line ek hash map lookup ya update aur ek array step hai, to har line ke liye average `O(1)`. Time complexity `O(m)` hai, plus lines ko todna.

### Space complexity kya hai?

`O(m)`: har line par zyada se zyada ek box aur har naam ki ek entry.

### Dilchasp observations

- Lesson ke do niyam hi poora program hain: **field assignment box badalta hai; variable assignment ek arrow hilata hai.**
- Jis box ki taraf koi arrow nahi bacha, wo bhi `vals` me hai. Java me garbage collector use free kar deta; C++ me wo leak hota.
- Do `null` naamon par `same` `YES` hai, bilkul Java ke `null == null` ki tarah.

### Aam galtiyan

- `x = y` par number copy karna: aliases badlav dekhna band kar dete hain.
- `same` me numbers ki tulna: alag boxes me barabar values `YES` bolti hain.
- `x = new v` par purana box dobara use karna: baaki aliases naya number dekhte hain.
- Kabhi set na hue naam par crash: use `null` padho.

### Edge cases jo hamare tests jaanchte hain

Set hone se pehle use hue naam, do `null` naamon par `same`, alag boxes me barabar numbers, apna box share karne wale naam par `new`, `x = y` ki lambi chains, negative numbers, aur 20000 lines.

### Interview follow-ups

- "`x.next = y` jodo taaki boxes boxes ki taraf point kar sakein." Ek doosra array `nxt[id]` rakho; wahi linked list hai.
- "Ant me kin boxes ki taraf koi arrow nahi bacha?" Wo boxes gino jinki taraf koi `ref` value point nahi karti: garbage collector yahi free karta hai.

**Reflection: har pointer puzzle aasan ho jaata hai jab tum do tables rakhte ho, naam se box aur box se value, aur har line se poochhte ho: kya ye box badalti hai, ya arrow hilati hai?**
