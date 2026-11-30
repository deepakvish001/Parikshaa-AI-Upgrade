## Samasya

**Hume lowercase letters ka ek word aur ek number `k` milta hai. Har letter ko alphabet me `k` jagah aage le jaana hai, aur `z` ke baad ghoom kar `a` par aana hai. Ye kaam hum function `shiftWord(s, k)` ke andar karte hain aur naya word lautate hain.**

```text
Input          Output
wizard         zlcdug
29
```

`29` jagah ka matlab hai `26` ka ek poora chakkar aur `3` aur, to har letter `3` jagah aage jaata hai. Beech wala `z` sire se ghoom kar `c` ban jaata hai.

## Samasya samjho

Turant code par mat koodo. Agar pehle ek system se samasya samjhoge, to baad me galti kam hogi.

> **Note:** Interview me code likhne se pehle apne sawaal poochho. Yahan ek sawaal, "`k` kitna bada ho sakta hai?", poora hal tay karta hai.

Chalo statement ko uske **key hisson** me todte hain:

- Hume ek **word** `s` milta hai. Isme **sirf lowercase letters** hain, yaani har character `a` aur `z` ke beech hai.
- Hume ek number `k` milta hai, yaani **kitni jagah** har letter **aage** jaata hai.
- `z` ke baad phir `a` aata hai. Alphabet ek **gol chakkar** hai, seedhi line nahi.
- Hum usi lambai ka **naya word lautate hain**. Print harness karta hai.

Koi logic likhne se pehle, chalo code ka dhaancha likh lete hain jise hum bharenge:

```cpp
string shiftWord(const string& s, int k) {
    string res = s;
    // change every res[i] to the letter k places after s[i]
    return res;
}
```

Formula abhi nahi pata. Par ye pata hai ki andar kya jaata hai (ek word aur ek number), bahar kya aata hai (usi lambai ka word), aur har letter apne aap me alag sambhala jaata hai.

### Word ke baare me sawaal

- Kya ye khaali ho sakta hai? **Nahi**. Kam se kam 1 letter hota hai.
- Kitna lamba ho sakta hai? **10^5 letters tak.**
- Kya isme capital letters, digits ya spaces ho sakte hain? **Nahi**. Sirf `a` se `z`.

### `k` ke baare me sawaal

- Kya `k` 0 ho sakta hai? **Haan**. Tab word waisa hi rehta hai.
- Kitna bada ho sakta hai? **10^9 tak.** Ye 26 se bahut zyada hai.
- Kya ye `int` me aata hai? **Haan**. 10^9, 2^31 − 1 se chhota hai, aur 10^9 + 25 bhi.

> **Note:** "Kya `k` 26 se bada ho sakta hai?" sabse zaroori sawaal hai. Agar maan liya ki `k` chhota hai, to code tumhare har example par chal sakta hai aur phir bhi judge par fail ho sakta hai.

### Output ke baare me sawaal

- Ek word, usi lambai ka, sirf lowercase letters. Line par aur kuch nahi.

Ab input aur output samajh aa gaye. Chalo hal dhoondhte hain.

## Hal tak pahuncho

Pehle kuch examples dekhte hain.

```text
cab, k = 1   ->  dbc
```

**Kyun ye example?** Ye sabse aasan hai. Har letter ek jagah aage jaata hai, aur koi bhi `z` ke paar nahi jaata.

```text
xyz, k = 3   ->  abc
```

**Kyun ye example?** Har letter `z` ke paar jaata hai aur use shuru par ghoom kar aana padta hai. Jo hal chakkar bhool jaata hai, wo aise characters print karta hai jo letters hi nahi hain.

```text
wizard, k = 29   ->  zlcdug
```

**Kyun ye example?** Isme normal letters ke saath ek wrap (`z`) bhi hai, aur `k` 26 se bada hai. Ye dono jaal dhak leta hai, aur haath se chalane ke liye chhota bhi hai. Haath se chalane ke liye hum yahi lenge.

Kuch observations:

- **26 jagah** aage jaane par har letter wapas khud par aa jaata hai. To `29` jagah jaana `3` jagah jaane jaisa hai. Sirf **`k % 26`** maayne rakhta hai.
- Letter ke code ki jagah uski **position** se kaam karna aasan hai. Position `c − 'a'` hai: `a` ke liye `0`, `z` ke liye `25`.
- `25` se aage gayi nayi position ko ghoomna padta hai. Nayi position ka `% 26` lena theek yahi karta hai.

### Brute force

Sabse seedha idea wahi karta hai jo hum haath se karte hain: har letter ko **ek-ek jagah**, `k` baar aage badhao. Ek kadam `z` ko `a` banata hai aur baaki har letter ko agla letter.

```python
for _ in range(k):
    for i in range(len(letters)):
        if letters[i] == "z":
            letters[i] = "a"
        else:
            letters[i] = chr(ord(letters[i]) + 1)
```

Ye sahi hai. Par `k` 10^9 ho sakta hai, aur word me 10^5 letters ho sakte hain. Ye 10^14 kadam hain, jinme din lag jaayenge. Agar pehle `k` ko `k % 26` bana bhi do, tab bhi har letter ke liye wahi chhota kadam 25 baar tak dohraate hain. Chalo har letter ek hi kadam me karte hain.

### Optimal

Hum lesson ke do auzaar lete hain: **position** `c − 'a'` aur `% 26` se **wrap**.

1. Loop se pehle ek baar `shift = k % 26` nikaalo.
2. Har letter `c` ke liye: `pos = c − 'a'`.
3. Nayi position `newPos = (pos + shift) % 26` hai.
4. Naya letter `'a' + newPos` hai.

```python
def shift_word(s, k):
    shift = k % 26
    res = []
    for c in s:
        pos = ord(c) - ord("a")
        new_pos = (pos + shift) % 26
        res.append(chr(ord("a") + new_pos))
    return "".join(res)
```

C++ aur Java me `c − 'a'` seedha `char` par chalta hai. Java me jod `'a' + newPos` ek `int` hai, isliye hum `(char) ('a' + newPos)` likhte hain.

Chalo `wizard` aur `k = 29` par haath se chalate hain. Pehle `shift = 29 % 26 = 3`. Ab har letter, index 0 se shuru karke:

- `w`: `pos = 22`, `(22 + 3) % 26 = 25`, to `z`.
- `i`: `pos = 8`, `(8 + 3) % 26 = 11`, to `l`.
- `z`: `pos = 25`, `(25 + 3) % 26 = 2`, to `c`. Ye wrap hai.
- `a`: `pos = 0`, `(0 + 3) % 26 = 3`, to `d`.
- `r`: `pos = 17`, `(17 + 3) % 26 = 20`, to `u`.
- `d`: `pos = 3`, `(3 + 3) % 26 = 6`, to `g`.

Jawab `zlcdug` hai, jaisa chahiye tha.

Ek galat raasta jo dekhna chahiye: kuch log position chhod kar seedha **code** par `(c + k) % 26` likhte hain. `a` ka code `97` hai, aur `97 % 26 = 19`, to `k = 0` par bhi `a` ka `t` ban jaata hai. Kuch aur log `c − 'a' + k` likhte hain aur `25` ke paar jaane par ek baar `26` ghata dete hain. Chhote `k` par ye chalta hai, par `k = 29` aur `z` par ye `25 + 29 − 26 = 28` deta hai, jo ab bhi `z` ke paar hai. **Seekh: pehle letter ko position me badlo, `% 26` se wrap karo, aur tab hi wapas letter banao.**

## Code likho

Agar examples aur plan ho gaye, to ye hissa aasan hai. Likhne se pehle kuch sanity checks:

- Kya hum `k % 26` lete hain taaki `k` kabhi bahut badi position na banaye? Haan.
- Kya hum `% 26` se pehle `'a'` ghatate hain, baad me nahi? Haan.
- Kya letter banane ke liye `'a'` wapas jodte hain? Haan.
- Java me kya `int` ko wapas `char` me cast karte hain? Haan.

[[code-tabs]]

Dekho ye hissa kitna chhota hai. Asli kaam sochne me tha.

## Jaancho aur seekho

Chalo pehle sample par code ko ek-ek letter chalte dekhte hain: uski position, nayi position, aur naya letter.

[[visual:caesar-shift-dry-run]]

### Time complexity kya hai?

Loop har letter par ginti ke kadam karta hai, to `n` letters ke word ke liye time complexity `O(n)` hai. `k` ka size maayne nahi rakhta, kyunki hum `k % 26` use karte hain.

### Space complexity kya hai?

Naye word ke liye `O(n)`. Isse behtar nahi ho sakta, kyunki word lautana hi hai.

### Dilchasp observations

- 26 boxes ke chakkar ka matlab hai "jodo, phir `% 26`". Yahi idea ghadi ke ghante (`% 12`) aur hafte ke din (`% 7`) par bhi chalta hai.
- Loop se pehle ek baar `k % 26` lene se har number chhota rehta hai, to 10^9 ke shift ke liye bhi alag dhyan nahi dena padta.
- `25` jagah aage jaana `1` jagah peeche jaane jaisa hai.

### Aam galtiyan

- `% 26` bhool jaana, jisse `z` ka `{` ya usse bhi bura kuch ban jaata hai.
- Position ki jagah character code ka `% 26` lena.
- Galti se `pos − shift` likh kar peeche chale jaana.
- Java me `(char)` cast ke bina `'a' + newPos` print karna, jo number print karta hai.

### Edge cases jo hamare tests jaanchte hain

`k = 0`, `k = 26` aur `k = 52` (koi badlaav nahi), aise words jahan har letter wrap hota hai, poori alphabet, ek akela letter, `k = 10^9`, aur 10^5 letters ke words.

### Interview follow-ups

- "Word ko decode kaise karoge?" `k` jagah peeche jao: `(pos − shift + 26) % 26`.
- "Agar word me capital letters bhi hon to?" Pehle group jaancho, aur capital letters ke liye base `'A'` lo.

**Reflection naye idea ko purane se jodta hai: letter 26 ke chakkar me ek number hai, isliye "aage jao aur ghoomo" wahi `% 26` hai jo tumne remainders ke liye use kiya tha.**
