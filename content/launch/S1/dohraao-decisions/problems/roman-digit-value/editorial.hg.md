## Samasya

**Ek dikhne wala character `c` diya hai. Agar wo 7 capital Roman letters me se ek hai, to uski value chhapo: `I` 1, `V` 5, `X` 10, `L` 50, `C` 100, `D` 500, `M` 1000. Kisi bhi aur character ke liye `INVALID` chhapo.**

```text
Input:  X
Output: 10
```

Ye sabse saaf kism ka decision problem hai: kuch exact values, har ek ka apna jawab, aur "baaki sab" ke liye ek jawab. `switch` theek isi ke liye bana hai. Yahan sabak Roman letters nahi hain. Sabak wo 3 chhoti cheezein hain jo `switch` ko sahi banati hain: har case ke baad `break`, letter ka sahi case (capital ya small), aur baaki ke liye ek `default`.

## Samasya samjho

**Input.** Ek line me ek character. Wo dikhne wala character hai, isliye kabhi space nahi hota. Starter ne use pehle se `c` me padh liya hai.

- Kya `x` (small) `X` jaisa hi hai? **Nahi.** Sirf capital letters ginte hain. `x` `INVALID` chhapta hai.
- Kya character ek digit ho sakta hai, jaise `5`? **Haan**, aur wo `INVALID` chhapta hai. Digit `5` letter `V` nahi hai.
- Kya wo `#` ya `~` jaisa nishaan ho sakta hai? **Haan**, aur wo bhi `INVALID` chhapta hai.
- Kya hum kabhi `XIV` jaisa poora Roman number padhte hain? **Nahi.** Bas 1 character.

**Output.** Ek line: ek poora number (`1`, `5`, `10`, `50`, `100`, `500` ya `1000`), ya shabd `INVALID` capital letters me.

**Process.** `c` ko 7 letters me se har ek se compare karo. Pehla match value deta hai. Agar kuch match nahi hota, to jawab `INVALID` hai.

> **Note:** C++, Java aur C me `'X'` (single quotes) ek character hai, aur `"X"` (double quotes) ek string hai. `char` par `switch` ke liye single quotes wala `case 'X':` chahiye.

## Hal tak pahuncho

Chalo kuch characters haath se try karte hain aur pehle decision table banate hain: letters ke liye 7 rows aur "kuch aur" ke liye 1 row.

**Udaharan 1:** `X` → `10`

Kyun ye example? Ye pehla sample hai, aur ye seedha case hai: `c` `case 'X'` se match karta hai, jawab 10 hai, aur `break` `switch` se bahar kooda deta hai.

**Udaharan 2:** `v` → `INVALID`

Kyun ye example? Ye doosra sample hai. `v` `V` jaisa dikhta hai, par ye alag code wala alag character hai (118, jabki `V` 86 hai). Koi case match nahi karta, isliye `default` chalta hai. Jo code small letters bhi list karta hai, wo yahan 5 chhapta hai.

**Udaharan 3:** `I` → `1`

Kyun ye example? Ye `switch` ka pehla case hai. Agar iska `break` gayab hai, to program `case 'V'` me gir jaata hai aur jawab badal kar 5 ho jaata hai. Sirf input `I` hi ye bug dikhata hai.

**Udaharan 4:** `0` → `INVALID`

Kyun ye example? Ek digit, letter nahi. Ye ye bhi check karta hai ki `default` hai bhi ya nahi. `default` ke bina program iske liye kuch kaam ka nahi chhapta.

**Observations.**

- Bilkul 8 nateeje hain: 7 values aur `INVALID`.
- 7 letters exact values hain, ranges nahi. Yahi `switch` ka ishaara hai.
- Cases ka order maayne nahi rakhta, kyunki koi 2 cases ek saath match nahi kar sakte. Ye sirf `break` ki wajah se sach hai.
- `default` lagbhag 90 characters ek saath sambhalta hai, isliye koi input bina jawab ke nahi bachta.

### Brute force

7 letters ek list me rakho aur 7 values doosri list me, usi order me. Letter list me `c` ki jagah dhoondo, aur usi jagah ki value chhapo:

```text
letters ← [I, V, X, L, C, D, M]
values  ← [1, 5, 10, 50, 100, 500, 1000]
IF c is in letters:
    PRINT values[place of c in letters]
ELSE:
    PRINT "INVALID"
```

Ye chhota hai, par har baar ek list me dhoondhta hai, aur ise lists chahiye, jo course me baad me aati hain. Ye `switch` ke liye accha checker hai.

### Optimal

```text
READ c
SWITCH c:
    'I': ans ← "1";    BREAK
    'V': ans ← "5";    BREAK
    'X': ans ← "10";   BREAK
    'L': ans ← "50";   BREAK
    'C': ans ← "100";  BREAK
    'D': ans ← "500";  BREAK
    'M': ans ← "1000"; BREAK
    DEFAULT: ans ← "INVALID"
PRINT ans
```

Python me, jisme yahan wale roop ka `switch` nahi hai, yahi table ek `if` / `elif` ladder hai jiske aakhir me `else` hai. Har `elif` ek case hai, aur `else` `default` hai.

**Ek galat mod: gayab `break`.** C++, Java aur C me case apne aap nahi rukta. `break` ke bina program agle case ki lines bhi chalata rehta hai. Agar `case 'I':` me `break` nahi hai, to `I` `ans` ko 1 karta hai, `case 'V':` me gir jaata hai, aur `ans` ko 5 kar deta hai. Program `I` ke liye 5 chhapta hai.

> **Note:** Gayab `break` sabse aam `switch` bugs me se ek hai, aur compiler tumhe nahi rokta. Har case ke aakhir me `break` lagane ki aadat daalo, usi pal jab tum case type karo.

**Ek aur galat mod: small letters maan lena.** `case 'i': case 'I':` likhne se 2 labels ek jawab share karte hain. Jab problem ye chahe to ye kaam ki trick hai. Yahan nahi: rule kehta hai sirf capitals ginte hain, isliye `v` ko `INVALID` chhapna hai, 5 nahi.

**Teesra galat mod: koi `default` nahi.** Agar `switch` me `default` nahi hai aur wo khaali jawab se shuru hota hai, to `#` kisi se match nahi karta, aur program ek khaali line chhapta hai. Har decision ko "inme se koi nahi" ke liye ek branch chahiye.

## Code likho

Submit se pehle ye check karo:

- Kya har case single quotes use karta hai, jaise `case 'M':`?
- Kya har case `break` par khatam hota hai?
- Kya bilkul 7 cases hain, sab capital letters?
- Kya ek `default` hai jo `INVALID` deta hai?
- Kya tum number bina spaces ya extra shabdon ke chhapte ho?

[[code-tabs]]

## Jaancho aur seekho

Chalo code ko pehle sample, `X`, par dry-run karte hain.

[[visual:roman-dry-run]]

| Step | c | match hone wala case | ans |
|---|---|---|---|
| read | X | – | – |
| pick | X | `case 'X'` | 10 |
| print | X | – | 10 |

`switch` seedha `case 'X'` par koodta hai, jawab 10 set karta hai, aur `break` `switch` se nikal jaata hai. Phir 10 chhapta hai.

**Time complexity (samay) kya hai?** O(1): sahi case par ek chhalaang, character kuch bhi ho. Python ka `elif` ladder zyada se zyada 7 comparisons karta hai, jo bhi O(1) hai. Brute force 7 ki list me dhoondhta hai, wo bhi O(1) hai.

**Space complexity kya hai?** O(1): ek character aur ek jawab.

**Dilchasp observations.**

- Poore Roman number ki value, jaise `XIV` = 14, inhi 7 values se banti hai, ek rule ke saath jab chhota letter bade letter se pehle aaye. Uske liye loops chahiye, isliye wo baad me aata hai.
- `char` par `switch` isliye chalta hai kyunki computer ke andar `char` ek chhota poora number hai. `'I'` 73 hai.
- Bahut saare cases aur ek `default` wala `switch` us decision table ka code roop hai jisme har exact value ki ek row hai.

**Aam galtiyan.**

- Ek `break` bhool jaana, jisse ek case agle me gir jaata hai.
- Small letters maan lena jab rule sirf capitals kehta hai.
- `default` chhod dena, jisse kuch characters kuch nahi chhapte.
- C++ ya C me double quotes ke saath `case "X":` likhna, jo compile nahi hota.
- `L` (50) aur `D` (500) ki values mila dena.

> **Note:** Pehla case (`I`), aakhri case (`M`), ek small letter, ek digit aur ek nishaan test karo. Ye 5 tests upar ki list ka har bug pakad lete hain.

**Related problems.** `attendance-eligibility` andar aane ke 2 raaston wala decision hai, `||` se jude hue. `sort-three-numbers` 3 values ko order me lagane ke liye `if` aur swaps use karta hai.

**Interview follow-up.** Tum ek poore Roman number, jaise `MCMXLVII`, ki value kaise chhapoge? Use letter by letter padho. Har letter ki value jodo, par jab agle letter ki value badi ho to use ghatao. Isliye `CM` 900 hai aur `XL` 40. Iske liye letters par loop chahiye, jo agle module me hai.

**Kuch exact values ke liye `switch` use karo: har value ka ek case, har ek ke baad `break`, aur baaki sab ke liye ek `default`.**
