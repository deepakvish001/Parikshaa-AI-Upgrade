## Samasya

**Har word ke liye uska beech print karo: length odd ho to centre ka ek letter, even ho to centre ke do letters. Function `middlePart(s)` likho.**

```text
Input          Output
3              n
mango          ai
rail           x
x
```

`mango` me 5 letters hain, isliye uska beech index 2 ka letter hai. `rail` me 4 letters hain, isliye uska beech indexes 1 aur 2 ki jodi hai. `x` khud apna beech hai.

## Samasya samjho

Turant code par mat koodo. Agar pehle ek system se samasya samjhoge, to baad me galti kam hogi.

> **Note:** Interview me code likhne se pehle apne sawaal poochho. Yahan ek sawaal, "odd ya even?", samasya ko do cases me baant deta hai, aur kuch bhi likhne se pehle tum dono cases dekhna chahte ho.

Chalo statement ko uske **key hisson** me todte hain:

- Hume `t` **words** milte hain, har line me ek.
- Har word ke liye hum **uska beech** print karte hain, jo ek **string** hai, hamesha ek character nahi.
- **Odd length**: beech **1 letter** hai.
- **Even length**: beech **2 letters** hain, jo centre ke sabse paas hain.

Koi logic likhne se pehle, chalo code ka dhaancha likh lete hain jise hum bharenge:

```cpp
string middlePart(const string& s) {
    int n = (int)s.size();
    // odd n: return 1 letter, even n: return 2 letters
}
```

Andar ka code abhi nahi pata. Par ye pata hai ki andar kya jaata hai (ek word), bahar kya aata hai (1 ya 2 letters ki string), aur jawab `n % 2` par tika hai.

### Words ke baare me sawaal

- Kya word khaali ho sakta hai? **Nahi**. Har word me kam se kam 1 letter hai.
- Word kitna lamba ho sakta hai? **50 letters tak.**
- Kaunse characters aa sakte hain? **Sirf small letters.**
- Kya length 1 ya 2 ho sakti hai? **Haan**. Tab poora word hi beech hai.

### Output ke baare me sawaal

- Har word ke liye ek line, input ke kram me.
- Jawab me **1 ya 2 letters** hote hain, kabhi zyada nahi aur kabhi 0 nahi.

> **Note:** Kisi bhi "beech" wali samasya ke liye achhi aadat: kaagaz par do chhoti lengths likho, ek odd aur ek even, aur unke beech wale indexes. Ye table `+ 1` ya `- 1` ka har shak mita deti hai.

Ab input aur output samajh aa gaye. Chalo hal dhoondhte hain.

## Hal tak pahuncho

Pehle kuch examples dekhte hain.

```text
mango  ->  n     (n = 5, middle index 2)
```

**Kyun ye example?** Ek normal odd word. Indexes 0 aur 1 baayein hain, 3 aur 4 daayein, aur index 2 centre me akela hai.

```text
rail   ->  ai    (n = 4, middle indexes 1 and 2)
```

**Kyun ye example?** Ek normal even word. Yahan centre me koi akela box nahi; centre index 1 aur index 2 ke beech padta hai, isliye dono beech hain.

```text
x      ->  x     (n = 1, middle index 0)
```

**Kyun ye example?** Sabse chhota case. `- 1` wala koi bhi formula yahan bhi index 0 de, -1 nahi.

Chalo ek chhoti table banate hain, sabse chhote word se shuru karke:

| n | n / 2 | beech ke indexes |
|---|---|---|
| 1 | 0 | 0 |
| 2 | 1 | 0, 1 |
| 3 | 1 | 1 |
| 4 | 2 | 1, 2 |
| 5 | 2 | 2 |

Kuch observations:

- **Odd** `n` ke liye beech ka index poore number wale division ke saath theek `n / 2` hai.
- **Even** `n` ke liye do beech wale indexes `n / 2 - 1` aur `n / 2` hain.
- Dono cases me `n / 2` jawab ke **andar** hai. Sirf even case uske baayein wala box bhi jodta hai.

### Brute force

Sabse seedha idea: aage se ek letter aur peeche se ek letter kaato, baar-baar, jab tak 1 ya 2 letters na bachein.

```python
while len(s) > 2:
    s = s[1:len(s) - 1]
```

Ye sahi hai, aur waise hi hai jaise hum haath se beech dhoondhte hain. Par har kaat word ki nayi copy banati hai, to length `n` ka word lagbhag `n^2 / 4` letter copies leta hai. Ye wo index ka niyam bhi chhupa deta hai jo hume baar-baar chahiye hoga.

### Optimal

Table ko seedha use karo. Maan lo `mid = n / 2`.

```python
def middle_part(s):
    n = len(s)
    mid = n // 2
    if n % 2 == 1:
        return s[mid:mid + 1]
    return s[mid - 1:mid + 1]
```

C++ me yahi tukde `s.substr(mid, 1)` aur `s.substr(mid - 1, 2)` hain: doosra number batata hai kitne letters. Java me ye `s.substring(mid, mid + 1)` aur `s.substring(mid - 1, mid + 1)` hain: doosra number end hai, jo shaamil nahi hota.

Ek galat raasta jo dekhna chahiye: pehli koshish me log `mango` ke beech ko "teesra letter" maante hain aur index `n / 2 + 1` likhte hain. Wo `3` hai, jisme `g` hai. **Seekh: "teesra letter" index 2 hai. Position 1 se gino, index 0 se shuru hota hai.** Python me ek aur fisalan hai `n / 2`: ye float `2.5` deta hai, aur string ka index poora number hona chahiye, isliye Python `TypeError` ke saath ruk jaata hai.

## Code likho

Agar examples aur plan ho gaye, to ye hissa aasan hai. Likhne se pehle kuch sanity checks:

- Kya odd case **1** letter aur even case **2** letters lautata hai? Haan.
- `n = 2` ke liye kya `mid - 1` 0 hai, -1 nahi? Haan, `2 / 2 - 1 = 0`.
- Kya har bhasha me division poore number wala hai? Haan: C++ aur Java me `int` par `/`, Python me `//`, JavaScript me `Math.floor`.

[[code-tabs]]

Dekho ye hissa kitna chhota hai. Asli kaam sochne me tha.

## Jaancho aur seekho

Chalo pehle sample par code ko kadam-kadam chalte dekhte hain: length, kaunsa case chuna, aur kaunsa beech lautaya.

[[visual:middle-word-dry-run]]

### Time complexity kya hai?

Har word par ek check aur zyada se zyada 2 letters ki ek substring, to logic ki time complexity `O(t)` hai. Input padhna `O(total length)` hai.

### Space complexity kya hai?

`O(1)` extra: jawab me zyada se zyada 2 letters hain.

### Dilchasp observations

- **Odd/even ka batwara** ek pattern hai jo phir milega: array ka beech, sorted numbers ka median, aur palindromes sab isse use karte hain.
- `n / 2` dono cases me jawab ka hissa hai. Usse shuru karne se code chhota ho jaata hai.
- Chhote cases ki table ne saari sochne ki mehnat kar di. Formula andaaze se likhne se chhote cases likhna aksar tez hota hai.

### Aam galtiyan

- Even word ke liye ek hi letter print karna.
- `n / 2 + 1` lena, yaani 0 ki jagah 1 se ginna.
- Python me `n // 2` ki jagah `n / 2` likhna.
- C++ me `substr` ke doosre number me end index dena.

### Edge cases jo hamare tests jaanchte hain

Length 1 aur 2 wale words, 49 aur 50 letters wale sabse lambe words, length 3 se 6 tak saath-saath, aur aise words jinke do beech wale letters same hain, jaise `abba`.

### Interview follow-ups

- "Ek number ke digits ka beech lautao." Pehle number ko string banao, phir wahi niyam lagao.
- "Beech ke `k` letters lautao." `(n - k) / 2` se shuru karo, aur poochho ki jab `n` aur `k` ki parity alag ho tab kya karna hai.

**Reflection naye idea ko purane se jodta hai: word ka beech array wale index niyamon se hi milta hai, aur chhote cases ki table unhe sahi pakadne ka sabse safe tareeka hai.**
