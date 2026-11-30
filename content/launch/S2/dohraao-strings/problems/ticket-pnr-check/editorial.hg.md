## Samasya

**Har string ke liye teen niyam ek tay kram me jaancho: length 10, saare digits, aur aakhri digit = (pehle 9 digits ka jod) % 10. `VALID` print karo, ya us pehle niyam ka naam jo fail hota hai.**

```text
Input          Output
5              VALID
1234567895     LENGTH
123456789      NOT_DIGITS
12345A7895     CHECKSUM
1234567890     VALID
4400000008
```

`123456789` me sirf 9 characters hain. `12345A7895` me ek letter hai. `1234567890` ki shakal sahi hai, par `45 % 10 = 5`, `0` nahi.

## Samasya samjho

Turant code par mat koodo. Agar pehle ek system se samasya samjhoge, to baad me galti kam hogi.

> **Note:** Ye revision problem hai, isliye statement auzaar ka naam nahi batata. "Isi kram me jaanche hue" key phrase hai: checks ka kram jawab ka hissa hai, aur wahi code ko surakshit bhi rakhta hai.

Chalo statement ko uske **key hisson** me todte hain:

- Hume `t` **strings** milti hain, har line me ek, andar koi space nahi.
- **Teen niyam** hain, aur unhe **kram se** jaanchna hai: `LENGTH`, phir `NOT_DIGITS`, phir `CHECKSUM`.
- Hum **sirf pehla fail hua niyam** print karte hain, ya `VALID`.
- Checksum sirf **pehle 9 digits** leta hai. 10th digit wo hai jisse milana hai.

Poora program hum khud likhte hain, to pehle uska dhaancha likh lete hain:

```cpp
string checkPnr(const string& s) {
    // rule 1: is the length 10?
    // rule 2: is every character a digit?
    // rule 3: sum of the first 9 digits, % 10, equal to the last digit?
    return "VALID";
}
```

### Input ke baare me sawaal

- Kya string 10 se chhoti ho sakti hai? **Haan**, 1 character ki bhi.
- Kya lambi ho sakti hai? **Haan**, 20 tak.
- Kya usme letters ya symbols ho sakte hain? **Haan**, jaise `0` ki jagah `O` ya ek `-`.
- Kya andar spaces ho sakte hain? **Nahi**. To `cin >> s` aur `next()` ek-ek PNR padhte hain.

### Output ke baare me sawaal

- Har string ke liye ek word: `VALID`, `LENGTH`, `NOT_DIGITS` ya `CHECKSUM`.
- Jab kai niyam fail hon, to sirf pehla ginta hai.

## Hal tak pahuncho

Pehle kuch examples dekhte hain.

```text
1234567895    ->  VALID
```

**Kyun ye example?** Ye seedha valid case hai. `1 + 2 + ... + 9 = 45`, `45 % 10 = 5`, aur aakhri digit `5` hai.

```text
PNR-12345678  ->  LENGTH
```

**Kyun ye example?** Ye do niyam todta hai: isme 12 characters hain aur letters bhi. Kram kehta hai `LENGTH` jeetta hai.

```text
123456789     ->  LENGTH
```

**Kyun ye example?** Sirf 9 characters. Agar length jaanchne se pehle index `9` dekhoge, to string ke end ke paar padhoge.

Kuch observations:

- Har niyam ko apne pehle wala chahiye. Digit check ko dekhne ke liye 10 characters chahiye. Checksum ko jodne ke liye 10 digits chahiye.
- To kram sirf statement ka niyam nahi. Yahi code ko **surakshit** bhi banata hai: jab length 10 hai, tab `s[9]` maujood hai.
- Digit ki value `c − '0'` hai, characters chapter wali hi trick.

### Brute force

Sabse seedha idea: har string ke liye har niyam jaancho, fail hue niyamon ke naam jama karo, aur list ka pehla naam print karo.

```python
failed = []
if len(s) != 10:
    failed.append("LENGTH")
if not all(c in "0123456789" for c in s):
    failed.append("NOT_DIGITS")
if len(s) == 10 and all(c in "0123456789" for c in s):
    if sum(int(c) for c in s[:9]) % 10 != int(s[9]):
        failed.append("CHECKSUM")
print(failed[0] if failed else "VALID")
```

Ye sahi hai, par teesra niyam dekho: uske andar pehle do checks dobara likhne pade, sirf `s[9]` ko surakshit banane ke liye. Ye dohraav ishaara hai ki niyam ek ke baad ek, jaldi `return` ke saath jaanche jaane chahiye.

### Optimal

Niyam kram se jaancho aur **jaise hi ek fail ho, return karo**. Chalo pehle sample par haath se chalate hain, string 0 se shuru karke:

- `1234567895`: length 10, saare digits. `total = 1+2+3+4+5+6+7+8+9 = 45`. `45 % 10 = 5`, aakhri digit `5`. `VALID`.
- `123456789`: length 9. `LENGTH`. Hum yahin ruk jaate hain aur index 9 kabhi nahi chhoote.
- `12345A7895`: length 10. Index 5 par `A` hai. `NOT_DIGITS`.
- `1234567890`: length 10, saare digits. `total = 45`, `45 % 10 = 5`, aakhri digit `0`. `CHECKSUM`.
- `4400000008`: `total = 4 + 4 = 8`, `8 % 10 = 8`, aakhri digit `8`. `VALID`.

Paanchon expected output se milte hain.

> **Note:** Java me 9 characters ki string par `s.charAt(9)` `StringIndexOutOfBoundsException` phenkta hai aur program ruk jaata hai. C++ me chhoti string par `s[9]` end ke paar ki memory padhta hai: koi error message nahi, bas galat ya random jawab. Length pehle jaancho, hamesha.

Ek galat raasta dekhne laayak hai: "checksum saare digits ke baare me hai" sunne me sahi lagta hai, to kuch log saare 10 jod dete hain. `1234567895` ke liye isse `50` aata hai, `50 % 10 = 0`, `5` nahi, aur ek valid PNR reject ho jaata hai. **Seekh: statement ki theek range, yahan "pehle 9", loop ki seema me utaaro: `k < 9`.**

## Code likho

Agar examples aur plan ho gaye, to ye hissa aasan hai. Likhne se pehle kuch sanity checks:

- Kya kisi bhi `s[i]` se pehle length jaanchi gayi? Haan, wo function ki pehli line hai.
- Kya digit `'0' <= c <= '9'` se jaancha aur uski value `c − '0'` se li? Haan.
- Kya jod wala loop `k < 9` par rukta hai? Haan.
- Kya jawab ek string me jama karke ek baar print karte hain? Haan.

[[code-tabs]]

Dekho ye hissa kitna chhota hai. Asli kaam sochne me tha.

## Jaancho aur seekho

Chalo pehle sample par code ko dekhte hain: jahan checksum tak pahunche wahan checksum, aur har faisla.

[[visual:ticket-pnr-check-dry-run]]

### Time complexity kya hai?

Har string me zyada se zyada 20 characters hain, aur har niyam har character ko zyada se zyada ek baar dekhta hai, to ek string `O(L)` hai aur kul Time complexity `O(t · L)` hai, `L ≤ 20` ke saath.

### Space complexity kya hai?

Ek string ke liye `O(L)`, aur output ke liye `O(t)`.

### Dilchasp observations

- Jaldi `return` "isi kram me jaancho" ko seedha code bana deta hai. Har `return` checks khatam kar deta hai.
- Checks ka kram indices ki raksha karta hai. Ye strings basics chapter ki "`s[0]` se pehle length jaancho" wali aadat hai.
- Brute force ko surakshit rehne ke liye checks dohraane pade; kram wale version ko nahi.

### Aam galtiyan

- Length se pehle digits jaanchna, jo Java me crash karta hai aur C++ me random jawab deta hai.
- Checksum ke liye saare 10 digits jodna.
- Letter `O` ko digit `0` maan lena.
- Sirf pehle ki jagah har fail hua niyam print karna.

### Edge cases jo hamare tests jaanchte hain

Length 1, 9, 11 aur 20 ki strings, shuru ke paas letter wali lambi strings, `0` ki jagah `O`, `-` aur `/` jaise symbols, aise valid PNR jinka aakhri digit `0` hai, saare zero wale PNR, aur ek test me `2·10^4` strings.

### Interview follow-ups

- "Agar PNR me dashes ho sakte, jaise `123-456-7895`?" Pehle dashes hatao, phir wahi checks chalao. Poochho ki kisi aur jagah dash allowed hai ya nahi.
- "Agar har fail hua niyam print karna hota?" Tab fail ke baad wale checks bhi surakshit hone chahiye, to har ek ki raksha karo, jaise brute force karta hai.

**Reflection nayi seekh ko purane idea se jodta hai: checks ka kram wahi "pehle length" wali aadat hai jo `s[0]` ko surakshit rakhti hai, ab ek ki jagah teen niyamon ke saath.**
