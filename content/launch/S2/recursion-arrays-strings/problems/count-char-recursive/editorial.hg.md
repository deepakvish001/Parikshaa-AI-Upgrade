## Samasya

**Har word aur letter `c` ke liye print karo ki word me `c` kitni baar aata hai (capital aur small letters alag hain), ek recursive function `countFrom(s, i, c)` se jo `s[i]` jaanchta hai aur baaki hisse ki ginti jodta hai.**

```text
Input       Output
2           1
Appa a      2
Kiwi i
```

`Appa` me sirf aakhri letter small `a` hai; capital `A` alag stencil hai. `Kiwi` me letter `i` index 1 aur index 3 par hai.

## Samasya samjho

Turant code par mat koodo. Agar pehle ek system se samasya samjhoge, to baad me galti kam hogi.

> **Note:** Interview me code likhne se pehle apne sawaal poochho. Kisi bhi text problem me "kya case se farq padta hai?" pehla sawaal hai. Yahan padta hai, aur galat jagah ek `.lower()` galat jawab deta hai.

Chalo statement ko uske **key hisson** me todte hain:

- Hume `t` **lines** milti hain, har ek me ek word aur ek letter `c`.
- Har line ke liye hum **ek ginti** print karte hain, jo 0 bhi ho sakti hai.
- `A` aur `a` **alag** hain. Hum sirf exact letter ginte hain. Ye zaroori hai.
- `countFrom(s, i, c)` hisse `s[i ..]` me ginta hai, recursively, word reference se.

Koi logic likhne se pehle, chalo code ka dhaancha likh lete hain:

```cpp
int countFrom(const string& s, int i, char c) {
    // base case: nothing left
    // recursive case: 1 or 0 for s[i], plus the count of the rest
}
```

Ye lesson wala array sum hai, ek badlaav ke saath: value `a[i]` jodne ki jagah, hum 1 jodte hain jab `s[i]` match kare aur 0 jab na kare.

### Words ke baare me sawaal

- Kya word me ek letter ho sakta hai? **Haan.**
- Mile-jule case? **Haan.** `HelloWorld` yahan ek normal word hai.
- Kitna lamba? **5000 letters tak**, to 5001 calls tak gehra. Saare words milakar zyada se zyada `2·10^5` letters.
- Kya `c` hamesha letter hai? **Haan**, `a` se `z` ya `A` se `Z`.

### Output ke baare me sawaal

- Kya ginti 0 ho sakti hai? **Haan**, jab `c` word me na ho. Hum 0 print karte hain.
- Kya ye poori lambai ho sakti hai? **Haan**, jab har letter `c` ho.

> **Note:** "`a` gino" aur "`a` ya `A` gino" do alag problems hain. Padho ki tumhare paas kaunsi hai. Doosri me **dono** taraf case badalna padta hai; pehli me bilkul nahi.

Ab input aur output samajh aa gaye. Chalo hal dhoondhte hain.

## Hal tak pahuncho

Pehle kuch examples dekhte hain.

```text
Z Z            ->  1
```

**Kyun ye example?** Ek letter jo match karta hai. `countFrom(s, 0, c) = 1 + countFrom(s, 1, c) = 1 + 0`.

```text
BANANA a       ->  0
```

**Kyun ye example?** Word `A` se bhara hai, par `c` small `a` hai, to jawab 0 hai. Case ignore karne wali ginti 3 kehti hai.

```text
Appa a         ->  1
Kiwi i         ->  2
```

**Kyun ye example?** Dono words me ek match **aakhri** index par hai, to jo base case ek letter pehle ruk jaata hai wo 0 aur 1 deta hai. `Appa` me capital `A` wala jaal bhi hai. Hum in do lines ko, pehle sample ko, haath se chalane ke liye lenge.

Kuch observations:

- `s[i ..]` ki ginti = akele `s[i]` ki ginti (0 ya 1) + `s[i + 1 ..]` ki ginti.
- Jab `i == n`, hissa khaali hai, aur khaali hisse me 0 matches hain.
- Har letter theek ek baar jaancha jaata hai.

### Brute force

Ek loop, characters chapter jaisa, ya Python ka built-in:

```python
answer = w.count(c)
```

Ye sahi hai, aur `str.count` case-sensitive hai, jaisa hume chahiye. Par ye idea chhupa deta hai. Hume ginti khud banani hai, har call me ek index.

### Optimal

Hum **leap of faith** lagate hain. Maan lo `countFrom(s, i + 1, c)` pehle se baaki ki ginti lautata hai. To `countFrom(s, i, c)` bas ek letter dekhta hai:

```python
def count_from(s, i, c):
    if i == len(s):
        return 0
    here = 1 if s[i] == c else 0
    return here + count_from(s, i + 1, c)
```

**Base case** `i == n` hai: 0 lautao. **Recursive case** letter `s[i]` ko 0 ya 1 me badalta hai aur baaki ki ginti jodta hai. Comparison `s[i] == c` exact hai, to `A` kabhi `a` se match nahi karta.

Chalo ise `Appa` aur `c = a` par haath se chalate hain, `i = 0` se shuru karke:

```text
countFrom(s, 0): s[0] = A, here = 0      returns 0 + 1 = 1
  countFrom(s, 1): s[1] = p, here = 0    returns 0 + 1 = 1
    countFrom(s, 2): s[2] = p, here = 0  returns 0 + 1 = 1
      countFrom(s, 3): s[3] = a, here = 1   returns 1 + 0 = 1
        countFrom(s, 4): base case       returns 0
```

To `Appa` 1 deta hai. `Kiwi` aur `c = i` ke liye neeche jaate waqt `here` `0, 1, 0, 1` hai, aur wapas aate waqt jod `1, 1, 2, 2` hain. Hum 2 print karte hain.

> **Note:** `Appa` ka match **sabse gehre** frame me milta hai jiske paas abhi letter hai, `countFrom(s, 3)`. Uska 1 phir teen frames se upar jaata hai jo har ek 0 jodte hain. Agar recursion index 3 par ruk jaata, to wo 1 kabhi banta hi nahi.

Ek galat raasta jo dekhna chahiye: aam pehla version base case `if i == n - 1: return 0` lagata hai, kyunki "index `n - 1` aakhri hai". `Appa` par ye 0 lautata hai: akela match wahi letter hai jo ye chhod deta hai. **Seekh: "end ke paar" matlab `i == n`. `i == n - 1` wale base case ko bhi `s[n - 1]` dekhna padta hai, aur wahan 0 lautana us letter ko phenk deta hai.**

## Code likho

Agar examples aur plan ho gaye, to ye hissa aasan hai. Likhne se pehle kuch sanity checks:

- Kya base case `i == n` hai, jo 0 lautata hai? Haan.
- Kya comparison exact hai, bina `tolower` ya `.lower()` ke? Haan.
- Kya hum word aur `c` ko do alag tokens ki tarah padhte hain? Haan: C++ me `cin >> w >> c`, Java me do `next()` calls.
- Kya C++ me word `const string&` se jaata hai? Haan, har call me koi copy nahi.
- Kya gehraai surakshit hai? Zyada se zyada 5001 frames; Python apni limit 20000 karta hai.

[[code-tabs]]

Dekho ye hissa kitna chhota hai. Asli kaam base case aur exact comparison me tha.

## Jaancho aur seekho

Chalo pehle sample par code ko chalte dekhte hain: har frame ek letter dekhta hai, aur base case jod ko upar wapas bhejna shuru karta hai.

[[visual:count-char-recursive-dry-run]]

### Time complexity kya hai?

`n` lambai ka word `n + 1` calls karta hai, har ek `O(1)`. Saari lines par ye `O(total length)` hai, zyada se zyada lagbhag `2·10^5` calls, to time complexity linear hai.

### Space complexity kya hai?

Ek word ke liye call stack par `n + 1` frames tak, to `O(n)`. Loop version ko `O(1)` chahiye.

### Dilchasp observations

- Ginna jodna hi hai: har letter 0 ya 1 ban jaata hai, aur hum unhe jodte hain. Shakal lesson ke `sumFrom` jaisi hi hai.
- Kaam bant jaata hai: comparison **neeche** jaate waqt hota hai, jod **wapas** aate waqt.
- Base case khaali hisse ke liye 0 lautata hai, wahi identity jo sum me thi.

### Aam galtiyan

- `i == n - 1` par base case jo 0 lautata hai: aakhri letter chhoot jaata hai.
- Lower case me compare karna jab problem kehti hai ki case se farq padta hai.
- Har call me `s.substr(1)` bhejna: sahi hai, par har baar baaki hissa copy hota hai, `O(n²)`.
- `c` ko `getline` se padhna aur letter ki jagah space ya newline paana.

### Edge cases jo hamare tests jaanchte hain

Ek letter wale words, aisa word jisme har letter match kare, sirf doosre case wala word, match sirf shuru me ya sirf end me, 0 ki ginti, 5000 letters wale words, aur ek letter wale 1000 words.

### Interview follow-ups

- "`c` ko dono case me gino." `tolower(s[i]) == tolower(c)` compare karo, dono taraf.
- "Pehle `c` ka index lautao, ya -1." Base case -1 lautata hai, aur match milte hi `i` lautao, aur gehre mat jao.

**Reflection naye idea ko purane se jodta hai: characters chapter ka ginti wala loop har match par counter me 1 jodta hai; recursion har letter ko 0 ya 1 bana deta hai aur jodne ka kaam call stack ko de deta hai.**
