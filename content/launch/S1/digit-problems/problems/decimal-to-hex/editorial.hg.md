## Samasya

**Ek poora number `n` padho, 0 se 10^18 tak. Use base 16 (hex) me chhapo, baayein se daayein, digits 10 se 15 ke liye capital letters A se F ke saath.**

```text
Input:  250
Output: FA
```

Ye lesson wala base change hai. 10 ki jagah 16 wala digit loop hex digits deta hai, par aakhri digit pehle, aur unhe rakhne ke liye hamare paas array nahi hai. Isliye hum loop ko palat dete hain. Hum sabse badi place se shuru karte hain aur daayein chalte hain. Tab har digit usi order me nikalta hai jisme use chhapna hai.

## Samasya samjho

**Input.** Ek poora number `n`, wo value jo Aparna apne LED controller ko bhejti hai. Starter ne use pehle se `n` naam ke 64-bit variable me padh liya hai.

- Kya `n` 0 ho sakta hai? **Haan.** Kisi bhi base me 0 `0` likha jaata hai.
- Kya `n` 10^18 ho sakta hai? **Haan.** Hex me wo `DE0B6B3A7640000` hai, 15 hex digits.
- Kya `n` ek `int` me aata hai? **Nahi.** C aur C++ me `long long`, aur Java me `long` chahiye.
- Kya koi hex digit 9 se bada ho sakta hai? **Haan.** 10 se 15 letters A se F ki tarah chhapte hain.

**Output.** Ek line me sirf hex digits: na aage ke zeros, na `0x`, na spaces. Letters capital hain.

**Process.** Base 10 me 250 ka matlab 2 × 100 + 5 × 10 + 0 × 1 hai. Base 16 me places 1, 16, 256, 4096 aur aage hain, har ek pichhli ki 16 guna. Hamein har place ka digit chahiye, sabse badi place se 1 tak.

> **Note:** Place `p` par digit `n / p` (integer division) hai, aur chhoti places ke liye jo bachta hai wo `n % p` hai. Ye wahi idea hai jaise decimal number ka pehla digit `n / 100` se nikaalna.

## Hal tak pahuncho

Chalo kuch numbers haath se badalte hain.

**Udaharan 1:** `250` → `FA`

Kyun ye example? Ye pehla sample hai. Places 1, 16, 256 hain. 256 250 se zyada hai, isliye sabse badi place 16 hai. 250 / 16 = 15, jo F hai. 250 % 16 = 10 bachta hai. Place 1 par digit 10 hai, jo A hai. Jaancho: 15 × 16 + 10 = 250.

**Udaharan 2:** `4096` → `1000`

Kyun ye example? Ye doosra sample hai. 4096 khud 16 ki power hai, isliye sabse badi place 4096 hai aur digit 1 hai. Phir 0 bachta hai, aur places 256, 16 aur 1 har ek 0 chhapti hain. Number ke andar ke zeros chhodne nahi chahiye.

**Udaharan 3:** `0` → `0`

Kyun ye example? Ye khaas case hai. `p` 1 se shuru hota hai, aur `1 * 16 <= 0` false hai, isliye `p` 1 hi rehta hai. Doosra loop ek baar chalta hai: digit 0 / 1 = 0 hai, aur wo `0` chhapta hai. Koi extra `if` nahi chahiye.

**Udaharan 4:** `2748` → `ABC`

Kyun ye example? Har digit ek letter hai. 2748 / 256 = 10 (A), 2748 % 256 = 188. 188 / 16 = 11 (B), 188 % 16 = 12. 12 / 1 = 12 (C). Ye turant dikha deta hai ki tumhare letters lowercase hain, numbers ki tarah chhap rahe hain, ya galat order me hain.

**Observations.**

- Pehla loop sirf `p` dhoondta hai. Wo kuch nahi chhapta.
- Doosra loop har hex digit ke liye ek baar chalta hai. `p` har round 16 guna chhota hota hai, aur `p` ke 0 hone par loop rukta hai.
- Har digit `n / p` hamesha 0 aur 15 ke beech hota hai, kyunki us waqt `n` `16 * p` se kam hota hai.
- Hamein kabhi chahiye sabse badi place 16^14 = 72057594037927936 hai. Tab test `p * 16 <= n` 16^15 check karta hai, lagbhag 1.15 × 10^18, jo ab bhi 64 bits me aata hai.

### Brute force

Lesson ka pehla tareeka: baar-baar 16 se bhaag do. Remainders hi hex digits hain, aakhri digit pehle, isliye har naya digit ab tak bane text ke aage jaata hai:

```text
READ n
s ← empty text
WHILE n > 0:
    s ← (hex digit of n % 16) + s
    n ← n / 16
IF s is empty: s ← "0"
PRINT s
```

Ye sahi hai, aur hamara test tool ise main solution check karne ke liye use karta hai. Par ise aisa text chahiye jo aage se badh sake. Wo humne abhi nahi dekha, isliye hum digits seedhe chhapte hain.

### Optimal

```text
READ n          (64-bit)
p ← 1
WHILE p * 16 <= n:
    p ← p * 16
WHILE p > 0:
    d ← n / p
    IF d < 10: PRINT d
    ELSE:      PRINT letter 'A' + d - 10
    n ← n % p
    p ← p / 16
PRINT newline
```

10 se 15 tak ke digit `d` ka letter `'A' + d - 10` hai. 10 ke liye wo `'A'` hai, 15 ke liye `'F'`. C++ aur Java me `(char)('A' + d - 10)` likhte ho; Python me ye `chr(ord("A") + d - 10)` hai.

**Ek galat mod: remainders aate hi chhapna.** Decimal digit loop dobara lagana lalchaata hai: `n % 16` chhapo, phir `n = n / 16`. Par wo aakhri digit pehle chhapta hai. 250 se `AF` milta hai, aur 4096 se `0001`. Array ke bina tum unhe palat nahi sakte, isliye sabse badi place se shuru karna hi padega.

**Ek aur galat mod: digit ko number ki tarah chhapna.** `cout << d` 15 ko `15` chhapta hai. Tab 250 `1510` dikhta hai, jo decimal number jaisa lagta hai aur controller ke liye bekaar hai. Har digit ek hi character hona chahiye.

> **Note:** Test `p * 16 <= n` `p` ko zyada se zyada `n` rakhta hai. Agar tum `p <= n` likho aur baad me guna karo, to `p` ek place zyada bada reh jaata hai, aur pehla chhapa digit 0 hota hai.

## Code likho

Submit se pehle ye check karo:

- Kya `n` aur `p` `long long` (C, C++) ya `long` (Java) hain?
- Kya pehla loop tab rukta hai jab `p` 16 ki wo sabse badi power ho jo `n` se zyada nahi?
- Kya doosra loop `p > 0` tak chalta hai?
- Kya 10 se 15 capital A se F ki tarah chhapte hain?
- Kya khaali place ke liye 0 chhapte ho, jaise 4096 me?
- Kya bilkul ek newline hai, aakhir me?

[[code-tabs]]

JavaScript me `n` ek `BigInt` hai kyunki 10^18 `Number` ki sahi range ke bahar hai. Letter `String.fromCharCode(65 + Number(d) - 10)` se banta hai, kyunki 65 `A` ka code hai.

## Jaancho aur seekho

Chalo code ko pehle sample, `250`, par dry-run karte hain.

[[visual:hex-dry-run]]

| Round | p | d = n / p | chhapta hai | `n % p` ke baad n |
|---|---|---|---|---|
| 1 | 16 | 15 | F | 10 |
| 2 | 1 | 10 | A | 0 |

In rounds se pehle `p` 1 se 16 tak badha aur ruk gaya, kyunki 256 250 se zyada hai. Round 2 ke baad `p` = 1 / 16 = 0, aur loop khatam. Output `FA` hai.

**Time complexity (samay) kya hai?** O(h), jahan `h` `n` ke hex digits ki ginti hai: har loop me zyada se zyada 15 round, 10^18 ke liye bhi.

**Space complexity kya hai?** O(1): bas `n`, `p` aur `d`. Kuch store nahi hota; har digit turant chhapta hai.

**Dilchasp observations.**

- 16 ko 2 kar do to binary milta hai; 8 kar do to octal. Letters sirf tab aate hain jab base 10 se bada ho.
- Ek hex digit bilkul 4 binary digits ke barabar hai, kyunki 16 = 2 × 2 × 2 × 2. Isiliye programmers ko hex pasand hai: `FF` `11111111` hai.
- Ye tareeka kisi bhi base ke liye chalta hai, kyunki ye sirf `/`, `%` aur `*` use karta hai.

**Aam galtiyan.**

- Lowercase letters chhapna, jisse 250 `fa` dikhta hai.
- 10 se 15 tak ka digit number ki tarah chhapna, jisse 250 `1510` dikhta hai.
- Remainders nikalte hi chhapna, jisse 250 `AF` dikhta hai.
- `p` ko ek place zyada bada shuru karna, jisse output ek extra 0 se shuru hota hai.
- Bhool jaana ki 0 ko `0` chhapna hai (yahan ye apne aap chalta hai, par check karo).
- `p` ko `int` me rakhna, jisse bade `n` ke liye `p * 16` toot jaata hai.

> **Note:** Kisi bhi base change ke liye 0, base ki ek power (jaise 4096) aur aisa number jiske saare digits letters hon (jaise 2748) test karo. Ye teeno zyaadatar galtiyan pakad lete hain.

**Related problems.** `remove-zero-digits` daayein se number banata hai, badhti place value ke saath; yahan place value baayein se ghatti hai. `swap-first-last-digit` bhi `n` ki sabse badi place dhoondta hai, par base 10 me, pehle digit tak pahunchne ke liye.

**Interview follow-up.** Ulti disha me kaise jaoge, `FA` jaise hex text se wapas 250 tak? Characters baayein se padho aur `value = value * 16 + digit` karo, wahi step jo reverse banane me hai. Phir poochho: character `F` ko wapas 15 kaise banaoge?

**16 ki wo sabse badi power dhoondo jo `n` se zyada nahi, phir `n / p` ko digit ya capital letter ki tarah chhapo, `n % p` rakho, aur `p` ko 16 se bhaag do jab tak wo 0 na ho.**
