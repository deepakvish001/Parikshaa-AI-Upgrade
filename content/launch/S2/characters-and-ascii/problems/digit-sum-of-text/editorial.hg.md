## Samasya

**Ek code letters aur digits se bana hai. Uske digits ka jod aur uske letters ki ginti print karo, aur iske liye function `digitSum` aur function `letterCount` ka use karo.**

```text
Input      Output
KA05MX9    14 4
```

Digits 0, 5 aur 9 hain, aur 0 + 5 + 9 = 14. Letters K, A, M aur X hain, to 4 hain.

## Samasya samjho

Turant code par mat koodo. Agar pehle ek system se samasya samjhoge, to baad me galti kam hogi.

> **Note:** Interview me code likhne se pehle apne sawaal poochho. Yahan jawab batate hain ki characters ke kaunse groups jaanchne hain.

Chalo statement ko uske **key hisson** me todte hain:

- Hume **ek word** milta hai: letters aur digits kisi bhi kram me mile hue.
- Hum **do numbers** print karte hain: pehle digit sum, phir letter count.
- Digit **apni value** jodta hai, apna code nahi. Ye zaroori hai: character `7` 55 ki tarah rakha jaata hai, aur hume 7 jodna hai.
- **Dono case letters hain.** `K` aur `k` dono ginti me 1 jodte hain.

Koi logic likhne se pehle, chalo code ka dhaancha likh lete hain jise hum bharenge:

```cpp
int digitSum(const string& s) {
    // add the value of every digit in s
}

int letterCount(const string& s) {
    // count the characters of s that are letters
}
```

Andar ka code abhi nahi pata. Par ye pata hai ki dono poora word lete hain aur ek number lautate hain.

### Code ke baare me sawaal

- Kya ye khaali ho sakta hai? **Nahi**. Usme kam se kam 1 character hai.
- Kitna lamba ho sakta hai? **10^5 characters tak.**
- Kya usme spaces ya punctuation ho sakte hain? **Nahi**. Sirf digits aur letters.
- Kya usme ek bhi digit na ho, aisa ho sakta hai? **Haan**. Tab jod 0 hai.
- Jod kitna bada ho sakta hai? **Zyada se zyada 9 · 10^5**, jab har character `9` ho. Ye `int` me aa jaata hai.

> **Note:** "Jawab kitna bada ho sakta hai?" ye sawaal har baar poochho jab cheezein jod rahe ho. Yahan `int` kaafi hai, par agar code 10^9 characters lamba hota to nahi hota.

### Output ke baare me sawaal

- Ek line, do numbers, beech me ek space.
- Digit `0` bhi digit hai, par wo jod me 0 jodta hai.

Ab input aur output samajh aa gaye. Chalo hal dhoondhte hain.

## Hal tak pahuncho

Pehle kuch examples dekhte hain.

```text
a1b2c3    ->  6 3
```

**Kyun ye example?** Ye sabse aasan case hai: small letters aur chhote digits baari-baari se, aur jawab dimaag me jaancha ja sakta hai.

```text
0000      ->  0 0
```

**Kyun ye example?** Code me chaar digits hain, par jod 0 hai, aur letters bilkul nahi. Dono jawab 0 hain, alag-alag wajah se.

```text
KA05MX9   ->  14 4
```

**Kyun ye example?** Isme capital letters hain, ek `0` hai jo kuch nahi jodta, aur digits poore word me bikhre hain. Haath se chalane ke liye hum yahi lenge.

Kuch observations:

- Har character **ya to digit hai ya letter**. To use chhaantne ke liye ek check kaafi hai.
- Digits `'0'..'9'` ke codes 48 se 57 hain, **kram me aur beech me koi gap nahi**. To `c - '0'` digit ki value hai.
- Dono letter groups 65 se 90 aur 97 se 122 hain.

### Brute force

Sabse seedha idea: digits aur letters ko likh lo, aur har character ko usme dhoondho.

```python
DIGITS = "0123456789"

def digit_sum(s):
    total = 0
    for c in s:
        if c in DIGITS:
            total += DIGITS.index(c)
    return total
```

`"0123456789"` me `7` ki jagah 7 hai, to `index` value de deta hai. Ye sahi hai. Par har character list scan kar sakta hai, aur letters ke liye 52 characters ki list bhi chahiye. Ye isliye chalta hai kyunki list kram me hai, aur yahi idea codes hume muft me dete hain.

### Optimal

Chalo seedha codes ka use karte hain. Character `c` digit hai jab `'0' <= c && c <= '9'`, aur tab uski value `c - '0'` hai. Wo letter hai jab wo `'a'..'z'` me ya `'A'..'Z'` me ho.

```python
def digit_sum(s):
    total = 0
    for c in s:
        if "0" <= c <= "9":
            total += ord(c) - ord("0")
    return total

def letter_count(s):
    count = 0
    for c in s:
        if "a" <= c <= "z" or "A" <= c <= "Z":
            count += 1
    return count
```

Chalo `KA05MX9` par haath se chalate hain, index 0 se shuru karke:

- `digit_sum`: `K`, `A` chhoot jaate hain. `0`: 48 - 48 = 0, total 0. `5`: 53 - 48 = 5, total 5. `M`, `X` chhoot jaate hain. `9`: 57 - 48 = 9, total 14.
- `letter_count`: `K` 1, `A` 2, `M` 3, `X` 4. Digits chhoot jaate hain.
- Hum `14 4` print karte hain.

> **Note:** Check pehle aata hai, ghatao baad me. `'K' - '0'` 27 hai, aur agar check galat ho to ye jod me pahunch jaayega.

Ek galat raasta jo dekhna chahiye: pehli koshish me log aksar khud `c` jod dete hain, `total += c`. C++ aur Java me ye compile ho jaata hai, kyunki `char` ek number hai. Par `KA05MX9` par ye 48 + 53 + 57 = 158 jodta hai. **Seekh: digit character uski value nahi hai. `c - '0'` `'7'` ko 7 banata hai.**

## Code likho

Agar examples aur plan ho gaye, to ye hissa aasan hai. Likhne se pehle kuch sanity checks:

- Kya digit check `&&` se likha hai? Haan. `||` ke saath ye har character ke liye true hai.
- Kya hum `'0'` ghatate hain, 48 nahi? Dono chalte hain, par `'0'` apna matlab batata hai.
- Kya `letterCount` **dono** groups jaanchta hai? Haan.
- Kya dono jawab 0 se shuru hote hain, taaki bina digits wala code 0 print kare? Haan.

[[code-tabs]]

Dekho ye hissa kitna chhota hai. Asli kaam sochne me tha.

## Jaancho aur seekho

Chalo pehle sample par code ko kadam-kadam chalte dekhte hain: har digit jod me judta hai, phir har letter gina jaata hai.

[[visual:digit-sum-dry-run]]

### Time complexity kya hai?

`digitSum` word par ek baar chalta hai aur `letterCount` ek baar aur. Har character par kuch tulna hoti hain, to `n` characters ke code ki time complexity `O(n)` hai.

### Space complexity kya hai?

`O(1)` extra: do counters. Word khud input hai.

### Dilchasp observations

- `c - '0'` text se numbers tak ka pul hai. Iska use tum bahut bade numbers padhne me karoge jo kisi `long` me nahi aate.
- Do chhote functions ek bade loop se test karne me aasan hain: jod aur ginti alag-alag jaanch sakte ho.
- Kyunki har character digit ya letter hai, `letterCount(s)` lambai me se digits ki ginti ghatane ke barabar bhi hai. Seedha ginna zyada saaf hai aur phir bhi `O(n)` hai.

### Aam galtiyan

- `c - '0'` ki jagah code `c` jodna.
- Har character ko letter ginna, digits ko bhi.
- `c >= '0' || c <= '9'` likhna, jo hamesha true hai.
- Sirf `'a'..'z'` jaanchna, jisse capital letters chhoot jaate hain.

### Edge cases jo hamare tests jaanchte hain

Akela `0`, akela letter, sirf zeros, sirf letters, har digit ek baar, har group ke sire (`a`, `Z`, `0`, `9`), aur 100,000 characters ke codes, jinme ek poora `9`s ka hai (jod 900,000).

### Interview follow-ups

- "Kya ye 10^5 digits ka number 3 se divisible hai?" `c - '0'` se digits jodo aur jod ka `% 3` jaancho.
- "Digits ko ek number ki tarah lautao." Use `value = value * 10 + (c - '0')` se banao, aur overflow par nazar rakho.

**Reflection naye idea ko purane se jodta hai: `c - '0'` wahi "group ke shuru se doori" hai jo letter ki position hai, bas digits ke liye.**
