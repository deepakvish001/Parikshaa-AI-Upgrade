## Samasya

**Word ke har letter ko, small ho ya capital, alphabet me uski position (1 se 26) me badlo, aur positions ko kram me spaces ke saath print karo. Function `letterPositions` ke andar function `positionOf` ka use karo.**

```text
Input     Output
DiwALi    4 9 23 1 12 9
```

`D` letter number 4 hai, `i` 9, `w` 23, `A` 1 aur `L` 12. Case se position nahi badalti.

## Samasya samjho

Turant code par mat koodo. Agar pehle ek system se samasya samjhoge, to baad me galti kam hogi.

> **Note:** Interview me code likhne se pehle apne sawaal poochho. "Kya word me capitals ho sakte hain?" wahi sawaal hai jo ek formula ko do me tod deta hai.

Chalo statement ko uske **key hisson** me todte hain:

- Hume letters ka **ek word** milta hai, aur **koi bhi letter small ya capital ho sakta hai**.
- Har letter **1 se 26 tak ka ek number** banta hai. Ye zaroori hai: hum 1 se ginte hain, 0 se nahi.
- `D` aur `d` **ek hi number** dete hain, 4.
- Hum numbers ko **word ke kram me**, **single spaces** se alag karke print karte hain.

Koi logic likhne se pehle, chalo code ka dhaancha likh lete hain jise hum bharenge:

```cpp
int positionOf(char c) {
    // 1..26, the same for a capital and its small letter
}

vector<int> letterPositions(const string& s) {
    // positionOf every letter, in order
}
```

Andar ka code abhi nahi pata. Par ye pata hai ki ek letter se ek number aata hai, aur word se ek list.

### Word ke baare me sawaal

- Kya ye khaali ho sakta hai? **Nahi**. Kam se kam 1 letter.
- Kitna lamba ho sakta hai? **10^5 letters tak**, to output me 10^5 numbers ho sakte hain.
- Kya usme digits ya spaces ho sakte hain? **Nahi**. Har character letter hai.
- Kya word ke andar capitals aur small letters mil sakte hain? **Haan**, kisi bhi pattern me.

> **Note:** "Har character letter hai" hume `if small ... else capital` likhne deta hai. Agar digits allowed hote, to `else` ko apna alag check chahiye hota.

### Output ke baare me sawaal

- Har letter ka theek ek number.
- Numbers ke beech ek space, aakhir me koi space nahi.

Ab input aur output samajh aa gaye. Chalo hal dhoondhte hain.

## Hal tak pahuncho

Pehle kuch examples dekhte hain.

```text
abc   ->  1 2 3
```

**Kyun ye example?** Ye sabse aasan case hai: alphabet ke shuru ke small letters. Ye turant `+ 1` dikhata hai, kyunki `'a' - 'a'` 0 hai aur hume 1 chahiye.

```text
JK    ->  10 11
```

**Kyun ye example?** Sirf capitals. Small letters ke liye bana formula yahan negative numbers deta hai.

```text
DiwALi ->  4 9 23 1 12 9
```

**Kyun ye example?** Capitals aur small letters baari-baari aate hain, aur letter `i` do alag jagah aata hai. Haath se chalane ke liye hum yahi lenge.

Kuch observations:

- `'a'..'z'` codes 97 se 122 hain, aur `'A'..'Z'` 65 se 90. Dono groups **kram me hain, beech me koi gap nahi**.
- To har group ke andar, "pehle letter se doori" plus 1 hi position hai.
- Ek letter ka jawab baaki letters par **nirbhar nahi** karta.

### Brute force

Sabse seedha idea: dono alphabets likh lo, letter dhoondho, aur uski jagah use karo.

```python
SMALL = "abcdefghijklmnopqrstuvwxyz"
CAPS = "ABCDEFGHIJKLMNOPQRSTUVWXYZ"

def position_of(c):
    if c in SMALL:
        return SMALL.index(c) + 1
    return CAPS.index(c) + 1
```

Ye sahi hai. Par har letter 26 jagah tak scan kar sakta hai, aur ye lists bas us cheez ki dheemi copy hain jo codes pehle se jaante hain.

### Optimal

Chalo sahi group ka pehla letter ghataate hain:

```python
def position_of(c):
    if "a" <= c <= "z":
        return ord(c) - ord("a") + 1
    return ord(c) - ord("A") + 1
```

C++ aur Java me ye seedha `char` par `c - 'a' + 1` ya `c - 'A' + 1` hai.

Chalo `DiwALi` par haath se chalate hain, index 0 se shuru karke:

- `D`: small nahi, to 68 - 65 + 1 = 4.
- `i`: small, 105 - 97 + 1 = 9.
- `w`: small, 119 - 97 + 1 = 23.
- `A`: capital, 65 - 65 + 1 = 1.
- `L`: capital, 76 - 65 + 1 = 12.
- `i`: phir 9.

Hum `4 9 23 1 12 9` print karte hain.

> **Note:** Apna formula chaar siron par test karo: `a` aur `A` ko 1 dena chahiye, `z` aur `Z` ko 26. Ye chaar letters yahan lagbhag har galti pakad lete hain.

Ek galat raasta jo dekhna chahiye: ek aam idea hai "pehle har letter ko small banao, phir `c - 'a' + 1` lagao", jo `c + 32` ki tarah likha jaata hai kyunki capitals small letters se 32 neeche hain. Par jo letter **pehle se small** hai, us par `c + 32` use alphabet se bahar le jaata hai: `'i' + 32` 137 hai, aur position 41 aati hai. **Seekh: case badalna sirf group jaanchne ke baad surakshit hai. "Small banao" ka matlab hai "agar capital hai, to 32 jodo".**

## Code likho

Agar examples aur plan ho gaye, to ye hissa aasan hai. Likhne se pehle kuch sanity checks:

- Kya har group **apna** pehla letter ghatata hai? Haan: small ke liye `'a'`, capitals ke liye `'A'`.
- Kya dono branches me `+ 1` hai? Haan.
- Kya `letterPositions` word ka kram rakhta hai? Haan, ek-ek karke jodta hai.
- Kya print sirf numbers ke **beech** space daalta hai? Haan: pehle number ko chhodkar har number se pehle ek space.

[[code-tabs]]

Dekho ye hissa kitna chhota hai. Asli kaam sochne me tha.

## Jaancho aur seekho

Chalo pehle sample par code ko kadam-kadam chalte dekhte hain: har letter, uski position, aur list kaise badhti hai.

[[visual:letter-positions-dry-run]]

### Time complexity kya hai?

Har letter par ek ya do tulna aur ek ghatao, to har letter `O(1)` aur `n` letters ke word ki time complexity `O(n)` hai.

### Space complexity kya hai?

Positions ki list ke liye `O(n)`. Hum chalte-chalte print karke `O(1)` extra bhi le sakte the, par list lautane se function test karna aasan rehta hai.

### Dilchasp observations

- Capital aur uska small letter **do groups me ek hi position** hain. Isiliye `d` aur `D` ke liye `c - 'a'` aur `c - 'A'` ek hi number dete hain.
- Positions 1 se 26 bas indices 0 se 25 plus 1 hain. Zyaadatar code 0 se 25 ke saath kaam karta hai aur print karte waqt hi 1 jodta hai.
- Ulta bhi aasan hai: position `p` letter `'a' + p - 1` hai.

### Aam galtiyan

- Capitals par `c - 'a' + 1` lagana, jo -31 se -6 deta hai.
- `+ 1` bhool jaana, jisse `a` 0 print karta hai.
- Bina group jaanche `c + 32` ya `c - 32` se case badalna.
- Aakhri number ke baad space print karna.

### Edge cases jo hamare tests jaanchte hain

Akela `a`, akela `Z`, dohraya capital, dohraya `z`, ek hi letter dono case me, aisa naam jiska sirf pehla letter capital hai, har letter dono case me, sirf `a`, `z`, `A` aur `Z`, aur 100,000 letters ke words.

### Interview follow-ups

- "Naam ki positions jodkar uska number nikaalo." `positionOf(c)` ka jod lo; jod zyada se zyada 26 · n hai.
- "Positions ki list ko wapas word banao." Har `p` ke liye `(char)('a' + p - 1)` print karo.

**Reflection naye idea ko purane se jodta hai: letter ki position 26 boxes wale alphabet me uska array index hai, bas 0 ki jagah 1 se gina hua.**
