## Samasya

**Meenakshi ke paas `n` laddoo hain aur wo sabko ek tay size `k` ke dibbon me pack karna chahti hai, bina kuch bache. Print karo ki kitne sizes `k` chalte hain, yaani kitne numbers `n` ko poora divide karte hain.**

```
Input:
12

Output:
6
```

12 ke liye chalne wale sizes hain 1, 2, 3, 4, 6 aur 12. 5 ka box nahi chalta: 12 laddoo se 5 wale 2 poore box bante hain aur 2 laddoo bach jaate hain. To jawab 6 hai.

Maths ki bhasha me, samasya `n` ke divisors ki ginti poochhti hai. Ye hissa aasaan hai. Mushkil hissa size hai: `n` 10^12 tak ho sakta hai. 1 se `n` tak har size par loop bahut dheema hai, aur ye samasya ek kaafi chhota loop dhoondhne aur ye prove karne ke baare me hai ki wo phir bhi har divisor dhoondh leta hai.

## Samasya samjho

Turant hal par mat koodo. Pehle statement dheere padho aur sawaal poochho; isse chhoti galti ka mauka kam hota hai.

> **Note:** Loop likhne se pehle uski lambai ko judge ki speed se milao. Ek judge machine prati second lagbhag 10^8 saadhe steps karti hai. Agar loop ko 10^12 steps chahiye, to use lagbhag 10^4 seconds chahiye, jo kareeb 3 ghante hai.

Statement ko tod kar dekho:

- **Size `k` tab chalta hai jab `k`, `n` ko divide kare.** Matlab `n % k == 0`.
- **Dono sire ginte hain.** Size 1 (har laddoo apne box me) aur size `n` (sab kuch ek box me) hamesha chalte hain.
- **Hum ginti print karte hain, list nahi.** Divisors ko store karne ki kabhi zaroorat nahi.

Hal pata nahi, par dhaancha pata hai:

```
answer = number of k in 1..n with n % k == 0
```

### Input ke sawaal

- `n` kitna bada ho sakta hai? **10^12 tak.** Ye sabse bade 32-bit `int` (2147483647) se upar hai. Iske liye C++ me `long long` aur Java me `long` chahiye. JavaScript me 10^12, 2^53 se neeche hai, isliye saadha `Number` abhi bhi exact hai.
- Kitne numbers? **Har test me sirf 1.** To poori time limit ek `n` ke liye hai.
- Kya `n` 1 ho sakta hai? **Haan.** 1 ka theek 1 divisor hai, khud wahi.
- Jawab kitna bada ho sakta hai? **Zyada se zyada 6720.** Aage dekhenge ki sabse zyada divisors wala number bhi sasta hai. Jawab kabhi dikkat nahi; loop ki lambai dikkat hai.

## Hal tak pahuncho

Chalo kuch examples haath se karte hain.

**Example 1:** `n = 12` → 6 divisors: 1, 2, 3, 4, 6, 12.

**Kyun ye example?** Divisors ko aisi jodiyon me dekho jinka guna 12 ho: (1, 12), (2, 6), (3, 4). Har divisor ka ek saathi hai. Yahi idea samasya hal karta hai.

**Example 2:** `n = 36` → 9 divisors: 1, 2, 3, 4, 6, 9, 12, 18, 36.

**Kyun ye example?** Jodiyan hain (1, 36), (2, 18), (3, 12), (4, 9) aur (6, 6). Aakhri jodi me ek hi number do baar hai. 9 odd hai, aur ye ittefaq nahi: sirf perfect square ke divisors ki ginti odd hoti hai.

**Example 3:** `n = 13` → 2 divisors: 1 aur 13.

**Kyun ye example?** Prime number ki sirf jodi (1, 13) hai. Har loop ko phir bhi pakka karna hai ki koi aur ise divide nahi karta. Prime ke liye loop ka lagbhag har check "nahi" kehta hai.

**Example 4:** `n = 1` → 1 divisor.

**Kyun ye example?** Akeli jodi (1, 1) hai, phir se ek perfect square. Jo program har jodi par hamesha 2 jodta hai wo yahan 2 print karta hai.

**Example 5:** `n = 10^12` → 169 divisors.

**Kyun ye example?** Ye sabse bada input hai. Ye perfect square bhi hai, kyunki 10^12 = (10^6)^2, isliye iske divisors ki ginti odd hai. Ye dheeme loop aur "root ko do baar gino" bug dono ko todta hai.

### Brute force

Har size try karo:

```
count = 0
for k = 1 to n:
    if n % k == 0: count += 1
```

Ye saaf taur par sahi hai. Ye kitna dheema hai? Ye theek `n` baar chalta hai. Kuch `n` ke liye iska matlab ye hai:

| n | steps | 10^8 steps prati second par time |
|---|---|---|
| 10^6 | 10^6 | 0.01 seconds |
| 10^8 | 10^8 | lagbhag 1 second |
| 10^10 | 10^10 | lagbhag 100 seconds |
| 10^12 | 10^12 | lagbhag 3 ghante |

Aur 64-bit numbers par `%` saadhe operations me se dheeme walon me hai, isliye asli numbers aur bhi bure hain. Brute force O(n) hai, aur `n = 10^12` ke liye O(n) kaafi nahi. Hume kahin chhota loop chahiye.

Ek pehla sudhaar jo log aksar try karte hain: "`n` ko chhod kar koi divisor `n / 2` se bada nahi, isliye sirf `n / 2` tak loop chalao aur `n` ke liye 1 jodo." Ye sach hai, aur jawab sahi rehta hai. Par `n = 10^12` ke liye loop phir bhi 5 · 10^11 steps hai, 3 ki jagah lagbhag 1.5 ghante. Loop ko kisi constant factor se kaatne se O(n) kuch behtar nahi banta. Time limit ko harane ke liye hume aisa loop chahiye jiski lambai khud `n` se bahut dheere badhe.

### Optimal

**Jodi wala idea.** Agar `i`, `n` ko divide karta hai, to `n / i` bhi `n` ko divide karta hai, kyunki `i · (n / i) = n`. To divisors jodiyon `(i, n / i)` me aate hain.

**Mukhya fact: har jodi me chhota number zyada se zyada √n hai.** Maan lo jodi ke dono numbers √n se bade hon. Tab unka guna √n · √n = n se bada hoga. Par guna theek `n` hai. Ye namumkin hai. To har jodi ka kam se kam ek number zyada se zyada √n hai.

Iska matlab: agar hum 1 se √n tak har `i` try karein, to hum har jodi ke chhote sadasya se milte hain. Har `i` jo `n` ko divide kare, uske liye hum 2 divisors ginte hain: `i` aur uska saathi `n / i`. Saathi kam se kam √n hai, isliye hum loop me use dobara nahi milte.

`n = 10^12` ke liye √n = 10^6. Loop 10^12 ki jagah 10^6 steps ka hai. Ye ek million guna chhota hai: 3 ghante ki jagah lagbhag 0.01 seconds.

Yahi table phir se, ab lambe loop ke saath chhota loop bhi:

| n | brute force steps | √n loop steps |
|---|---|---|
| 10^6 | 10^6 | 10^3 |
| 10^8 | 10^8 | 10^4 |
| 10^10 | 10^10 | 10^5 |
| 10^12 | 10^12 | 10^6 |

Har baar jab `n` 100 guna badhta hai, brute force 100 guna badhta hai, par √n loop sirf 10 guna. Practice me O(√n) ka yahi matlab hai.

Chalo `n = 36` trace karte hain, jahan √36 = 6:

| i | 36 % i | hum kya jodte hain |
|---|---|---|
| 1 | 0 | 2, 1 aur 36 ke liye |
| 2 | 0 | 2, 2 aur 18 ke liye |
| 3 | 0 | 2, 3 aur 12 ke liye |
| 4 | 0 | 2, 4 aur 9 ke liye |
| 5 | 1 | kuch nahi |
| 6 | 0 | ? |

**Lekin ye galat jawab deta hai!** Agar `i = 6` par bhi 2 jodein, to total 2 + 2 + 2 + 2 + 2 = 10 hai. Sahi jawab 9 hai. `i = 6` par saathi 36 / 6 = 6 hai, wahi number. Humne size 6 ko do baar gin liya.

Sudhaar ek check hai: jab `i · i == n`, jodi me sirf 1 number hai, isliye 2 nahi, 1 jodo. Isse `i = 6` 1 jodta hai aur total 8 + 1 = 9 hai. Sahi.

Chalo sudhaar ko aise number par jaanchte hain jo square nahi hai, `n = 20`. Yahan √20 lagbhag 4.47 hai, isliye `i` jaata hai 1, 2, 3, 4. Values 1, 2 aur 4, 20 ko divide karti hain, saathi 20, 10 aur 5 ke saath. Inme se koi apna saathi khud nahi, isliye har ek 2 jodta hai aur jawab 6 hai. Divisors hain 1, 2, 4, 5, 10 aur 20. Phir se sahi, aur square wala check kabhi chala hi nahi.

> **Note:** Ye har `n` ke liye sirf ek baar ho sakta hai, `i = √n` par, aur sirf tab jab `n` perfect square ho. Isiliye perfect squares, aur sirf perfect squares, ke divisors ki ginti odd hoti hai. Is tarah ke loop ke apne tests me hamesha ek perfect square daalo.

**"√n tak" kaise likhein?** Do tareeke hain.

1. `for (i = 1; i <= sqrt(n); i++)`. Ye floating-point `sqrt` call karta hai. 10^12 tak ki values ke liye ye sahi bound de deta hai. Par 10^18 ke paas `double` `n` ko exact rakh bhi nahi sakta, aur jo root wo lautata hai wo 1 se galat ho sakta hai. Tab loop ya to root chhod deta hai ya ek value zyada check karta hai.
2. `for (i = 1; i * i <= n; i++)`. Ye sirf integers use karta hai, isliye exact hai. Yahi zyada surakshit aadat hai.

Option 2 ka apna jaal hai. **`i * i` 64 bits me nikalna zaroori hai.** Agar `i` 32-bit `int` hai, to `i * i` bhi 32 bits me nikalta hai. `i = 46341` par asli square 2147488281 hai, jo 2147483647 se upar hai. Java me product ghoom kar −2147479015 ban jaata hai. Negative number hamesha `n` se chhota ya barabar hai, isliye test `i * i <= n` sach rehta hai aur loop chalta hi rehta hai, √n se bahut aage. C++ me signed overflow undefined behaviour hai, isliye program kuch bhi kar sakta hai. To C++ me `i` ko `long long` aur Java me `long` banao. Tab `i * i` zyada se zyada lagbhag 10^12 hai, jo aaraam se aata hai.

> **Note:** "n 64 bits me aata hai" kaafi nahi. Jo bhi value tum nikaalo, wo us type me aani chahiye jisme wo nikali ja rahi hai. `i` ek `int` me aata hai, par `i * i` nahi, aur `i` ka type hi `i * i` ka type tay karta hai.

**Kya jawab ka size matter karta hai?** Nahi. Loop hamesha lagbhag √n baar chalta hai, `n` jo bhi ho. Prime 999999999989 ke 2 divisors hain aur loop 999999 baar chalta hai. Number 963761198400 ke 6720 divisors hain, `n ≤ 10^12` me sabse zyada, aur loop 981713 baar chalta hai. Kaam same hai. Sirf `n` ka size time tay karta hai.

**Ye brute force jitna hi kyun ginta hai?** Brute force har divisor ko ek baar ginta hai. Hamara loop har jodi ko ek baar ginta hai, 2 divisors ki tarah, ya 1 divisor ki tarah jab jodi `(√n, √n)` ho. Har divisor theek ek jodi me hai, aur har jodi ka chhota sadasya 1..√n me hai. To dono loops ek hi set ginte hain, aur jawab milte hain.

## Code likho

Agar jodi wala idea saaf hai, to ye hissa aasaan hai. Pehle sanity checks:

- Kya `n` **64-bit** number ki tarah padha gaya? C++ me `long long n; cin >> n;`. Java me line par `Long.parseLong`. `Integer.parseInt` 2147483647 se upar ke kisi bhi `n` par exception phenkta hai.
- Kya loop variable `i` bhi 64-bit hai, taaki `i * i` overflow na ho?
- Kya loop condition `i * i <= n` hai, `<=` ke saath? `<` ke saath perfect square ka root kabhi try nahi hota.
- Kya divisor 2 jodta hai, aur perfect square ka root sirf 1?
- Kya counter shuru me 0 hai? `int` counter kaafi hai: jawab zyada se zyada 6720 hai.

[[code-tabs]]

Code me do chhoti baatein. C++ aur Java loops `i * i == n` sirf `n % i == 0` wali branch ke andar check karte hain, isliye un bahut saare `i` ke liye jo `n` ko divide nahi karte, extra check ka kharcha zero hai. Aur JavaScript version saadhe numbers use karta hai: `n` aur `i * i` zyada se zyada lagbhag 10^12 hain, 2^53 se neeche, isliye har value exact hai. Agar is samasya me `n` 10^18 tak hota, to JavaScript ko `BigInt` chahiye hota.

## Jaancho aur seekho

Chalo code ko doosre sample, `n = 36`, par chalate hain aur har divisor dekhte hain jo wo dhoondhta hai.

[[visual:divisor-dry-run]]

Loop `i` ko 1 se 6 tak try karta hai. Values 1, 2, 3 aur 4, 36 ko divide karti hain, aur har ek 2 jodti hai: count jaata hai 2, 4, 6, 8. Value 5, 36 ko divide nahi karti. `i = 6` par `6 · 6 = 36`, isliye ye sirf 1 jodta hai aur count 9 hai. Phir `i = 7` deta hai 49, jo 36 se zyada hai, aur loop ruk jaata hai.

Ab sabse bade input, `n = 10^12`, ke baare me bina visual ke socho. `10^12 = 2^12 · 5^12`. Loop `i` ko 1 se 10^6 tak chalata hai. Aakhri value, `i = 10^6`, root hai, kyunki 10^6 · 10^6 = 10^12. Ye 1 jodta hai. Baaki 168 divisors 84 jodiyon me aate hain, aur har jodi 2 jodti hai. Isse 168 + 1 = 169 milta hai. Loop ne kul 10^6 steps kiye.

Agar tum apna code test karo, to aise inputs chuno jo har ek ek idea todein. 1 lo, sabse chhota perfect square. 13 ya 999999999989 jaisa prime lo, jiske sirf 2 divisors hain. 36 aur 10^12 lo, perfect squares jahan root ek baar ginna hai. 32-bit `i * i` pakadne ke liye 2147483648 lo, jo 2^31 hai. Sabse bade jawab ke liye 963761198400 lo. Expected jawab hain 1, 2, 2, 9, 169, 32 aur 6720.

**Time complexity:** O(√n). `n ≤ 10^12` ke liye ye zyada se zyada 10^6 loop steps hain, C++ aur Java me kuch milliseconds aur Python me ek second se kaafi kam.

**Space complexity:** O(1). Hum sirf `i` aur count rakhte hain.

Dilchasp observations:

- **Jodiyan kaam aadha karti hain, aur √n use lagbhag kuch nahi bana deta.** Ye "n ka aadha" nahi hai. Ye "n ka square root" hai, aur bade `n` ke liye ye bahut bada fark hai: 10^6 banaam 10^12.
- **Sirf perfect squares ke divisors ki ginti odd hoti hai.** Har jodi 2 jodti hai, root wali jodi ko chhod kar.
- **Kaam bada ho tab bhi jawab chhota ho sakta hai.** 10^12 ke paas ke prime ke sirf 2 divisors hain, par pakka karne ke liye hume phir bhi saare 999999 ummeedwar check karne padte hain.

Aam galtiyan:

- `k` ko 1 se `n` tak chalana. Ye sahi hai par O(n), aur 10^12 ke paas ke `n` ke liye TLE hai.
- `i = √n` par 2 jodna. Tab 36 ya 10^12 jaise perfect squares 1 zyada aate hain.
- `i` ko `int` me rakhna. `i * i`, `i = 46341` se ghoom jaata hai, aur 2^31 se upar ke `n` ke liye loop time me nahi rukta.
- `<=` ki jagah `i * i < n` likhna. Tab perfect square ka root kabhi nahi ginta.
- Floating point ke `sqrt` ko bina dhyan ke loop ka bound banana. Bade values ke liye ye ek se galat ho sakta hai.

Is chapter ke related sawaal: `halve-or-step` (ek aur loop jo lamba lagta hai par prove karke chhota hai) aur `stacked-cups-total` (jahan ek formula dheeme loop ki jagah leta hai).

Interview follow-ups:

- **Divisors ko badhte kram me print karo.** Loop me har `i` ko list `small` me aur har saathi `n / i` ko list `big` me daalo (saathi chhod do jab wo `i` ke barabar ho). Phir `small` print karo, phir `big` ulta. Saathi bade se chhote kram me aate hain, isliye unhe ulta karne se badhta kram milta hai. Kharcha ab bhi O(√n) hai.
- **Ek saath bahut saare numbers ke divisors gino, maan lo 1 se 10^6 tak har number.** √n loop ko 10^6 baar bulane me lagbhag 10^6 · 10^3 = 10^9 steps lagte hain. Tez tareeka: 1 se 10^6 tak har `d` ke liye, `d` ke har multiple me 1 jodo. Kul kaam 10^6 · (1 + 1/2 + 1/3 + ...) hai, jo lagbhag 10^6 · 14 hai, yaani kareeb 1.4 · 10^7 steps.
- **Iski jagah prime factors use karo.** Agar `n = p1^e1 · p2^e2 · ...`, to divisors ki ginti `(e1 + 1) · (e2 + 1) · ...` hai, kyunki divisor har exponent ko 0 se uske maximum tak chunta hai. 12 = 2^2 · 3 ke liye ye 3 · 2 = 6 deta hai. 10^12 = 2^12 · 5^12 ke liye ye 13 · 13 = 169 deta hai. 963761198400 = 2^6 · 3^4 · 5^2 · 7 · 11 · 13 · 17 · 19 · 23 ke liye ye 7 · 5 · 3 · 2^6 = 6720 deta hai. Trial division se factors dhoondhna bhi worst case me O(√n) hai, par aksar jaldi khatam ho jaata hai.
- **Agar `n` 10^18 tak ho sakta?** Tab √n 10^9 hai, aur loop ko lagbhag 10^9 steps chahiye, har ek me 64-bit `%`. Ye kai seconds hai, bahut dheema. Ek aam sudhaar hai ki pehle 10^6 tak ke har prime factor ko divide karke nikaal do. Jo bachta hai wo 1, ek prime, ek prime ka square, ya 2 alag primes ka guna hai, aur har case ki divisor ginti pata hai. Wo idea aage ke chapter ka hai; yahan baat ye hai ki bound theek batata hai ki √n loop kab kaafi nahi rehta.
- **Ginti ki jagah divisors ka sum.** Wahi loop: har jodi ke liye `i + n / i` jodo, aur `i · i = n` par sirf `i`. Sum `n` se kai guna bada ho sakta hai, isliye 64-bit total chahiye.

**Revision card:** divisors `(i, n / i)` jodiyon me aate hain jahan `i ≤ √n`, isliye loop jab tak `i * i <= n`: `n ≤ 10^12` ke liye zyada se zyada 10^6 steps. Har divisor par 2 jodo aur `i * i == n` par 1. `i` ko `long long` / `long` me rakho, kabhi `int` me nahi.

**Har divisor dhoondhne ke liye har number dekhna zaroori nahi; square root tak dekhna hi har jodi ke ek sadasya se mila deta hai.**
