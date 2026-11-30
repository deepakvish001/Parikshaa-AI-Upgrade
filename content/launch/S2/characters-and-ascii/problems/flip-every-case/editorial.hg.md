## Samasya

**Text ki ek line Caps Lock on rehte hue type hui. Har letter ka case palto, aur baaki har character, spaces bhi, waisa hi chhodo. Function `flipLine` ke andar function `flipLetter` ka use karo.**

```text
Input        Output
tEA AT 4!    Tea at 4!
```

`t` `T` banta hai, aur `E`, `A`, `A`, `T` small bante hain. Dono spaces, `4` aur `!` nahi badalte.

## Samasya samjho

Turant code par mat koodo. Agar pehle ek system se samasya samjhoge, to baad me galti kam hogi.

> **Note:** Interview me code likhne se pehle apne sawaal poochho. "Kya input me spaces ho sakte hain?" ye to padhne ka tareeka bhi badal deta hai.

Chalo statement ko uske **key hisson** me todte hain:

- Hume **ek line** milti hai, aur usme **spaces ho sakte hain**. Ye zaroori hai: "ek word" padhne se baaki line kho jaati hai.
- Sirf **letters** badalte hain. Small letter capital banta hai, capital small.
- **Baaki sab waisa hi rehta hai**: digits, punctuation, aur har space, lagatar do bhi.
- Hum **utni hi lambai** ki line print karte hain.

Koi logic likhne se pehle, chalo code ka dhaancha likh lete hain jise hum bharenge:

```cpp
char flipLetter(char c) {
    // flip the case of a letter, return anything else unchanged
}

string flipLine(const string& s) {
    // build a new line with flipLetter on every character
}
```

Andar ka code abhi nahi pata. Par ye pata hai ki `flipLetter` ek character ka faisla karta hai aur `flipLine` bas line par chalta hai.

### Line ke baare me sawaal

- Kya ye khaali ho sakti hai? **Nahi**. Usme kam se kam 1 character hai.
- Kya usme spaces ho sakte hain? **Haan**, aur kai lagatar bhi. Bilkul shuru ya aakhir me nahi.
- Kya digits aur punctuation ho sakte hain? **Haan**: 32 se 126 tak koi bhi code.
- Kitni lambi? **10^5 characters tak.**

> **Note:** Spaces padhne ka tareeka badal dete hain. `cin >> s` aur `in.next()` pehle space par ruk jaate hain. C++ me `getline(cin, s)` aur Java me `readLine()` use karo.

### Output ke baare me sawaal

- Ek line, har character apni jagah par.
- Jis line me koi letter nahi, wo bilkul waisi hi bahar aati hai jaisi andar gayi.

Ab input aur output samajh aa gaye. Chalo hal dhoondhte hain.

## Hal tak pahuncho

Pehle kuch examples dekhte hain.

```text
ABC xyz   ->  abc XYZ
```

**Kyun ye example?** Ye sabse aasan case hai: ek word capitals ka aur ek small letters ka, aur ek space jo bacha rehna chahiye.

```text
2026 10 19   ->  2026 10 19
```

**Kyun ye example?** Isme ek bhi letter nahi, to kuch nahi badalna chahiye. Har character par lagaya gaya koi bhi formula yahan toot jaata hai.

```text
tEA AT 4!   ->  Tea at 4!
```

**Kyun ye example?** Isme dono case hain, do spaces, ek digit aur punctuation, aur ye itna chhota hai ki dimaag me chal jaaye. Haath se chalane ke liye hum yahi lenge.

Kuch observations:

- Capital aur uska small letter hamesha **32 door** hote hain: `'a' - 'A' = 32`.
- To ek hi letter dono groups me **ek hi position** par baitha hai: small ke liye `c - 'a'`, capitals ke liye `c - 'A'`.
- Har character ka faisla **apne aap me** hota hai.

### Brute force

Sabse seedha idea: dono alphabets likh lo, character ko unme se ek me dhoondho, aur doosre me usi jagah ka letter le lo.

```python
SMALL = "abcdefghijklmnopqrstuvwxyz"
CAPS = "ABCDEFGHIJKLMNOPQRSTUVWXYZ"

def flip_letter(c):
    if c in SMALL:
        return CAPS[SMALL.index(c)]
    if c in CAPS:
        return SMALL[CAPS.index(c)]
    return c
```

Ye sahi hai, aur iski shakal bhi sahi hai: group jaancho, phir badlo. Par har character 52 letters scan kar sakta hai, aur jo jagah ye dhoondhta hai wo wahi position hai jo `c - 'a'` seedha de deta hai.

### Optimal

Chalo letter ko uski position se doosre group me le jaate hain:

- small se capital: `c - 'a' + 'A'`;
- capital se small: `c - 'A' + 'a'`;
- baaki kuch bhi: `c` lautao.

```python
def flip_letter(c):
    if "a" <= c <= "z":
        return chr(ord(c) - ord("a") + ord("A"))
    if "A" <= c <= "Z":
        return chr(ord(c) - ord("A") + ord("a"))
    return c
```

C++ aur Java me result ko `(char)` se cast karo. Har `if` turant return karta hai, to letter sirf ek baar badalta hai.

Chalo `tEA AT 4!` par haath se chalate hain, index 0 se shuru karke:

- `t`: small, 116 - 97 + 65 = 84, jo `T` hai.
- `E`: capital, 69 - 65 + 97 = 101, jo `e` hai. `A` `a` banta hai.
- space: kisi group me nahi, waisa hi rehta hai.
- `A` `a` banta hai, `T` `t` banta hai.
- space waisa hi, `4` waisa hi, `!` waisa hi.

Nayi line hai `Tea at 4!`.

> **Note:** "Group jaancho, phir badlo" is poore chapter ka niyam hai. Formula sirf unhi characters par surakshit hai jinke liye wo bana hai.

Ek galat raasta jo dekhna chahiye: pehli koshish me log aksar do alag checks likhte hain, `if (small) c = capital; if (capital) c = small;`, aur dono `c` badalte hain. `t` ke liye pehla `if` use `T` banata hai, aur doosra `if` ek capital dekhkar use phir `t` bana deta hai. Har letter aakhir me small reh jaata hai. **Seekh: jab ek value ek ke baad ek do checks se mil sakti ho, to `else if` lagao, ya turant return karo.**

## Code likho

Agar examples aur plan ho gaye, to ye hissa aasan hai. Likhne se pehle kuch sanity checks:

- Kya hum **poori line** padhte hain? Haan: C++ me `getline`, Java me `readLine`, Python me `readline`.
- Kya `flipLetter` non-letters ke liye `c` waisa hi lautata hai? Haan, aakhri `return c`.
- Kya har letter **ek baar** badalta hai? Haan, har branch return karti hai.
- Kya hum har space rakhte hain, dohraye hue bhi? Haan: `flipLine` har character ko nayi line me copy karta hai.

[[code-tabs]]

Dekho ye hissa kitna chhota hai. Asli kaam sochne me tha.

## Jaancho aur seekho

Chalo pehle sample par code ko kadam-kadam chalte dekhte hain: har character, wo kya banta hai, aur nayi line kaise badhti hai.

[[visual:flip-case-dry-run]]

### Time complexity kya hai?

Har character par zyada se zyada chaar tulna aur ek jod, to har character `O(1)` aur `n` characters ki line ki time complexity `O(n)` hai.

### Space complexity kya hai?

Nayi line ke liye `O(n)`. Baaki sab `O(1)` hai.

### Dilchasp observations

- Kyunki gap 32 hai, `c ^ 32` bhi letter ka case palat deta hai. Ye achhi trick hai, par sirf group check ke **baad**: space par ye code 0 deta hai.
- `flipLetter` ko lines ka pata nahi, aur `flipLine` ko case ka. Kaam baantne se har hissa chhota rehta hai.
- Library me `toupper` aur `tolower` (C++) aur `Character.toUpperCase` (Java) hain. C++ me ye `int` lautate hain, to print se pehle cast karo.

### Aam galtiyan

- Har character par `c ^ 32` ya `c - 32` lagana.
- `cin >> s` ya `in.next()` se ek word padhna, jisse baaki line kho jaati hai.
- Do alag `if` jo `c` badalte hain, jisse small letters do baar palat jaate hain.
- C++ me bina cast ke `toupper(c)` print karna, jo ek number print karta hai.

### Edge cases jo hamare tests jaanchte hain

Ek small letter, ek non-letter, lagatar teen spaces, sirf digits aur spaces wali line, spaces ke beech akele capitals, words ke andar punctuation, dono letter groups ke padosi (`@`, `[`, `` ` ``, `{`), aur 100,000 characters ki lines.

### Interview follow-ups

- "Har word ka sirf pehla letter capital banao." Ek flag rakho "pichhla character space tha" aur sirf uske baad badlo.
- "Ise in place karo, bina nayi string ke." C++ me seedha `s[i]` badlo; Java ki `String` badal nahi sakti, to `char[]` lo.

**Reflection naye idea ko purane se jodta hai: "group jaancho, phir badlo" wahi pehra hai jo array padhne se pehle index jaanchna.**
