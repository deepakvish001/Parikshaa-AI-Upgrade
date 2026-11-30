## Samasya

**Library ki ek book ka code `n` hai (0 ≤ n ≤ 10^9). Uska aakhri digit, ek space, aur wo number chhapo jo aakhri digit hatane par milta hai.**

```text
Input:  4729
Output: 9 472
```

Ye poori programming ka sabse zyada use hone wala digit trick hai. Aap ise har us problem me phir use karoge jo kisi number ko uske digits me todti hai.

## Samasya samjho

Dekho ki output ke har hisse ka matlab kya hai aur wo kitna bada ho sakta hai.

**Input.** Ek poora number `n`, aapke liye pehle se padha hua, 0 se 1000000000 tak.

- Kya ye `int` me fit hota hai? **Haan.** 1000000000, 2147483647 se kam hai.
- Kya `n` me sirf ek digit ho sakta hai? **Haan.** Tab baaki 0 hai.
- Kya aakhri digit 0 ho sakta hai? **Haan**, jaise 4720 me. Humein wo `0` phir bhi chhapna hai.

**Output.** Ek space ke saath 2 numbers: pehle aakhri digit (hamesha 0 se 9), phir number ka baaki hissa.

**Process.** Hamare numbers base 10 me likhe jaate hain. Har jagah apne right wali jagah se 10 guna ki hoti hai. To 4729 matlab 472 das aur 9 ek: 4729 = 472 × 10 + 9.

> **Note:** Ye ghante aur minute wala hi idea hai, bas group ka size 60 ki jagah 10 hai. Baaki hissa batata hai ki `n` me kitne poore das aate hain, aur aakhri digit wo hai jo bach jaata hai.

Jab aap `n` ko "poore das plus bacha hua" ki tarah dekhte ho, to dono hisse seedhe un 2 operators se aate hain jo aapne abhi seekhe. 10 se quotient baaki hissa hai, aur 10 se remainder aakhri digit.

## Hal tak pahuncho

Chalo kuch codes haath se try karte hain.

**Udaharan 1:** `4729` → `9 472`

Kyun ye example? Ye pehla sample hai. 4729 / 10 = 472.9, aur integer division ise kaatkar 472 kar deta hai. Remainder 9 hai.

**Udaharan 2:** `7` → `7 0`

Kyun ye example? Ye doosra sample hai. Sirf ek digit: 7 = 0 × 10 + 7. To baaki 0 hai, aur hum use chhaapte hain.

**Udaharan 3:** `4720` → `0 472`

Kyun ye example? Aakhri digit 0 hai. Jo program sirf non-zero digits chhaapta hai, wo ise chhod dega. Ye `n - d` wali galti bhi pakadta hai, jo `0 4720` chhaapti.

**Udaharan 4:** `100` → `0 10`

Kyun ye example? Baaki 10 hai, 1 nahi. Integer division bilkul ek digit hatata hai, aur beech ke zero bane rehte hain.

**Observations.**

- `n % 10` hamesha 0 aur 9 ke beech hota hai, isliye hamesha ek digit hota hai.
- `n / 10` me `n` se ek digit kam hota hai, ya jab `n` me ek digit ho to ye 0 hota hai.
- Bade numbers ke liye yahan kuch nahi badalta. Trick 7 aur 999999999 dono ke liye ek jaisa chalta hai.

### Brute force

Ek bilkul seedha tareeka hai code ko text ki tarah lena, jaise book ke label se padh rahe ho.

```text
code ← the input as text
last ← the last character of code
rest ← all characters before the last one
IF rest is empty: rest ← "0"
PRINT last, rest
```

Ye sahi hai aur samajhne me aasaan. Par ye characters par kaam karta hai, numbers par nahi, aur ek digit wale codes ke liye ise special case chahiye. Isme aise text tools bhi chahiye jo aapne nahi dekhe. Arithmetic wale tareeke ko koi special case nahi chahiye.

### Optimal

10 se division number ko ek jagah right khiskaata hai. Remainder us digit ko pakadta hai jo gir jaata hai.

```text
READ n
d ← n % 10     (last digit)
r ← n / 10     (whole-number division)
PRINT d, " ", r
```

**Ek galat mod.** `d = n / 10` aur `r = n % 10`. Operators ulte hain, aur `4729` `472 9` chhaapta hai. Ek jaldi check yahan bachata hai: pehla number single digit hona chahiye.

**Ek aur galat mod.** `r = n - d`. Ye aakhri digit ki value ghatata hai, to 4729 4720 ban jaata hai. Digit ab 0 hai, par wo abhi bhi wahan hai. Number chhota nahi hua. Sirf 10 se division ek jagah hatata hai.

**Teesra galat mod.** Python me `r = n / 10` `472.9` chhaapta hai. Python ka `/` hamesha decimal deta hai. `//` use karo.

> **Note:** `%` ko 2 numbers chahiye. `n % 10` ka matlab hai "`n` ko 10 se bhaag dene par remainder". Iska percent se koi lena dena nahi. Percentage `value * p / 100` likha jaata hai.

## Code likho

Kaam ki do lines. Submit se pehle check karo:

- Kya pehla number `n % 10` hai?
- Kya doosra number `n / 10` (C, C++, Java), `n // 10` (Python) ya `Math.trunc(n / 10)` (JavaScript) hai?
- Kya main pehle aakhri digit aur baad me baaki chhaapta hoon?
- Kya jab `n` me ek digit ho to baaki ke liye `0` chhaapta hoon?
- Kya maine `0`, `7`, `4720` aur `1000000000` test kiye?

[[code-tabs]]

## Jaancho aur seekho

Chalo code ko sample `4729` par dry-run karte hain.

[[visual:book-code-dry-run]]

| Step | n | d | r | printed |
|---|---|---|---|---|
| read | 4729 | – | – | – |
| last | 4729 | 9 | – | – |
| rest | 4729 | 9 | 472 | – |
| print | 4729 | 9 | 472 | `9 472` |

Ulta jaancho: 472 × 10 + 9 = 4729. Jawab sahi hai. Ab mann me `1000000000` chalao. Aakhri digit 0 hai, aur baaki 100000000 hai, ek zero kam.

**Time complexity (samay) kya hai?** O(1). Ek remainder, ek division aur ek print. Text wala brute force O(D) hai, jahan D digits ki ginti hai, zyada se zyada 10.

**Space complexity kya hai?** O(1): 3 boxes, `n`, `d` aur `r`.

**Dilchasp observations.**

- `n == (n / 10) * 10 + n % 10` har non-negative `n` ke liye sach hai.
- `r` par yahi dobara karne se agla digit milta hai: 472 % 10 = 2. Loop ke saath, jo course me baad me aayega, aap saare digits ek ek karke dekh sakte ho.
- `n % 100` aakhri 2 digits deta hai aur `n / 100` 2 digits hatata hai. Group ka size tay karta hai ki kitna kaatna hai.

**Aam galtiyan.**

- `/` aur `%` ko ulta karna.
- `n - d` likhna aur sochna ki digit chala gaya.
- Python ya JavaScript me `/` use karna, jo decimal hissa rakhta hai.
- Jab `n` me ek digit ho ya wo 0 par khatam ho, to `0` bhool jaana.

> **Note:** Negative numbers ke liye C++ aur Java negative aakhri digit dete hain: `-47 % 10` `-7` hai. Is problem me `n` kabhi negative nahi hota, isliye chinta nahi, par aage ke liye yaad rakho.

**Related problems.** `minutes-to-hours` operators ki yahi jodi 60 ke saath use karta hai. `digit-sum-three-digit` ye trick 3 baar use karta hai, ek 3-digit number ke digits jodne ke liye.

**Interview follow-up.** 4-digit number ka pehla digit kaise nikaloge? 1000 se bhaag do: `4729 / 1000` 4 hai. Aur beech wala digit 7 kaise? `(4729 / 100) % 10`: pehle 2 digits kaato, phir aakhri wala lo. Ye 2 steps zyaadatar digit sawaalon ka jawab dete hain.

**`n % 10` aakhri digit deta hai aur `n / 10` use hata deta hai: ye 2 operators har digit problem ki chaabi hain.**
