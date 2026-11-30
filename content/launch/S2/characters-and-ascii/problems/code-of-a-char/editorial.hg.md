## Samasya

**Har dabayi gayi key ek character hai. Uska code print karo, aur phir alphabet me uski position (1 se 26) agar wo letter hai, ya `-` agar letter nahi hai. Ek function `codeOf` aur ek function `alphabetPosition` ka use karo.**

```text
Input     Output
6         65 1
A         122 26
z         55 -
7         109 13
m         91 -
[         81 17
Q
```

`A` ka code 65 hai aur wo pehla letter hai. `7` ek digit hai, isliye use `-` milta hai. `[` ka code 91 hai, `Z` se ek zyada, isliye wo bhi letter nahi hai.

## Samasya samjho

Turant code par mat koodo. Agar pehle ek system se samasya samjhoge, to baad me galti kam hogi.

> **Note:** Interview me code likhne se pehle apne sawaal poochho. Yahan ek sawaal ("kya capital letters bhi gine jaate hain?") poora function badal deta hai.

Chalo statement ko uske **key hisson** me todte hain:

- Hume `t` **keys** milti hain, har line me ek character.
- Har key ke liye hum **ek line me do cheezein** print karte hain: code, phir position ya `-`.
- **Position 1 se ginti hai**, 0 se nahi. Ye zaroori hai: `a` 1 hai, `z` 26.
- **Capital letter bhi letter hai**. `Q` aur `q` dono ki position 17 hai.

Koi logic likhne se pehle, chalo code ka dhaancha likh lete hain jise hum bharenge:

```cpp
int codeOf(char c) {
    // return the code of c
}

int alphabetPosition(char c) {
    // return 1..26 for a letter, 0 for anything else
}
```

Andar ka code abhi nahi pata. Par ye pata hai ki andar kya jaata hai (ek character) aur bahar kya aata hai (har function se ek number).

### Characters ke baare me sawaal

- Kya key space ho sakti hai? **Nahi**. Codes 33 se 126 tak hain.
- Kya key digit ho sakti hai? **Haan**. `7` jaisa digit ek character hai jiska code 55 hai, ye number 7 nahi hai.
- Kya capital letter ho sakta hai? **Haan**.
- Kya `[` ya `@` jaisa punctuation ho sakta hai? **Haan**, aur ye letters ke theek bagal me baithe hain.

> **Note:** Sawaal chhote lagte hain, par har jawab ek test case hai. "Capitals bhi?" ka matlab hai ki hamare check me do groups chahiye.

### Output ke baare me sawaal

- Har key ke liye ek line, input ke kram me.
- Code hamesha print hota hai. Position sirf letters ke liye number hai.

Ab input aur output samajh aa gaye. Chalo hal dhoondhte hain.

## Hal tak pahuncho

Pehle kuch examples dekhte hain.

```text
m   ->  109 13
```

**Kyun ye example?** Ye sabse aasan case hai: alphabet ke beech ka ek small letter. Iska code 109 hai aur `a` 97 hai, to ye `a` se 12 jagah aage hai, yaani letter 13.

```text
Q   ->  81 17
```

**Kyun ye example?** Ye capital letter hai. Agar hamara check sirf `'a'..'z'` dekhta hai, to ise galat `-` milega.

```text
[   ->  91 -
```

**Kyun ye example?** Table me `[` theek `Z` ke baad aata hai. "Code 65 aur 122 ke beech" jaisa check ise galti se letter maan lega, kyunki dono letter groups ke beech ke gap me chhe aur characters hain.

Haath se chalane ke liye hum pehla sample lenge: isme ek capital, ek small letter, ek digit aur letters ka ek padosi hai.

Kuch observations:

- Code ke liye **koi kaam nahi**: character pehle se wahi number hai.
- Dono letter groups **kram me hain, beech me koi gap nahi**: `'A'..'Z'` 65 se 90, `'a'..'z'` 97 se 122.
- To group ke andar, pehle letter se doori hi position batati hai.

### Brute force

Sabse seedha idea: alphabet ko likh lo aur usme dhoondho.

```python
ALPHABET = "abcdefghijklmnopqrstuvwxyz"

def alphabet_position(c):
    return ALPHABET.find(c.lower()) + 1
```

Jab letter nahi milta to `find` -1 lautata hai, to `-1 + 1 = 0` ka matlab hai "letter nahi". Ye sahi hai. Par ye har key par poore 26 letters chal sakta hai, aur asli idea chhupa deta hai: codes pehle se kram me hain.

### Optimal

Chalo codes ke kram ka use karte hain. Small letter ke liye `c - 'a'` hai `a` ke liye 0, `b` ke liye 1, aur `z` ke liye 25. Problem 1 se ginti karti hai, to hum 1 jodte hain. Capital letter ke liye `'A'` ke saath yahi karte hain.

```python
def alphabet_position(c):
    if "a" <= c <= "z":
        return ord(c) - ord("a") + 1
    if "A" <= c <= "Z":
        return ord(c) - ord("A") + 1
    return 0
```

C++ aur Java me `c - 'a'` seedha `char` par chalta hai, aur `(int) c` code deta hai. Python me hum `ord(c)` likhte hain.

Chalo pehle sample par haath se chalate hain, index 0 se shuru karke:

- `A`: code 65. Ye `'A'` aur `'Z'` ke beech hai, to position 65 - 65 + 1 = 1. Print `65 1`.
- `z`: code 122. Small letter: 122 - 97 + 1 = 26. Print `122 26`.
- `7`: code 55. Ye kisi group me nahi, to 0, aur hum `55 -` print karte hain.
- `m`: code 109. 109 - 97 + 1 = 13. Print `109 13`.
- `[`: code 91. 91, 90 (`Z`) se upar aur 97 (`a`) se neeche hai, to kisi group me nahi. Print `91 -`.
- `Q`: code 81. 81 - 65 + 1 = 17. Print `81 17`.

> **Note:** Ghatane se pehle hamesha group jaancho. `'[' - 'A' + 1` hai 27, ek position jo hoti hi nahi.

Ek galat raasta jo dekhna chahiye: pehli koshish me log aksar `c - 'a'` lautakar ruk jaate hain. Tab `a` 0 print karta hai aur `z` 25. Har letter ek kam aata hai. **Seekh: `c - 'a'` 0 se ginta hai. Jab problem 1 se gine, to 1 jodo, aur `a` aur `z` se test karo.**

## Code likho

Agar examples aur plan ho gaye, to ye hissa aasan hai. Likhne se pehle kuch sanity checks:

- Kya `alphabetPosition` **har raaste** par value lautata hai? Haan: do `return` checks ke andar aur ek aakhir me.
- Kya dono groups apna pehla letter use karte hain (small ke liye `'a'`, capitals ke liye `'A'`)? Haan.
- Kya Java me hum `(int) c` print karte hain, khud char nahi? Haan: `codeOf` ek `int` lautata hai.
- Kya position 0 hone par `-` print hota hai? Haan, harness ye karta hai.

[[code-tabs]]

Dekho ye hissa kitna chhota hai. Asli kaam sochne me tha.

## Jaancho aur seekho

Chalo pehle sample par code ko kadam-kadam chalte dekhte hain: har key, uska code, uski position aur print hui line.

[[visual:char-code-dry-run]]

### Time complexity kya hai?

Har key par zyada se zyada chaar tulna aur ek ghatao hota hai, to har key `O(1)` hai aur kul time complexity `O(t)` hai.

### Space complexity kya hai?

Logic ke liye `O(1)` extra. Hum output ka text rakhte hain, jo `O(t)` characters hai.

### Dilchasp observations

- Character ek number **hai**. `codeOf` bas use dikhata hai, aur kuch nahi karta.
- Letter ki position uske **group ke pehle letter se doori** hai, plus 1.
- 97 ki jagah `'a'` likhne se code apna matlab khud batata hai, aur table yaad rakhne ki zaroorat nahi padti.

### Aam galtiyan

- `+ 1` bhool jaana, jisse position 0 se shuru hoti hai.
- Sirf `'a'..'z'` jaanchna, jisse capitals `-` print karte hain.
- Java me `StringBuilder` me `char` append karna: ye character jodta hai, code nahi. `(int) c` use karo.
- "Code 65 aur 122 ke beech" jaanchna, jo `[`, `` ` `` aur chaar aur characters ko andar aane deta hai.

### Edge cases jo hamare tests jaanchte hain

Dono letter groups ke sire (`A`, `Z`, `a`, `z`), unke theek bagal ke chaar characters (`@`, `[`, `` ` ``, `{`), har digit, sabse chhota aur sabse bada code (33 aur 126), sirf capital letters, aur 50,000 random keys.

### Interview follow-ups

- "Position ko wapas letter banao." `'a' + pos - 1`, `char` me cast karke.
- "Kya `c` vowel hai?" Pehle position nikaalo, phir use 1, 5, 9, 15 aur 21 se milao.

**Reflection naye idea ko purane se jodta hai: letter ki position wahi "shuru se doori" wala idea hai jo array ka index hai, bas 1 se gina hua.**
