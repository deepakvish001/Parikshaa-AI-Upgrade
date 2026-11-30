## Samasya

**3 poore numbers `a`, `b` aur `c`, har ek -10^9 se 10^9 tak. Ternary operator `? :` use karke unme se sabse bada chhapo.**

```text
Input:  7 -2 15
Output: 15
```

3 numbers me sabse bada dhoondhna ek chhoti si problem hai, aur isiliye yahan kaam ki hai. Ternary operator ek hi expression me 2 values me se ek chunta hai, isliye kaam hai "3 me sabse bada" ko "2 me bada" me badalna, do baar. Raaste me tum sabse aam ternary bug se miloge: `? :` ki ek chain jo sahi dikhti hai, acchi padhti hai, aur chupchaap ek case bhool jaati hai.

## Samasya samjho

**Input.** Ek line me 3 poore numbers `a b c`. Starter ne unhe pehle se `int` variables me padh liya hai, kyunki har value 32 bits me fit hoti hai.

- Kya numbers negative ho sakte hain? **Haan.** `-40 -12 -75` me sabse bada -12 hai, 0 nahi.
- Kya 2 numbers barabar ho sakte hain? **Haan.** `8 8 2` me sabse bada 8 hai. Agar upar 2 numbers barabar hain, to farq nahi padta ki tum kaunsa chuno: tum same number hi chhapoge.
- Kya position maayne rakhti hai? **Nahi.** Sabse bada pehla, doosra ya teesra ho sakta hai, aur code ko saare 3 sambhalne hain.

**Output.** Ek poora number, 3 me se sabse bada.

**Process.** Ek "ab tak ka best" rakho. Use baari baari har number se milao aur bada wala rakho.

> **Note:** Ternary operator hai `condition ? valueIfTrue : valueIfFalse`. Ye ek expression hai, isliye ye ek value deta hai jise tum store kar sakte ho: `int m = (a > b) ? a : b;`. Python me yahi idea aise likha jaata hai: `m = a if a > b else b`.

## Hal tak pahuncho

**Udaharan 1:** `7 -2 15` → `15`

Kyun ye example? Ye pehla sample hai. Pehla number doosre se bada hai, par teesra dono se bada hai. Yahi wo case hai jise chained ternary `a > b ? a : b > c ? b : c` galat karta hai: kyunki `a > b` true hai, wo `a` lautata hai, jo 7 hai, aur `c` ko kabhi dekhta hi nahi.

**Udaharan 2:** `-40 -12 -75` → `-12`

Kyun ye example? Ye doosra sample hai. Saare 3 numbers negative hain. Jo code apna "ab tak ka best" 0 se shuru karta hai, wo use kabhi nahi badalta, kyunki koi number 0 se bada nahi, aur wo 0 chhapta hai.

**Udaharan 3:** `9 3 5` → `9`

Kyun ye example? Pehla number sabse bada hai, aur doosra teesre se chhota hai. Jo code step 1 sahi karta hai, par step 2 me step-1 ke result ko `c` se milane ki jagah `b` ko `c` se milata hai, wo 5 chhapta hai.

**Udaharan 4:** `8 8 2` → `8`

Kyun ye example? Ye upar tie hai. `a > b` false hai, isliye pehla step `b` chunta hai, jo bhi 8 hai. `>=` ke saath wo `a` chunta. Dono 8 hain, isliye dono sahi hain. Ties chhapi gayi value kabhi nahi badalte.

**Observations.**

- 3 me sabse bada hai (`a` aur `b` me bada) aur `c` me bada.
- Har step ek ternary hai: `m = (a > b) ? a : b;`, phir `m = (m > c) ? m : c;`.
- Doosre step ko `m`, ab tak ka winner, use karna chahiye, phir se `a` ya `b` nahi.
- "Ab tak ka best" asli numbers me se kisi ek se shuru hona chahiye, kabhi 0 se nahi.

### Brute force

Har number ko baaki 2 se check karo. Koi number sabse bada hai agar wo dono baaki numbers jitna ya unse bada hai:

```text
READ a, b, c
IF a >= b AND a >= c: PRINT a
ELSE IF b >= a AND b >= c: PRINT b
ELSE: PRINT c
```

Ye "sabse bada" ki definition likhi hui hai, isliye ispar bharosa karna aasaan hai. Par ye 4 comparisons karta hai jahan 2 kaafi hain, aur 4 ya 5 numbers ke saath ye bahut tezi se badhta: har number ko baaki sab se check karna padta.

### Optimal

```text
READ a, b, c
m ← (a > b) ? a : b      // the larger of a and b
m ← (m > c) ? m : c      // the larger of that and c
PRINT m
```

2 comparisons, aur har line ek chhota, saaf kaam karti hai. Tum ise ek expression me nest bhi kar sakte ho: `(a > b) ? (a > c ? a : c) : (b > c ? b : c)`. Brackets dhaancha dikhate hain: pehle `a` aur `b` me faisla karo, phir winner ko `c` se milao. Dono roop sahi hain; 2 step wala roop padhne aur check karne me aasaan hai.

**Ek galat mod: seedhi chain.** `a > b ? a : b > c ? b : c` ek saaf one-liner lagta hai. Computer ise `a > b ? a : (b > c ? b : c)` padhta hai. Isliye jab `a > b`, jawab seedha `a` hai, aur `c` se kabhi milaya nahi jaata. `7 -2 15` ke liye ye 7 chhapta hai. Chain `c` ko sirf `b` se check karti hai, `a` se kabhi nahi.

**Ek aur galat mod: winner bhool jaana.** `m = (a > b) ? a : b;` ke baad `m = (b > c) ? b : c;` step 1 ka result phenk deta hai. `9 3 5` ke liye doosri line 3 ko 5 se milati hai aur 5 chhapti hai.

**Teesra galat mod: 0 se shuru karna.** `m = 0;` aur phir `m = (a > m) ? a : m;` jaise 3 steps positive numbers ke liye chalte hain. `-40 -12 -75` ke liye koi number 0 ko nahi harata, isliye ye 0 chhapta hai, ek aisa number jo input me tha hi nahi.

> **Note:** Jab ek ternary doosre ternary ke andar ho, to andar wale ke charon taraf brackets lagao. Brackets ka koi kharcha nahi aur wo matlab ko galat padhna namumkin bana dete hain.

## Code likho

Submit se pehle ye check karo:

- Kya pehla step `a` aur `b` ko milata hai?
- Kya doosra step `m`, winner, ko `c` se milata hai?
- Kya `m` ek asli input number se shuru hota hai, 0 se nahi?
- Agar tum ternaries nest karte ho, to kya andar wale brackets me hain?
- Kya tumne wo case test kiya jahan `c` sabse bada hai aur `a > b`?

[[code-tabs]]

## Jaancho aur seekho

Chalo code ko pehle sample, `7 -2 15`, par dry-run karte hain.

[[visual:max3-dry-run]]

| Step | a | b | c | m |
|---|---|---|---|---|
| read | 7 | -2 | 15 | – |
| step1 | 7 | -2 | 15 | 7 |
| step2 | 7 | -2 | 15 | 15 |
| print | 7 | -2 | 15 | 15 |

Step 1 poochhta hai `a > b`, 7 > -2, true, isliye `m` 7 hai. Step 2 poochhta hai `m > c`, 7 > 15, false, isliye `m` 15 ban jaata hai. Seedhi chain 7 par ruk jaati.

**Time complexity (samay) kya hai?** O(1): bilkul 2 comparisons. Brute force bhi O(1) hai, zyada se zyada 4 comparisons ke saath.

**Space complexity kya hai?** O(1): 3 inputs aur 1 extra box, `m`.

**Dilchasp observations.**

- `>` ya `>=` se chhapi gayi value me koi farq nahi padta. Ye sirf badalta hai ki 2 barabar numbers me se kaunsa chuna gaya.
- 2 step wala pattern accha badhta hai: 10 numbers ke saath tum wahi line 9 baar likhoge, har baar winner ko agle number se milate hue. Jaldi hi ek loop ye tumhare liye karega.
- Seedhi chain wala bug accha chhupta hai: ye pass hota hai jab `a` sabse bada ho, jab `b` sabse bada ho, aur jab `c` sabse bada ho aur `a <= b`. Input ki sirf ek shakal ise pakadti hai, isliye tumhe wo shakal jaan-boojh kar sochni padti hai.

**Aam galtiyan.**

- Seedhi chain `a > b ? a : b > c ? b : c` likhna.
- Doosre step me winner ki jagah `b` ko `c` se milana.
- Best value 0 se shuru karna, jo saare negative inputs ko tod deta hai.
- Ternaries ko bina brackets ke nest karna, jisse koi unhe padh na sake.

> **Note:** "3 me sabse bada" ke liye sabse bade ko teeno 3 positions me test karo, baaki 2 ko dono order me. Ye 6 chhote cases hain, aur ye upar ke har bug ko pakadte hain.

**Related problems.** `month-days-switch` ek `case` ke andar 29 aur 28 me chunne ke liye ternary use karta hai. `triangle-type` 3 sides ko milata hai, jahan pehle sabse badi side dhoondhna checks ko aasaan banata hai.

**Interview follow-up.** Kya tum bina kisi comparison ke 3 numbers me sabse bada dhoondh sakte ho? 2 numbers ke liye bada hai `(a + b + |a - b|) / 2`. Ise do baar lagao. Par range dhyaan rakho: yahan `a - b` 2 × 10^9 tak pahunch sakta hai, jo 32-bit `int` ko overflow karta hai, isliye us trick ko 64 bits chahiye.

**Ternaries se sabse bada chunne ke liye 2 ko ek saath milao, winner ko aage le jao, ek asli input se shuru karo, aur har nested `? :` par brackets lagao.**
