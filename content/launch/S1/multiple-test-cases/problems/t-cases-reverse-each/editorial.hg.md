## Samasya

**Bhagalpur me Wasim ka chhota bhai har number ulta likhta hai. Wasim `t` numbers bolta hai (1 ≤ t ≤ 2 × 10^4), har `n` 0 se 10^18 tak. Har ek ke liye wo number chhaapo jo uska bhai likhta hai: `n` ke digits ulte kram me, ek number ki tarah, to aage ke zeros gaayab ho jaate hain.**

```text
Input:  4
        123
        1200
        7
        0
Output: 321
        21
        7
        0
```

Ek number ulta karna tumne digit chapter me kiya hai. Yahan ek run me kai numbers ke liye karna hai. Digit loop bilkul nahi badalta. Badalta ye hai ki `rev` kahan rehta hai: har number ke liye use 0 se shuru hona hai.

## Samasya samjho

**Input.** Line 1 me `t` hai. Phir `t` lines aati hain, har ek par ek number `n`. Starter khaali hai, isliye sab kuch tum khud padhoge.

- 1200 ka ulta kya hai? Ulte digits 0, 0, 2, 1 hain. Number ki tarah ye **21** hai. Aage ke zeros chale jaate hain.
- 0 ka ulta kya hai? Wo **0** hai. Lene ko koi digit nahi, isliye `rev` 0 hi rehta hai, aur 0 chhapta hai.
- Kya `n` 10^18 jitna bada ho sakta hai? **Haan.** 10^18 ek 1 ke baad 18 zeros hai, aur uska ulta 1 hai.
- Jawab kitna bada ho sakta hai? 10^18 se neeche, kyunki sirf 10^18 khud 19 digits ka hai. Ye 2^31 − 1 se bahut zyada hai, isliye `n` aur `rev` ko 64 bits chahiye.

**Output.** `t` lines, har ek par ek number.

> **Note:** Digit loop aakhri digit `n % 10` se leta hai aur `n / 10` se hata deta hai. Har kadam `rev = rev * 10 + n % 10` karta hai. Jab `n` 0 ho jaata hai, `rev` me ulta number hota hai.

## Hal tak pahuncho

`t` padho. `t` baar loop chalao. Andar `n` padho, `rev = 0` set karo, digit loop chalao, aur `rev` chhaapo.

**Udaharan 1:** `123 1200 7 0` → `321 21 7 0`

Kyun ye example? Ye pehla sample hai. 123 seedha case hai. 1200 dikhata hai ki zeros gaayab hote hain: `rev` 0, 0, 2, 21 chalta hai. 7 ka ek digit hai. 0 dikhata hai ki loop shayad ek baar bhi na chale.

**Udaharan 2:** `1000000000000000000 987654321012345678` → `1 876543210123456789`

Kyun ye example? Ye doosra sample hai, aur isme sabse bade numbers hain. Doosre ka ulta lagbhag 8.8 × 10^17 hai. Ye `long long` me aata hai, par `int` me nahi.

**Udaharan 3:** `12 34` → `21 43`

Kyun ye example? Ye chhota hai, par reset bug pakadta hai. Agar `rev` bahar wale loop se pehle ek baar banaya gaya, to case 2 21 se shuru hota hai. Phir wo 214 aur 2143 banata hai, aur `43` ki jagah `2143` chhaapta hai.

**Udaharan 4:** `1000000003` → `3000000001`

Kyun ye example? `n` `int` me aata hai, par uska ulta nahi, kyunki 3000000001, 2147483647 se zyada hai. `int rev` wala program negative number chhaapta hai.

| n | Liye gaye digits | rev | Chhapa |
|---|---|---|---|
| 123 | 3, 2, 1 | 321 | 321 |
| 1200 | 0, 0, 2, 1 | 21 | 21 |
| 7 | 7 | 7 | 7 |
| 0 | koi nahi | 0 | 0 |

**Observations.**

- Andar wale loop ke rounds `n` ke digits ki ginti hain, zyada se zyada 19.
- Jawab kabhi 0 par khatam nahi hota, jab tak jawab khud 0 na ho. Jawab ke ant ka 0, `n` ka aage wala 0 hota, aur `n` me aisa koi nahi hai.
- Loop `n` ko khatam kar deta hai: uske baad `n` 0 hai. Yahan ye theek hai, kyunki har case naya `n` padhta hai.

### Brute force

`n` ko text ki tarah lo, text ulta karo, aur wapas number banao. Python me ye `int(s[::-1])` hai. Text ko number banana hi zeros hatata hai: `"0021"` 21 ban jaata hai.

```text
READ t
REPEAT t TIMES:
    READ n as text s
    r ← s written backwards
    PRINT r as a number
```

Ye sahi hai, aur Python me chhota hai. Par isme text tools chahiye, aur agar tum ulta text hi chhaap do, to `0021` chhapta hai. Digit loop seedha number deta hai.

### Optimal

```text
READ t
REPEAT t TIMES:
    READ n
    rev ← 0
    WHILE n > 0:
        rev ← rev × 10 + (n mod 10)
        n ← n / 10   (whole-number division)
    PRINT rev
```

**Ek galat mod: `rev` loop ke bahar.** `main` ke upar `long long rev = 0;` likhna bekhatar lagta hai. Case 1 sahi hai. Case 2 me `rev` me abhi bhi 321 hai, aur naye digits usi par jud jaate hain. Har agla jawab galat hai, aur jaldi hi `rev` overflow bhi ho jaata hai.

> **Note:** Ek case ka har number loop body ke andar declare karo: `n` aur `rev`. Tab case 2 kabhi nahi dekh sakta ki case 1 kya chhod gaya.

## Code likho

Submit karne se pehle ye jaancho:

- Kya `n` aur `rev` 64-bit hain (C aur C++ me `long long`, Java me `long`)?
- Kya `rev = 0` cases wale loop ke andar set hota hai?
- Kya loop `while (n > 0)` hai, taaki 0 ka jawab 0 aaye?
- Kya tum `rev` number ki tarah chhaapte ho, ulta text nahi?
- C me kya tum `%lld` se padhte aur chhaapte ho?
- JavaScript me kya tum `BigInt` use karte ho, kyunki 10^18, 2^53 se zyada hai?

[[code-tabs]]

## Jaancho aur seekho

Chalo pehle sample par code ka dry run karte hain.

[[visual:reverse-cases-dry-run]]

| Case | n | Har digit ke baad rev | Chhapa |
|---|---|---|---|
| 1 | 123 | 3, 32, 321 | 321 |
| 2 | 1200 | 0, 0, 2, 21 | 21 |
| 3 | 7 | 7 | 7 |
| 4 | 0 | koi nahi | 0 |

Case 2 me pehle 2 rounds `rev` ko 0 par rakhte hain. Sirf 2 aur 1 use badhaate hain.

**Time complexity (samay) kya hai?** Har case har digit ka ek round leta hai, zyada se zyada 19. To kul O(t × 19) hai, yaani O(t). 2 × 10^4 cases ke liye ye 4 × 10^5 steps se kam hai.

**Space complexity kya hai?** O(1): sirf `t`, `n` aur `rev`.

**Dilchasp observations.**

- Do baar ulta karne se hamesha `n` wapas nahi milta. 1200 ka ulta 21 hai, aur 21 ka ulta 12.
- Number palindrome hai jab uska ulta khud wahi ho, jaise 12021. Ise test karne ke liye loop se pehle `n` ki copy rakh sakte ho.

**Aam galtiyan.**

- `rev` ko saare cases se pehle ek baar banana.
- `rev` ko `int` me rakhna, jisse bade ulte numbers ghoom jaate hain.
- Ulta text chhaapna, jisse 1200 se `0021` aata hai.
- `while (n >= 0)` use karna, jo kabhi nahi rukta, kyunki `n` hamesha 0 hi rehta hai.

> **Note:** Hamesha kam se kam 2 cases se test karo, aur doosra jawab chhota rakho. Tab bacha hua `rev` ek bade galat number ki tarah dikh jaata hai.

**Related problems.** `reverse-number-long` ek bada number ulta karta hai. `palindrome-number-check` number ko uske ulte se milaata hai. `t-cases-is-prime` ka dhaancha wahi hai: `t` padho, phir har case ka ek number.

**Interview follow-up.** Agar `n` negative ho sakta, aur sign aage hi rehna chahiye? Tab sign bacha lo, absolute value ulti karo, aur sign wapas laga do. Dhyaan rakho: sabse chhote 64-bit number ka koi positive jodidaar nahi hai, isliye uski absolute value overflow ho jaati hai.

**Har case me naya 64-bit `rev = 0` shuru karo, `n > 0` tak `n % 10` se digits lo, aur `rev` ko number ki tarah chhaapo.**
