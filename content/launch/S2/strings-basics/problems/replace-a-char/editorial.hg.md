## Samasya

**Tumhe ek word `s` aur do characters `x` aur `y` milte hain. Word ko har `x` ki jagah `y` lagaakar print karo. Function `replaceChar(s, x, y)` likho: C++ me `s` ko wahin badlo, Java aur Python me nayi string banao.**

```text
Input          Output
malayalam      meleyelem
a e
```

Word me `a` indexes 1, 3, 5 aur 7 par hai. Har ek `e` ban jaata hai; `m` aur `l` letters waise hi rehte hain.

## Samasya samjho

Turant code par mat koodo. Agar pehle ek system se samasya samjhoge, to baad me galti kam hogi.

> **Note:** Interview me code likhne se pehle apne sawaal poochho. Yahan poochho: "Kya mujhe mili hui string badalni hai, ya nayi lautani hai?" Jawab bhasha par tika hai, aur yahi is samasya ki asli seekh hai.

Chalo statement ko uske **key hisson** me todte hain:

- Hume **ek word** `s` milta hai, phir **do characters** `x` aur `y`.
- **Har** `x` `y` banta hai, sirf pehla nahi.
- Baaki har character apni jagah **waisa hi rehta hai**.
- Match **bilkul** hona chahiye: `a` aur `A` alag characters hain.

Koi logic likhne se pehle, chalo code ka dhaancha likh lete hain jise hum bharenge:

```cpp
void replaceChar(string& s, char x, char y) {
    // change every x in s to y, in place
}
```

```java
static String replaceChar(String s, char x, char y) {
    // a String cannot change: build and return a new one
}
```

Andar ka code abhi nahi pata. Par ye pata hai ki andar kya jaata hai, bahar kya aata hai, aur ye ki C++ aur Java alag dikhenge, kyunki C++ ki `string` badal sakti hai aur Java ki `String` nahi.

### Word ke baare me sawaal

- Kya word khaali ho sakta hai? **Nahi**. Kam se kam 1 character.
- Ye kitna lamba ho sakta hai? **2·10^5 characters tak.** Hume ek pass chahiye, loop ke andar koi copy nahi.
- Kaunse characters? **Letters aur digits.**

### `x` aur `y` ke baare me sawaal

- Kya `x` word me na ho, aisa ho sakta hai? **Haan**. Tab word bina badle print hota hai.
- Kya `x` aur `y` barabar ho sakte hain? **Haan**. Tab bhi kuch nahi badalta.
- Kya `y` pehle se word me ho sakta hai? **Haan**. Wo characters rehte hain; hum sirf `x` dhoondhte hain.

Ab input aur output samajh aa gaye. Chalo hal dhoondhte hain.

## Hal tak pahuncho

Pehle kuch examples dekhte hain.

```text
malayalam, x = a, y = e  ->  meleyelem
```

**Kyun ye example?** `x` chaar baar aata hai, faila hua. Ye us code ko pakadta hai jo pehle badlaav ke baad ruk jaata hai.

```text
banana, x = a, y = o     ->  bonono
```

**Kyun ye example?** Aakhri character `x` hai. Ye us loop ko pakadta hai jo ek index pehle ruk jaata hai.

```text
Banana, x = B, y = b     ->  banana
```

**Kyun ye example?** Sirf capital `B` match karta hai. Ye jaanchta hai ki match bilkul ho.

Chalo `malayalam` ko haath se chalate hain, index 0 se shuru karke:

- index 0: `m`. `a` nahi. Rehta hai.
- index 1: `a`. Match: ye `e` ban jaata hai. Ab `melayalam`.
- index 2: `l`. Rehta hai.
- index 3: `a`. `e` ban jaata hai. Ab `meleyalam`.
- indexes 4 se 8: `y` rehta hai, index 5 ka `a` `e` banta hai, `l` rehta hai, index 7 ka `a` `e` banta hai, `m` rehta hai.
- Aakhir me: `meleyelem`.

Kuch observations:

- Hum **har** index ek baar dekhte hain. Unme se koi bhi `x` ho sakta hai.
- Ek index ka badlaav kabhi doosre index par asar nahi karta.
- Word ki length kabhi nahi badalti, isliye jawab unhi boxes me aa jaata hai.

### Brute force

Ek seedha idea: khaali string se jawab banao, ek-ek character jodkar.

```python
result = ""
for ch in s:
    if ch == x:
        result = result + y
    else:
        result = result + ch
```

Ye sahi hai. Par `result + y` har baar ek **nayi** string banata hai, aur Java me (ya Python ke kuch cases me) ye ab tak bana sab kuch copy karta hai. 2·10^5 characters ke liye ye lagbhag 2·10^10 character copies ho sakti hain, bahut dheema.

### Optimal

Poori string nahi, boxes badlo:

- **C++**: `string` badal sakti hai, to seedha `s[i] = y`. Koi copy nahi.
- **Java**: ek baar `char[] chars = s.toCharArray()` me copy karo, `chars[i] = y` badlo, phir `new String(chars)`.
- **Python**: ek baar `chars = list(s)` me copy karo, use badlo, phir `"".join(chars)`.

```python
def replace_char(s, x, y):
    chars = list(s)
    for i in range(len(chars)):
        if chars[i] == x:
            chars[i] = y
    return "".join(chars)
```

Java me `s.replace(x, y)` bhi hai, jo yahi kaam karta hai. Ek galat raasta jo dekhna chahiye: `s.replace(x, y);` ko akeli line me likhna aur phir `s` print karna. Program **purana** word print karta hai, kyunki Java ki `String` kabhi nahi badalti: `replace` nayi string banakar lautata hai, aur ye code use phenk deta hai. Sudhaar hai `s = s.replace(x, y);`. **Seekh: Java me String ka har "badlaav" tumhe ek nayi String deta hai. Agar use rakha nahi, to wo kho gaya.** Ek aur aam fisalan hai pehle badlaav ke baad `break`, jo loop ko jaldi rok deta hai.

> **Note:** Yahi jaal Python me bhi hai: `s.replace("a", "e")` nayi string lautata hai aur `s` ko waisa hi chhod deta hai. Java, Python aur JavaScript me strings *immutable* hain.

## Code likho

Agar examples aur plan ho gaye, to ye hissa aasan hai. Likhne se pehle kuch sanity checks:

- Kya loop **har** index par chalta hai, 0 se `n - 1` tak? Haan.
- Kya badlaav ke baad koi `break` nahi? Haan.
- Java aur Python me kya **nayi** string lautai aur print hui? Haan.
- Kya comparison bilkul hai, bina case badle? Haan.

[[code-tabs]]

Dekho ye hissa kitna chhota hai. Asli kaam sochne me tha.

## Jaancho aur seekho

Chalo pehle sample par code ko kadam-kadam chalte dekhte hain: har mila hua `a` aur uska badlaav, aur aakhir me nayi string.

[[visual:replace-char-dry-run]]

### Time complexity kya hai?

Har character par ek comparison, aur zyada se zyada ek badlaav, to Time complexity `O(n)` hai.

### Space complexity kya hai?

C++ me `O(1)` extra, kyunki hum `s` ko hi badalte hain. Java aur Python me ek copy (char array ya list) ke liye `O(n)`, jo zaroori hai kyunki string badal nahi sakti.

### Dilchasp observations

- **Mutable** (C++ `string`) aur **immutable** (Java `String`, Python `str`) ek asli design choice hai. Immutable strings share karna safe hai; mutable strings badalna sasta hai.
- Ek baar array me copy karke badalna immutable string ko "edit" karne ka standard tareeka hai. Java ka `StringBuilder` bhi yahi idea hai, aur agle ke baad wala chapter ise bahut use karta hai.
- Loop ke andar `+` se string banana classic dheema pattern hai. Use karne se pehle copies gino.

### Aam galtiyan

- Pehle badlaav ke baad `break`.
- Java ya Python me `s.replace(x, y)` bulana aur nateeja na rakhna.
- `n - 2` par rukne wala loop, jo aakhri index chhod deta hai.
- `x` ya `y` ka case badal dena.

### Edge cases jo hamare tests jaanchte hain

Ek character ka word, 2·10^5 characters ka sabse lamba word jisme har character `x` hai, aakhri index par `x`, `x` ka na hona, `x` ka `y` ke barabar hona, word me capital roop ke saath small `x`, digits, aur aisa `y` jo pehle se word me hai.

### Interview follow-ups

- "Poori substring badlo, jaise har `ab` ko `xy`." Ab ek match do boxes leta hai, isliye tay karna padega ki overlap hone par kya ho.
- "Har `x` ko `y` se aur har `y` ko `x` se badlo." Dono ek hi pass me badlo, har index par asli character dekhkar faisla karo.

**Reflection naye idea ko purane se jodta hai: characters badalna array update wala loop `a[i] = new value` hi hai, aur naya idea ye hai ki kuch bhashayein tumhe badalne ke liye array deti hain jabki kuch nayi string banwaati hain.**
