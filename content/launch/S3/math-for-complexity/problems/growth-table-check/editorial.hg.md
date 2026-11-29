## Samasya

**Ananya ke paas 6 programs hain jo size `n` ke input par `n`, `n·L`, `n^2`, `n^3`, `2^n` aur `n!` steps lete hain, jahan `L` `n` ke binary digits ki ginti hai. Uska laptop zyada se zyada `B` steps kar sakta hai. Har jodi `n B` ke liye 6 shabd print karo: YES agar us program ko zyada se zyada `B` steps chahiye, warna NO.**

```
Input:
3
5 100
10 1000
1 1

Output:
YES YES YES NO YES NO
YES YES YES YES NO NO
YES YES YES YES NO YES
```

`n = 5` ke liye 6 counts hain 5, 15, 25, 125, 32 aur 120. Sirf 125 aur 120 `B = 100` se upar hain, isliye 4th aur 6th shabd NO hain. `n = 10` ke liye counts hain 10, 40, 100, 1000, 1024 aur 3628800. Count 1000 `B` ke barabar hai, aur "zyada se zyada" me barabar bhi shaamil hai, isliye ye YES hai. `n = 1` ke liye 2^1 = 2 ko chhod kar har count 1 hai.

Ye samasya us sawaal ka chhota roop hai jo tum har contest problem se pehle poochhte ho: "is `n` ke saath kaunsi complexity kaafi tez hai?"

## Samasya samjho

Turant hal par mat koodo. Pehle statement dheere padho aur sawaal poochho; isse chhoti galti ka mauka kam hota hai.

> **Note:** Interview me code likhne se pehle input ke baare me poochho. Yahan sabse kaam ka sawaal "n kitna bada hai?" nahi, balki "jin numbers ko compare karna hai wo kitne bade hain?" hai.

Statement ko tod kar dekho:

- **6 step counts, hamesha usi kram me.** `n`, `n·L`, `n^2`, `n^3`, `2^n`, `n!`.
- **`L` `n` ke binary digits ki ginti hai.** `n = 5` (binary 101) ke liye ye 3 hai. `n = 1024` (binary 10000000000) ke liye ye 11 hai. Ye `floor(log2 n) + 1` hai, decimal digits ginne wala hi idea, bas base 2 me.
- **"Khatam hota hai" matlab count zyada se zyada `B` hai.** `B` ke barabar bhi YES hai.
- **Har sawaal ki 6 shabdon wali ek line.**

Hal pata nahi, par dhaancha pata hai:

```
fits(f, n, B) -> YES if f(n) <= B, else NO
```

### Input ke sawaal

- `n` kitna bada ho sakta hai? **10^9 tak.** Ye 32-bit `int` me aata hai, par isse jo bhi guna karoge wo shayad na aaye.
- `B` kitna bada ho sakta hai? **10^18 tak.** Iske liye `long long` (C++) ya `long` (Java) chahiye.
- Kitne sawaal? **10^4 tak.** To har sawaal sasta hona chahiye.
- Kya `n` ya `B` 0 ho sakta hai? **Nahi.** Dono kam se kam 1 hain, isliye `n` se divide karna safe hai.

### Har count ke size ke sawaal

Ye samasya ka dil hai. Sabse bada `n = 10^9` lo aur har count dekho:

- `n` = 10^9. Theek.
- `n·L` = 10^9 · 30 = 3 · 10^10. 64 bits me theek.
- `n^2` = 10^18. Bas aa jaata hai: signed 64-bit type lagbhag 9.2 · 10^18 tak rakhta hai.
- `n^3` = 10^27. **Nahi aata.**
- `2^n` = 2^(10^9), lagbhag 300 million decimal digits wala number. **Nahi aata, aur nikalna bhi samajhdaari nahi.**
- `n!` aur bhi bada hai. **Wahi baat.**

To asli kaam ye hai: "kya f(n) zyada se zyada B hai?" ka jawab do, un numbers ke liye jinhe hum likh bhi nahi sakte. Ye ek aam skill hai. Ye tab aati hai jab bhi tum jaanchte ho ki koi product overflow hota hai ya nahi, ya koi loop count bahut bada hai ya nahi.

## Hal tak pahuncho

Chalo kuch examples haath se karte hain.

**Example 1:** `n = 5, B = 100` → `YES YES YES NO YES NO`.

**Kyun ye example?** Itna chhota hai ki har count nikal sako. Ye ye bhi dikhata hai ki 6 counts hamesha badhte kram me nahi hote: `n = 5` ke liye 2^5 = 32, 5^3 = 125 se chhota hai. Badhne ka kram sirf bade `n` par dikhta hai.

**Example 2:** `n = 10, B = 1000` → `YES YES YES YES NO NO`.

**Kyun ye example?** Yahan 10^3 = 1000 theek `B` hai. Jo program `≤` ki jagah `<` use kare, wo NO print karke fail hota hai. Aur 2^10 = 1024 `B` se bas upar hai, isliye power wala check bhi exact hona chahiye.

**Example 3:** `n = 1, B = 1` → `YES YES YES YES NO YES`.

**Kyun ye example?** Dono values sabse chhoti hain. 2^1 = 2 ko chhod kar har count 1 hai. Dhyan do ki 1! = 1, isliye `n = 1` par factorial loop bilkul nahi chalna chahiye.

**Example 4:** `n = 10^9, B = 10^18` → `YES YES YES NO NO NO`.

**Kyun ye example?** Ye sabse bada input hai. `n^2 = 10^18` theek `B` hai, isliye YES. `n^3 = 10^27` 64 bits ke liye bahut bada hai. Yahi example overflow bug ko todta hai.

**Example 5:** `n = 19, B = 121645100408832000` → saare 6 YES.

**Kyun ye example?** Ye `B` theek 19! hai. `n = 19` ke liye baaki har count bahut chhota hai. Isse pata chalta hai ki factorial check theek `B` par rukta hai, ek kadam pehle nahi.

### Growth table

Chalo samasya ko uske asli kaam ke liye use karte hain. Ek aam judge machine ek second me lagbhag 10^8 saadhe steps karti hai. To `B = 10^8` lo aur poochho: har program sabse bada kaunsa `n` sambhal sakta hai?

| program | sabse bada n jisme f(n) ≤ 10^8 |
|---|---|
| n | 100000000 |
| n·L | 4347826 |
| n^2 | 10000 |
| n^3 | 464 |
| 2^n | 26 |
| n! | 11 |

Table ko upar se neeche padho. Har row apne upar wali row se bahut kamzor program hai. `n·L` se `n^2` par jaane se sabse bada `n` lagbhag 4 million se 10 thousand reh jaata hai. `n^3` se `2^n` par jaane se 464 se 26 reh jaata hai.

Ab ulta padho. Koi problem kehta hai `n ≤ 10^5`. `n = 10^5, B = 10^8` daalo:

- `n` = 10^5: YES.
- `n·L` = 10^5 · 17 = 1700000: YES.
- `n^2` = 10^10: NO, lagbhag 100 guna dheema.
- `n^3`, `2^n`, `n!`: NO.

Yahi doosra sample hai. Isiliye `n ≤ 10^5` wale itne saare problems O(n log n) solution chahte hain: O(n^2) khatam nahi hota.

> **Note:** Table ko aadat bana lo. Constraints padhte waqt poochho: ye `n` table ki kaunsi row allow karta hai? `n ≤ 20` 2^n ka ishaara hai, `n ≤ 500` n^3 ka, `n ≤ 5000` n^2 ka, aur `n ≤ 10^5` ya zyada n log n ya n ka.

Observations:

- Pehle 3 counts ki value zyada se zyada 3 · 10^10 ya 10^18 hai. Ye 64-bit type me aate hain, isliye seedhe nikaale ja sakte hain.
- `n^3` ki value 10^27 ho sakti hai. Ise kabhi 64 bits me nahi nikalna.
- `2^n` aur `n!` itni tezi se badhte hain ki sirf kuch kadam matter karte hain. 2^60 pehle hi 10^18 se upar hai, aur 20! bhi.

### Brute force

Python integers kabhi overflow nahi hote. To Python me hum counts lagbhag seedhe likh sakte hain:

```
values = [n, n*L, n**2, n**3, 2**n, factorial(n)]
```

Lagbhag, kyunki `n = 10^9` ke saath `2**n` 300 million digits wala number hai. Use banane me bahut time aur memory lagti hai. Ilaaj ek fact hai: `B ≤ 10^18 < 2^64`, to kisi bhi `n ≥ 64` ke liye `2^n` ka jawab pakka NO hai. Isi tarah 21! pehle hi 10^18 se upar hai. To brute force `2**min(n, 64)` aur `factorial(min(n, 21))` use karta hai. Isse wahi jawab aate hain, chhote numbers ke saath.

Ye Python me chalta hai. C++ aur Java me muft ka big integer nahi hai, to hame alag idea chahiye. Pehle do seedhe koshishein dekhte hain.

**Koshish 1: bas `n * n * n` ko 64-bit type me nikalo.**

**Lekin ye galat jawab deta hai!** `n = 10^9` lo. Asli cube 10^27 hai. `long long` sirf value modulo 2^64 rakhta hai, signed number ki tarah padha hua. Isse −6930898827444486144 milta hai. Ye negative hai, to kisi bhi `B` se chhota hai, aur program `n^3` ke liye YES print karta hai. C++ me signed overflow undefined behaviour hai, isliye compiler ko wo number dena bhi zaroori nahi. Java me ye defined hai, par result phir bhi galat hai.

Cube `n = 2097152` (jo 2^21 hai) se upar 2^63 − 1 ko paar kar jaata hai. To lagbhag 2 million se 10^9 tak ka har `n` khatre me hai. Chhote tests ise kabhi nahi pakadte.

> **Note:** "long long me aata hai" har beech wali value ke liye jaanchna padta hai, sirf inputs ke liye nahi. `n` 32 bits me aata hai, `n * n` 64 bits me aata hai, par `n * n * n` 64 bits me nahi aata.

**Koshish 2: `2^n` aur `n!` ko `n` kadam wale loop se banao.**

Overflow se bachne ke liye loop value ko cap kar sakta hai: jab wo `B` paar kare, use `B + 1` par rakho. Tab jawab sahi aate hain. Par loop phir bhi `n` baar chalta hai. `n = 10^9` par ek hi sawaal ke liye 10^9 kadam, pehle hi lagbhag 1 se 3 second. 10^4 sawaalon ke saath 10^13 kadam, ghanton ka kaam. Ye TLE hai.

Ilaaj ye hai ki jaise hi value `B` paar kare, loop rok do. Tab `2^n` ke liye loop zyada se zyada lagbhag 60 baar aur `n!` ke liye lagbhag 20 baar chalta hai, `n` kitna bhi bada ho.

### Optimal

Hame do tools chahiye.

**Tool 1: product ko division se compare karo.** Positive integers `a`, `b` aur `B` ke liye:

`a · b ≤ B` theek tab sach hai jab `a ≤ floor(B / b)`.

Kyun? Agar `a ≤ floor(B / b)`, to `a · b ≤ floor(B / b) · b ≤ B`. Agar `a > floor(B / b)`, to `a ≥ floor(B / b) + 1`, isliye `a · b ≥ (floor(B / b) + 1) · b > B`, kyunki `floor(B / b) + 1` `B / b` se zyada hai. Dono dishayein sahi hain, to dono tests hamesha ek hi jawab dete hain. Aur `B / b` zyada se zyada `B` hai, to ye kabhi overflow nahi hota.

Is tool ke saath:

- `n^2 ≤ B` ban jaata hai `n ≤ B / n`.
- `n^3 ≤ B` ban jaata hai `n · n ≤ B / n`. Yahan `n · n` zyada se zyada 10^18 hai, to 64 bits me aata hai. (Tool ko `a = n · n` aur `b = n` ke saath use karte hain.)
- `n·L ≤ B` seedha nikal sakte hain: ye zyada se zyada 3 · 10^10 hai.
- `n ≤ B` ek saadha comparison hai.

Chalo Tool 1 ko ek tedhi value par jaanchte hain: `n = 2642246` aur `B = 10^13`. Asli cube lagbhag 1.8 · 10^19 hai, `B` se bahut upar, to jawab NO hona chahiye.

- Overflow wala tareeka `n * n * n` 64 bits me nikalta hai. Asli cube 2^64 se bas upar hai, to wo ghoom kar 1054987151320 ban jaata hai. Ye lagbhag 10^12 hai, jo `B` se kam hai, to wo YES print karta hai. Galat.
- Division wala tareeka `n * n` = 6981463924516 nikalta hai, jo aaram se aata hai. Phir `B / n` = 10000000000000 / 2642246 = 3784658 (integer division). Kya 6981463924516 zyada se zyada 3784658 hai? Nahi. To wo NO print karta hai. Sahi.

Dhyan do ki division wala tareeka kabhi `B` ya `n * n` se bada number nahi chhoota. Uski chhui har value zyada se zyada 10^18 hai.

Ab doosri taraf: `n = 10^6` aur `B = 10^18`. Yahan `n^3` theek 10^18 hai, to jawab YES hai. Division wala tareeka `n * n` = 10^12 aur `B / n` = 10^12 nikalta hai. Dono barabar hain, to `≤` sach hai aur wo YES print karta hai. Agar `B` 10^18 − 1 ho, to `B / n` 999999999999 hai (neeche round hua), jo 10^12 se kam hai, aur wo NO print karta hai. Integer division ka neeche round hona hi test ko sahi banata hai.

**Tool 2: early stop ke saath banao.** `2^n` ke liye:

```
p = 1
repeat n times:
    if p > B / 2: answer NO, stop
    p = p * 2
answer YES
```

Har doubling se pehle hum Tool 1 se jaanchte hain ki kya `p · 2` `B` paar karega. Agar karega, to jawab turant NO. Warna `p · 2 ≤ B`, to `p` kabhi `B` se upar nahi jaata aur kabhi overflow nahi ho sakta. Aur kyunki `p` har baar double hota hai aur use zyada se zyada 10^18 rehna hai, loop khatam hone ya rukne se pehle zyada se zyada 59 poore kadam chalta hai. To ye zyada se zyada lagbhag 60 kadam hai, tab bhi jab `n = 10^9`.

`n!` ke liye wahi idea hai, `i = 2, 3, 4, ...` se guna karte hue:

```
f = 1
for i = 2 to n:
    if f > B / i: answer NO, stop
    f = f * i
answer YES
```

Check `f > B / i` phir se Tool 1 hai: ye kehta hai ki `f · i` `B` paar karega. Kyunki 19! lagbhag 1.2 · 10^17 hai aur 20! lagbhag 2.4 · 10^18, loop zyada se zyada `i = 20` tak ruk jaata hai.

> **Note:** Guna se **pehle** ruko, baad me nahi. Agar pehle guna karo aur phir `f > B` jaancho, to `f · i` shayad pehle hi overflow ho chuka ho. `B` 10^18 ke paas aur `i = 20` ke saath product 2 · 10^19 ke paas ho sakta hai, jo 64-bit limit se upar hai.

**Binary digits `L`.** Integer tareeka use karo. C++ me `__lg(n) + 1` sabse upar wale set bit ki position plus 1 deta hai. Java me `64 - Long.numberOfLeadingZeros(n)`. Python me `n.bit_length()`. Yahan `double` par `log2` mat lagao: ye wahi rounding ka khatra hai jo tumne is chapter ke pichhle problems me dekha.

## Code likho

Agar dono tools saaf hain, to ye hissa aasan hai. Pehle sanity checks:

- Kya `B` **64-bit** me padha gaya? Java me kya exact padha gaya? `StreamTokenizer` numbers ko `double` me rakhta hai aur 10^18 wali values ko round kar dega, isliye Java reference digits haath se padhta hai.
- Kya har comparison `≤` hai, `<` nahi?
- Kya `n^3` ka check `n * n <= B / n` hai, kabhi `n * n * n <= B` nahi?
- Kya `2^n` aur `n!` ke loops us guna se **pehle** rukte hain jo `B` paar karega?
- Kya `L` integers se nikala gaya?
- Kya output ek string me bana kar ek baar print hota hai? 10^4 lines ke saath ye matter karta hai.
- JavaScript me kya `n` aur `B` dono `BigInt` hain? `B` 10^18 ho sakta hai, 2^53 se bahut upar.

[[code-tabs]]

Code me do chhoti baatein. Pehli, C++ aur Java loops 64-bit loop counter use karte hain. Early-stop loops ke liye iski zaroorat nahi, par iska kuch kharcha bhi nahi. Doosri, `n * L` seedha nikala jaata hai; `n ≤ 10^9` aur `L ≤ 30` ke saath ye zyada se zyada 3 · 10^10 hai.

## Jaancho aur seekho

Chalo code ko ek sawaal, `n = 5` aur `B = 100`, par chalate hain aur dono loops dekhte hain.

[[visual:growth-dry-run]]

Power loop 5 baar double karta hai: 2, 4, 8, 16, 32. Ye kabhi 100 paar nahi karta, to `2^5` YES hai. Factorial loop 2, 6, 24 chalta hai. `i = 5` par check dekhta hai ki 24 100 / 5 = 20 se zyada hai, to 24 · 5 = 120 `B` paar karega. Loop rukta hai aur `5!` NO hai.

Ab sabse bade sawaal, `n = 10^9` aur `B = 10^18`, ke baare me bina visual ke socho. Power loop `p` ko 2^59 = 576460752303423488 tak double karta hai. Agle kadam par wo dekhta hai ki 2^59 10^18 / 2 se zyada hai, to 60 checks ke baad NO jawab deta hai. Factorial loop 19! = 121645100408832000 tak pahunchta hai. `i = 20` par wo dekhta hai ki 19! 10^18 / 20 se zyada hai, to 19 checks ke baad NO jawab deta hai. Kisi bhi loop ko farak nahi padta ki `n` 10^9 hai: wo isliye rukte hain kyunki values badi ho gayin, isliye nahi ki wo `n` tak pahunche.

**Time complexity (samay):** har sawaal O(1): 4 seedhe checks plus `2^n` ke liye zyada se zyada lagbhag 60 kadam aur `n!` ke liye lagbhag 20 kadam. 10^4 sawaalon ke liye kul ek million se kam kadam.

**Space complexity:** output ke alawa O(1).

Dilchasp observations:

- **Kisi number ko jaane bina use `B` se compare kar sakte ho.** Division `a · b ≤ B` ko `a ≤ B / b` bana deta hai, aur left side chhoti rehti hai.
- **Tez badhne wale functions ko jaanchna sasta hai.** Kyunki `2^n` aur `n!` phat padte hain, sirf pehle 60 ya 20 kadam hi kabhi matter karte hain. Function jitna tez badhe, loop utni jaldi rukta hai.
- **Growth table constraints padhne ka tool hai.** Lagbhag 10^8 steps prati second ke saath `n ≤ 10^5` code likhne se pehle hi `n^2` ko bahar kar deta hai.

Aam galtiyan:

- `long long` ya `long` me `n * n * n` nikalna. Ye `n = 2097152` se upar ghoom jaata hai.
- `2^n` ya `n!` ko `n` kadam se bina early stop ke banana. Bade `n` par TLE deta hai.
- Guna ke baad check karna, pehle nahi. Overflow pehle hi ho chuka hota hai.
- `≤` ki jagah `<` use karna. Samples me counts theek `B` ke barabar hain.
- Java me `B` ko `StreamTokenizer` se padhna, ya JavaScript me saadhe `Number` ki tarah.

Is chapter ke related sawaal: `doubling-to-reach` (kisi number ko paar karne tak kitni doublings) aur `ticket-number-digits` (`L` ka decimal version, aur `double` ka ek aur jaal).

Interview follow-ups:

- **Sabse bada `n` kya hai jisme `n^3 ≤ B`?** `n` par binary search karo aur andar wahi check `n · n ≤ B / n` use karo. Upar wali growth table aise hi bani thi.
- **Agar counts kisi bhi `k` ke liye `n^k` hon?** `n` ko ek chalte product me `k` baar guna karo, aur jaise hi `product > B / n` ho, ruk jao. Kabhi bhi lagbhag 60 se zyada guna nahi chahiye, kyunki `n ≥ 2` par har guna product ko kam se kam double karta hai.
- **Kya log domain me compare kar sakte ho, jaise `3 · log(n) ≤ log(B)`?** Mota jawab ke liye chalta hai, exact ke liye nahi. Jab `n^3` `B` ke barabar ya bahut paas ho, `double` galat taraf round kar sakta hai. Integer division exact hai.

**Revision card:** division se compare karo (`n ≤ B / n`, `n · n ≤ B / n`); `2^n` aur `n!` kadam dar kadam banao aur us kadam se pehle ruko jo `B` paar kare; 64 bits me kabhi `n * n * n` nahi. `B = 10^8` par growth table: `n` 10^8 tak, `n·L` lagbhag 4 · 10^6, `n^2` 10^4, `n^3` 464, `2^n` 26, `n!` 11.

**Koi number bahut bada hai, ye jaanne ke liye ye jaanna zaroori nahi ki wo kitna bada hai.**
