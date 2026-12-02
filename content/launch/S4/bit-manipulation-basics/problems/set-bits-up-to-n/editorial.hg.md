## Samasya

**`10^15` tak ke `q` values `N` diye hain; har ek ke liye saare numbers `1, 2, ..., N` ke binary roop me 1 bits ki kul ginti print karo.**

```
Input:
2
5
10

Output:
7
17
```

Pages 1 se 5 binary me `1`, `10`, `11`, `100`, `101` hain. Inme `1 + 1 + 2 + 1 + 2 = 7` ones hain, to inhe 7 ink dots chahiye. Pages 6 se 10 `2 + 3 + 1 + 2 + 2 = 10` aur jodte hain, to `N = 10` ko 17 chahiye.

## Samasya samjho

Turant code par mat koodo. 1 number ke 1 bits ginna ek line ka kaam hai, aur isi se ye problem asal se aasaan dikhta hai. Pech `N` ke size me hai. To chalo ise dheere padhte hain.

- **Input bahut se booklet sizes `N` hain.** Har ek ka jawab alag se dena hai.
- **Har `N` ke liye 1 se `N` tak har page number ka popcount jodte hain.** Kisi number ka popcount uske 1 bits ki ginti hai. Bits 0 se gine jaate hain, sabse neeche wala bit.
- **`N` `10^15` jitna bada ho sakta hai.** Ye das lakh crore pages hain. Hum unhe ek-ek karke nahi dekh sakte.
- **`5 · 10^4` tak queries hain.** To har ek ka jawab kuch darjan steps me dena hoga.

> **Note:** Interview me sabse pehle poochho "ginti 1 se shuru hoti hai ya 0 se?" aur "`N` kitna bada ho sakta hai?". Page 0 me koi 1 bit nahi, to yahan 0 ya 1 se shuru karna same total deta hai, par neeche ke formulas 0 se ginte hain, aur dono ko milana is problem ka sabse aam off-by-one hai.

Hal ka dhaancha, hal jaane se pehle:

```
read q -> for each N: count the 1 bits of 1..N without visiting the pages -> print q lines
```

### Input ke sawaal

- Kitni queries? **1 se 5 · 10^4 tak.**
- `N` kitna chhota ho sakta hai? **1.** Tab akela page 1 hai, 1 dot ke saath.
- Kitna bada? **`10^15` tak.** Iske liye 50 bits chahiye, kyunki `2^49 < 10^15 < 2^50`, to `N` ko khud 64-bit type chahiye.
- Kya queries aapas me judi hain? **Nahi.** Same `N` do baar bhi aa sakta hai.

### Output ke sawaal

- Kitni lines? **Har query ki 1, `q` lines.**
- Jawab kitna bada ho sakta hai? `2^50` se chhote number me zyada se zyada 50 bits hain, aur average me unme se lagbhag aadhe 1 hain. To total lagbhag `N · 50 / 2` ke paas hai, `N = 10^15` ke liye lagbhag `2.5 · 10^16`. **Iske liye 64 bits chahiye:** C++ me `long long`, Java me `long`. Ye `2^53` se bhi aage hai, to JavaScript ko iske liye `BigInt` chahiye.
- Kya jawab 0 ho sakta hai? **Nahi.** Akela page 1 hi 1 deta hai.

Ab task pata hai. Chalo hal dhoondhte hain.

## Hal tak pahuncho

Chalo kuch chhote cases haath se karte hain.

**Example 1:** `N = 5` → `7`.

**Kyun ye example?** Ye sample hai, itna chhota ki har page likh sakein. Iske pages binary me alag lambai ke hain: 1 bit, 2 bits aur 3 bits.

**Example 2:** `N = 7` → `12`.

**Kyun ye example?** 7 hai `2^3 - 1`, to pages 0 se 7 har 3-bit pattern theek ek baar hain. 3 bits me se har ek 8 patterns ke theek aadhe par 1 hai, to total `3 · 4 = 12` hai. Ek saaf special case jisse har formula ko milna chahiye.

**Example 3:** `N = 8` → `13`.

**Kyun ye example?** 8 hai `2^3`: Example 2 se ek page zyada, aur wo page, `1000`, sirf 1 dot jodta hai. Jo formula ek page se chookta hai wo yahan turant fail hota hai.

**Example 4:** `N = 1` → `1`.

**Kyun ye example?** Sabse chhota case. Kai galat formulas yahan 0 dete hain.

**Example 5:** `N = 10^15` → `24784747400675348`.

**Kyun ye example?** Ye asli size hai. Pages par chalne wala kuch bhi yahan nahi pahunch sakta, aur jawab 32 bits me nahi aata.

Chalo page 1 se shuru karte hain aur Example 1 seedhe tareeke se ginte hain.

- Page 1 = `1`: 1 dot. Total 1.
- Page 2 = `10`: 1 dot. Total 2.
- Page 3 = `11`: 2 dots. Total 4.
- Page 4 = `100`: 1 dot. Total 5.
- Page 5 = `101`: 2 dots. **Total 7.**

Yahi hamara brute force hai, aur ye sahi hai. Chalo dekhte hain iski keemat kya hai.

### Brute force

Pages par chalo aur har ek ka popcount jodo. C++ me `__builtin_popcountll(x)` 64-bit `x` ke 1 bits ginta hai; Java me `Long.bitCount(x)` wahi karta hai.

```
total = 0
for x = 1 .. N:
    total = total + popcount(x)
print total
```

Ye saaf sahi hai: ye theek wahi jodta hai jo statement maangta hai.

Ye kitna dheema hai? 1 query ke liye ye `N` steps karta hai. `N = 10^15` ke liye, lagbhag `10^9` steps per second par, ye `10^6` seconds hain: ek akeli query ke liye 11 din se zyada. Hamare paas aisi `5 · 10^4` tak hain. `N = 2^31`, lagbhag `2 · 10^9`, bhi akele 2 seconds leta hai. To brute force kuch hazaar tak ke `N` jaanchne ke liye theek hai, aur usse aage bekaar.

Tez popcount bhi ise nahi bachata. `__builtin_popcountll` zyadatar CPUs par ek akela machine instruction hai, aur chapter ka loop `x = x & (x - 1)` page ke sirf set bits chhoota hai. Par dono phir bhi har page par jaate hain. Keemat pages ki ginti me hai, 1 page ginne me nahi, to jo bhi idea saare `N` pages par jaata hai wo `O(N)` hai aur bahut dheema. Hal ko ek saath kai pages ginne honge.

Barbaadi kahan hai? Brute force har page ko poora dekhta hai. Par hume ye jaanne ki zaroorat nahi ki kis page me kaunse bits hain. Hume sirf totals chahiye. To chalo table ulta karte hain aur **ek baar me 1 bit position** ginte hain.

**Columns dekho.** Numbers 0 se 10 binary me likho, har row me ek, aur har column ko upar se neeche dekho. Page 0 hum jaan-boojh kar jodte hain: isme koi 1 bit nahi, to ye kuch nahi badalta, aur isse patterns saaf shuru hote hain.

| x | bit 3 | bit 2 | bit 1 | bit 0 |
|---|---|---|---|---|
| 0 | 0 | 0 | 0 | 0 |
| 1 | 0 | 0 | 0 | 1 |
| 2 | 0 | 0 | 1 | 0 |
| 3 | 0 | 0 | 1 | 1 |
| 4 | 0 | 1 | 0 | 0 |
| 5 | 0 | 1 | 0 | 1 |
| 6 | 0 | 1 | 1 | 0 |
| 7 | 0 | 1 | 1 | 1 |
| 8 | 1 | 0 | 0 | 0 |
| 9 | 1 | 0 | 0 | 1 |
| 10 | 1 | 0 | 1 | 0 |
| **ones** | 3 | 4 | 5 | 5 |

Column totals `5 + 5 + 4 + 3 = 17` hain, `N = 10` ka jawab. Aur har column ka ek pattern hai:

- **Bit 0** chalta hai `0 1 0 1 0 1 ...`: lambai 2 ka cycle, 1 zero phir 1 one.
- **Bit 1** chalta hai `0 0 1 1 0 0 1 1 ...`: lambai 4 ka cycle, 2 zeros phir 2 ones.
- **Bit 2** chalta hai `0 0 0 0 1 1 1 1 ...`: lambai 8 ka cycle, 4 zeros phir 4 ones.
- **Bit `b`** aam taur par: lambai `2^(b + 1)` ka cycle, `2^b` zeros phir `2^b` ones.

Kyun? 1 se upar ginna base 2 me gaadi ke odometer jaisa hai. Bit `b` har us baar palatta hai jab uske neeche ke bits saare 1s se saare 0s par lautte hain, jo har `2^b` steps me hota hai. To wo `2^b` numbers tak 0 rehta hai, phir `2^b` numbers tak 1, aur dohraata hai.

Observations:

- **Har column akele gina ja sakta hai.** Total column gintiyon ka jod hai.
- **Har column ek dohraata cycle hai.** Hume bas ye jaanna hai ki `0..N` me kitne poore cycles aate hain, aur agle cycle me kitna aage jaate hain.
- **Sirf lagbhag 50 columns maayne rakhte hain.** Agar `2^b > N`, to bit `b` har page par 0 hai, to hum wahan ruk jaate hain.
- **0 se ginna cycles ko line me rakhta hai.** Rows `0..N` kul `N + 1` numbers hain, aur har cycle `2^(b + 1)` ke multiple par shuru hota hai.

### Optimal

Bit `b` ke liye `half = 2^b` aur `period = 2^(b + 1)` lo. Numbers `0, 1, ..., N` kul `N + 1` numbers hain. Inhe cycles me baanto:

- **Poore cycles:** `full = (N + 1) / period` (integer division). Har ek me theek `half` ones hain. Ye `full · half` ones dete hain.
- **Adhoora cycle:** ant me `rem = (N + 1) % period` numbers bachte hain. Wo ek cycle ki shuruaat se shuru hote hain, to unme se pehle `half` zeros hain aur sirf uske baad wale 1s hain. Ye `max(0, rem - half)` ones dete hain.

To

```
ones(b) = full · half + max(0, rem - half)
answer  = ones(0) + ones(1) + ... while 2^b <= N
```

Chalo ise `N = 10` par jaanchte hain, to `N + 1 = 11`:

| b | half | period | full | rem | full · half | max(0, rem - half) | ones |
|---|---|---|---|---|---|---|---|
| 0 | 1 | 2 | 5 | 1 | 5 | 0 | 5 |
| 1 | 2 | 4 | 2 | 3 | 4 | 1 | 5 |
| 2 | 4 | 8 | 1 | 3 | 4 | 0 | 4 |
| 3 | 8 | 16 | 0 | 11 | 0 | 3 | 3 |

Column `ones` hai `5, 5, 4, 3`, theek upar wali table ke column totals, aur jod 17 hai. Bit 1 dekho: 2 poore cycles `0011 0011` 4 ones dete hain, aur bache 3 numbers, `0 0 1`, 1 aur dete hain. Bit 3 dekho: koi poora cycle fit nahi hota, aur 11 numbers me se pehle 8 zeros hain aur aakhri 3 ones.

Ab Example 3, `N = 8`, to `N + 1 = 9`. Bit 0: `full = 4`, `rem = 1`, ones `4 + 0 = 4`. Bit 1: `full = 2`, `rem = 1`, ones `4 + 0 = 4`. Bit 2: `full = 1`, `rem = 1`, ones `4 + 0 = 4`. Bit 3: `full = 0`, `rem = 9`, ones `0 + 1 = 1`. Total `4 + 4 + 4 + 1 = 13` hai. Aakhri page, 8, aakhri column ka 1 hai.

Aur Example 1, `N = 5`, to `N + 1 = 6`. Bit 0: `full = 3`, `rem = 0`, ones `3 + max(0, 0 - 1) = 3`. Bit 1: `full = 1`, `rem = 2`, ones `2 + max(0, 2 - 2) = 2`. Bit 2: `full = 0`, `rem = 6`, ones `0 + max(0, 6 - 4) = 2`. Bit 3 ki zaroorat nahi, kyunki `2^3 = 8 > 5`. Total `3 + 2 + 2 = 7` hai, sample ka jawab. Bit 0 dekho: uska adhoora cycle khaali hai, to `rem - half` hai `-1`, aur sirf `max` use total ghataane se rokta hai. Bit 1 theek apne zeros ke block ke ant par rukta hai, to wo bhi 0 jodta hai. Bit 2 ulta case hai: koi poora cycle hai hi nahi, aur uske saare ones adhoore cycle se aate hain.

**Pehle ek galat raasta.** Pages `1..N` hain, to `N` numbers ko cycles me kaatne ka mann karta hai: `full = N / period`, `rem = N % period`. Example 4 aazmao, `N = 1`: bit 0 deta hai `full = 0`, `rem = 1`, ones `max(0, 1 - 1) = 0`. Total 0 hai. **Lekin ye galat jawab hai!** Jawab 1 hai. 0 se shuru hone wale cycles me `N` numbers kaatna numbers `0..N - 1` ginta hai, to ye chupchaap page `N` gira deta hai. `N = 8` ke liye ye 12 print karta hai, `0..7` ki ginti, aur page 8 ka 1 dot chhod deta hai. **Seekh: theek tay karo ki kaunse numbers cycles me kaat rahe ho. Cycles 0 se shuru hote hain, to `N + 1` numbers `0..N` kaato, aur page 0 ki koi keemat nahi kyunki usme koi 1 bit nahi.**

**Ek doosra galat raasta.** Koi adhoore cycle ko `rem - half` likhta hai aur `max(0, ...)` bhool jaata hai. Jab `half` se kam numbers bachte hain, to wo saare zeros hain, aur `rem - half` negative hai. `N = 5` aur bit 0 ke liye: `N + 1 = 6`, `full = 3`, `rem = 0`, aur `rem - half = -1`. Total chhota nikalta hai. **Seekh: adhoora cycle apne zeros ke block ke andar ruk sakta hai, aur tab wo kuch nahi jodta, kabhi negative ginti nahi.**

**Ye sahi kyun hai?** Ek fixed bit `b` ke liye numbers `0..N` lambai `2^(b + 1)` ke cycles se guzarte hain jo 0 se shuru hote hain. Har poore cycle me theek `2^b` numbers me bit `b` set hai. Bache numbers ek aur cycle ki shuruaat banate hain, jiske pehle `2^b` numbers me bit `b` clear hai aur agle numbers me set. To bit `b` set wale numbers ki ginti theek `full · half + max(0, rem - half)` hai. Har bit par jodna har page ka har 1 bit theek ek baar ginta hai, jo kul popcount hai. Page 0 kisi column me kuch nahi jodta.

**Kaunse bits chahiye?** Bit `b` sirf kam se kam `2^b` wale numbers par 1 ho sakta hai. To hum tab tak loop chalate hain jab tak `2^b ≤ N`. `N = 10^15` ke liye ye bits 0 se 49 hain: 50 steps.

**Shift ka jaal.** Yahan `half = 2^b` `2^49` tak pahunchta hai. C++ aur Java me literal `1` 32-bit `int` hai, to `1 << b` ek `int` shift hai.

- C++ me `1 << 31` signed `int` ko overflow karta hai aur `1 << 32` ya zyada undefined behaviour hai. Hume `1LL << b` likhna hoga.
- Java me result defined hai par galat: `int` shift sirf `b % 32` use karta hai, to `1 << 40` hai `1 << 8 = 256`. Aur `1 << 31` negative number `-2147483648` hai. Hume `1L << b` likhna hoga.

Loop condition me bhi wahi jaal hai: `(1 << b) <= n` `b = 31` par galat ho jaata. Hamara code C++ me `(1LL << b) <= n` aur Java me `(1L << b) <= n` likhta hai. Baaki shifts, `(n + 1) >> (b + 1)` aur `half << 1`, surakshit hain kyunki `n + 1` aur `half` pehle se 64-bit variables hain: left operand ka type width tay karta hai.

> **Note:** Galat shift literal `2^31` se neeche ke `N` wala har test pass kar leta hai, kyunki 30 se upar ka koi bit kabhi chhua hi nahi jaata. Isiliye chhote random `N` wala stress test ise nahi pakadta. List me hamesha `2^31` aur `2^32` se aage ka `N` wala test jodo.

**Overflow check.** `full · half` zyada se zyada `N + 1` hai, lagbhag `10^15`, to aaraam se fit hota hai. Total zyada se zyada lagbhag `2.6 · 10^16` hai, `2^63 ≈ 9.2 · 10^18` se bahut neeche. 64-bit total kaafi hai; `int` total `N` ke `10^8` se thoda upar hote hi overflow ho jaata hai.

**C++.**

```cpp
long long total = 0;
for (int b = 0; (1LL << b) <= n; b++) {
    long long half = 1LL << b;
    long long full = (n + 1) >> (b + 1);
    long long rem = (n + 1) & ((half << 1) - 1);
    long long ones = full * half + max(0LL, rem - half);
    total += ones;
}
```

**Java.**

```java
long total = 0;
for (int b = 0; (1L << b) <= n; b++) {
    long half = 1L << b;
    long full = (n + 1) >> (b + 1);
    long rem = (n + 1) & ((half << 1) - 1);
    long ones = full * half + Math.max(0L, rem - half);
    total += ones;
}
```

`(n + 1) >> (b + 1)` `2^(b + 1)` se integer division hai, aur `(n + 1) & ((half << 1) - 1)` remainder hai. Ye power of two ke liye `/` aur `%` ke bit roop hain, aur dono chalte hain kyunki `n + 1` negative nahi. C++ me `max(0LL, ...)` ko `0LL` chahiye taaki dono arguments `long long` hon.

**Ek aur tareeka: top bit par baanto.** Ek doosra formula bhi jaanne laayak hai, aur hamara checker use use karta hai. Maan lo `2^k` sabse badi power of two hai jisme `2^k ≤ N`.

- Pages `0..2^k - 1` har `k`-bit pattern ek baar hain. `k` bits me se har ek unke aadhe par 1 hai: `k · 2^(k - 1)` ones.
- Pages `2^k..N` sab me bit `k` set hai: ye `N - 2^k + 1` ones hain. Bit `k` ke neeche wo phir se numbers `0..N - 2^k` hain.

To `f(N) = k · 2^(k - 1) + (N - 2^k + 1) + f(N - 2^k)`, `f(0) = 0` ke saath. `N = 10` par: `k = 3`, to `3 · 4 + 3 + f(2) = 12 + 3 + 2 = 17`, kyunki `f(2) = 1 + 1 = 2`. Ye `N` ke har set bit par 1 step leta hai. Dono formulas har test par milte hain, aur unka koi code saanjha nahi, jo unhe stress test ke liye achhi jodi banata hai.

**Complexity ke dabbe.** Brute force har query par `O(N)` hai. Sort ya binary search ke paas dene ko kuch nahi: dhoondhne ko kuch hai hi nahi. Hume aisi ginti chahiye jo `N` par nahi balki uske bits ki ginti par tike, `O(log N)`: har query par lagbhag 50 steps, to `5 · 10^4` queries ke liye lagbhag `2.5 · 10^6` steps.

## Code likho

Agar column wali tasveer saaf hai, to code chhota hai. Pehle sanity checks:

- Kya `full` aur `rem` `N + 1` se aate hain, `N` se nahi?
- Kya adhoora cycle `max(0, rem - half)` hai, kabhi negative nahi?
- Kya har shift jo bit 31 tak pahunch sakta hai 64-bit value par hai (`1LL`, `1L`), loop condition samet?
- Kya `n`, `half`, `full`, `rem` aur `total` sab 64-bit hain?
- Kya loop `2^b > N` hone par rukta hai, taaki wo zyada se zyada lagbhag 50 baar chale?
- Kya `q` jawab ikatthe karke ant me print hote hain?

**Ise brute force se jaancho.** Kuch hazaar tak ke `N` ke liye page-ba-page walk tez hai, aur wo `N` banaam `N + 1` ki chook aur gayab `max` turant pakad leta hai. Bade `N` ke liye top-bit formula ko checker banao. Aur dhyaan rakho ki tests me `2^31` aur `2^32` ke aas-paas ke `N` hon, jahan `int` shift toot-ta hai.

**Galat hone par int shift kaisa dikhta hai.** `N = 2^31 = 2147483648` lo. Sahi jawab `33285996545` hai. Java me `b = 31` par `long half = 1 << b` deta hai `half = -2147483648`. Phir `rem` aur `rem - half` ek negative `half` se nikalte hain, aur total galat nikalta hai, na crash na chetaavni. Bits 32 aur upar ke liye shift ghoom kar `1 << (b - 32)` ban jaata hai, to upar ke bits par loop bhi bakwaas ginta hai.

[[code-tabs]]

C++ aur Java code step-ba-step milte hain: har query ke liye bits par loop chalao jab tak `2^b ≤ N`, us bit ke ones poore cycles aur adhoore cycle se gino, aur jodte jao. Python apne unlimited integers ke saath wahi karta hai. C version C++ program hi hai, `scanf` aur `printf` ke saath. JavaScript me `N ≤ 10^15` `2^53` se neeche hai, to `N` aur har bit ki ginti seedhe `Number`s ki tarah exact hain; per-bit gintiyan `Math.floor((n + 1) / period)` se nikalti hain, jo exact hai kyunki `period` power of two hai. Par total `2^53` se aage ja sakta hai, to wo `BigInt` me rakha jaata hai.

## Jaancho aur seekho

Chalo code ko Sample 1 par chalate hain. Hum har `N` ka har bit dekhte hain: poore cycles, bache numbers, aur badhta total.

[[visual:ink-dots-dry-run]]

`N = 5` ke liye bits 3, 2 aur 2 ones dete hain, to total 7 hai. `N = 10` ke liye wo 5, 5, 4 aur 3 dete hain, to total 17 hai. Adhoora cycle `N = 5` ke bit 0 ke liye 0 jodta hai, kyunki koi number nahi bachta, aur `N = 10` ke bit 3 ke liye 3, kyunki 11 numbers bachte hain aur unme se sirf pehle 8 zeros hain.

**Time complexity:** har query par lagbhag 50 steps, `O(log N)`, to kul `O(q · log N)`. `q = 5 · 10^4` ke liye ye lagbhag `2.5 · 10^6` seedhe steps hain, brute force ke har query par `10^15` tak ke muqaable.

**Space complexity:** har query par `O(1)`, plus output.

Dilchasp observations:

- **Bit `b` ka cycle lambai `2^(b + 1)` ka hai.** Ye ek baat numbers ki ranges ke baare me kai ginti ke sawaalon ka jawab deti hai.
- **0 se ginna zyada saaf hai.** Page 0 jodne ki koi keemat nahi aur isse har cycle apni lambai ke multiple par shuru hota hai.
- **Total lagbhag `N · log2(N) / 2` hai.** Har page me lagbhag `log2(N)` bits hain aur unme se lagbhag aadhe 1 hain. Bade jawab ko jaanchne ka jhatpat tareeka: `N = 10^15` ke liye `10^15 · 49.8 / 2 ≈ 2.49 · 10^16`, asli `2.478 · 10^16` ke kareeb.
- **`2^k - 1` aasaan case hai.** `f(2^k - 1) = k · 2^(k - 1)`, kyunki har `k`-bit pattern ek baar aata hai.
- **2 alag formulas** (har bit ke cycles, aur top-bit split) muft ka stress test banate hain.
- **Chhoti cheez par loop chalao.** Jab items bahut zyada hon, to unka varnan karne wali kisi chhoti cheez par loop chalao: yahan `10^15` pages ki jagah 50 bit positions.

Humne kaise test kiya:

- Page-ba-page walk ne har chhota `N` jaancha, aur top-bit formula ne har test.
- `N = 1, 2, 3` sabse chhote cases jaanchte hain, jahan `N` banaam `N + 1` ki chook 0 deti hai.
- `N = 2^k` aur `N = 2^k - 1` cycles ke kinaare jaanchte hain.
- 6, 12 aur 100 jaise `N` me adhoore cycles `half` se chhote hain, jo gayab `max` pakadta hai.
- `2^31` aur `2^32` ke aas-paas ke `N` Java ka `int` shift pakadte hain, aur page walk ko bhi time se bahar kar dete hain.
- `10^15` tak ke `N`, jisme theek `10^15` par `5 · 10^4` queries bhi hain, 64-bit totals aur sabse bada output jaanchte hain.

Aam galtiyan:

- Pages par chalna, jo har query par `O(N)` hai.
- `N + 1` ki jagah `N` numbers ko cycles me kaatna, jo page `N` gira deta hai.
- `max(0, ...)` ke bina `rem - half` jodna.
- `int` literal ke saath `1 << b` likhna, shift me ya loop condition me.
- Total ko `int` me, ya JavaScript `Number` me rakhna.
- `2^b ≤ N` tak chalne ki jagah loop bit 31 par rokna.

Is chapter ke related problems: `highest-bit-of-ids` (doosre formula me use hone wala top bit `k`), `flip-count-between-codes` (1 number ka popcount, yahan ek range par joda hua) aur `range-and-of-days` (ek bahut badi range ke har number ke baare me ek aur sawaal, jiska jawab uske siron ke binary roop se milta hai).

Interview follow-ups:

- **Pages `L..R` ka total kya hai?** `f(R) - f(L - 1)`, usi function se.
- **`1..N` me kitne pages me bit `b` set hai?** Ye jod ka ek term hai: akela `ones(b)`.
- **Leading zeros ke bina 0 bits ki kul ginti kya hai?** Har page ke liye uski lambai minus uska popcount; lambaiyon ko barabar lambai ke blocks me jodo (`2^(k - 1)` numbers ki lambai `k` hai), phir jawab ghatao.
- **`1..N` me kitne numbers me theek `k` set bits hain?** Ek alag, combinatorial sawaal: `N` ke bits par upar se chalo aur har 1 bit par binomial coefficients `C(remaining bits, k - used)` jodo.
- **Agar `N` `10^18` tak hota to?** Lagbhag 60 bits par wahi loop; total, lagbhag `3 · 10^19`, unsigned 64-bit ki lagbhag `1.8 · 10^19` ki limit se bhi aage jaata hai, to 128-bit integers use karo (C++ me `__int128`, Java me `BigInteger`).

**Revision card:** `0..N` par gino (`N + 1` numbers); bit `b` ke liye: `full = (N + 1) >> (b + 1)`, `rem = (N + 1) % 2^(b + 1)`, ones `= full · 2^b + max(0, rem - 2^b)`; jab tak `2^b ≤ N` loop; `1LL << b` / `1L << b`; 64-bit total.

**Jab ginti numbers ki ek bahut badi range par chale, to numbers dekhna chhodo aur bit columns dekho: har column ek cycle hai, aur cycle 1 division se gina ja sakta hai.**
