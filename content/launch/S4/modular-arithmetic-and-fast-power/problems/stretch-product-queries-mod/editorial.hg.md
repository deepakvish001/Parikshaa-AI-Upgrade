## Samasya

**`n` station codes `a[1..n]` diye hain, har ek 1 se 1000000006 tak, aur `q` tickets ke jawab do: ticket `(l, r)` ke liye `a[l] · a[l + 1] · ... · a[r]` modulo `M = 1000000007` print karo.**

```
Input:
4 3
2 3 5 7
1 4
2 3
3 3

Output:
210
15
5
```

Stations 1 se 4 dete hain `2 · 3 · 5 · 7 = 210`. Stations 2 se 3 dete hain `3 · 5 = 15`. Akele station 3 ka ticket uska apna code deta hai, 5.

## Samasya samjho

Turant code par mat koodo. Ye problem prefix sums chapter ki range sum problems jaisi dikhti hai, bas `+` ki jagah `·`. Us idea ka zyaadatar hissa yahan bhi chalta hai. Ek step nahi chalta, aur wahi step poori seekh hai. To pehle hisson ke naam rakhte hain.

- **Codes:** `a[1..n]`, 1 se `M - 1` tak ke poore numbers. Inme se koi bhi modulo `M` 0 nahi hai, aur statement ye jaan-boojh kar kehta hai.
- **Ticket:** stations ki ek range `l..r`, jahan `l ≤ r`.
- **Check code:** range ke codes ka product, modulo `M` remainder ki tarah.
- **Bahut se tickets:** `10^5` tak, `10^5` tak stations par.

Sums ke liye humne running totals `pre[i] = a[1] + ... + a[i]` banaye the aur har range ka jawab `pre[r] - pre[l - 1]` se diya tha. Products ke liye running value `pre[i] = a[1] · a[2] · ... · a[i]` hai, `pre[0] = 1` (khaali product) ke saath, aur range `pre[r] / pre[l - 1]` hai: pehle `l - 1` codes cancel ho jaate hain. Ye rahe Sample 1 ke running products:

| i | 0 | 1 | 2 | 3 | 4 |
|---|---|---|---|---|---|
| a[i] | - | 2 | 3 | 5 | 7 |
| pre[i] | 1 | 2 | 6 | 30 | 210 |

Ticket `(2, 3)` hai `pre[3] / pre[1] = 30 / 2 = 15`. Ticket `(3, 3)` hai `pre[3] / pre[2] = 30 / 6 = 5`. Ab tak aasan. **Pench: asli codes ke saath `pre[i]` me das laakh tak digits ho sakte hain, to hum sirf uska modulo `M` remainder rakh sakte hain. Aur remainders ko divide nahi kar sakte.** Sawaal ye hai ki jab sirf remainders pata hon to `pre[r]` ko `pre[l - 1]` se "divide" kaise karein.

> **Note:** Interview me jab range wala sawaal `+` ki jagah `·` use kare, to ek saath 2 baatein poochho: "kya koi value 0 ho sakti hai?" aur "kya jawab kisi prime ke modulo me hai?". Koi zero na ho aur modulus prime ho, to division ki jagah inverse aa sakta hai. Zero hon, ya modulus prime na ho, to alag plan chahiye.

Hal ka dhaancha, hal jaane se pehle:

```
read n, q, a[1..n] -> prefix products mod M -> something that undoes a prefix -> each (l, r) in O(1) -> print q lines
```

### Input ke sawaal

- Kitne stations? **1 se 10^5 tak.**
- Kitne tickets? **1 se 10^5 tak.**
- Code kitna bada? **1 se 1000000006 tak.** Ye 32-bit `int` me aata hai (jo 2147483647 tak rakhta hai), par 2 codes ka product nahi.
- Kya code 0 ya `M` ka multiple ho sakta hai? **Nahi.** Isi se inverses mumkin hain.
- Kya hamesha `l ≤ r`? **Haan,** aur dono 1 aur `n` ke beech hain.

### Output ke sawaal

- Kitni lines? **Har ticket ki 1, `q` lines.**
- Range kya hai? **0 se 1000000006 tak.** Asal me kabhi 0 nahi: `M` prime hai, aur jo numbers kisi prime ke multiple nahi, unka product kabhi us prime ka multiple nahi hota.
- Kya koi multiplication overflow ho sakta hai? Hum jo bhi value rakhte hain wo `M` se chhota remainder hai. Aise 2 ka product `(10^9 + 7)^2` se chhota hai, lagbhag `1.000000014 · 10^18`. Signed 64-bit integer lagbhag `9.22 · 10^18` tak rakhta hai, to **2 remainders ka har product `long long` ya `long` me aata hai, aur koi bhi `int` me nahi.** Har multiplication ke turant baad hum remainder lete hain, to agle multiplication se pehle koi value `M` se aage nahi badhti.

**Har step ke baad remainder kyun le sakte hain?** `x = M · s + x'` aur `y = M · t + y'` likho, jahan `x'` aur `y'` remainders hain. Tab `x · y = M · (M · s · t + s · y' + t · x') + x' · y'`, to `x · y` aur `x' · y'` me `M` ke multiple ka fark hai aur unka remainder same hai. Isliye bahut se codes ke product ko har multiplication ke baad reduce kar sakte hain, aur aakhri remainder wahi hai jo pehle bada asli product banane par aata. Subtraction bhi aise hi chalta hai. Division wo 1 operation hai jiska aisa koi niyam nahi, aur agla hissa dikhata hai kyun.

Ab task pata hai. Chalo hal dhoondhte hain.

## Hal tak pahuncho

Kuch inputs haath se karte hain.

**Example 1:** Sample 1, `a = 2 3 5 7`, tickets `(1, 4)`, `(2, 3)`, `(3, 3)` → `210`, `15`, `5`.

**Kyun ye example?** Har product `M` se chhota hai, to remainders hi asli products hain aur har jawab pencil se jaanch sakte hain. Isme ek ticket station 1 se shuru hota hai (jo `pre[0]` use karta hai), ek beech me hai aur ek 1 station ka hai.

**Example 2:** Sample 2, `a = 1000000006 1000000006 3`, tickets `(1, 2)`, `(1, 3)`, `(2, 3)` → `1`, `3`, `1000000004`.

**Kyun ye example?** `1000000006` modulo `M` `-1` hai. In codes ke products `1` aur `M - 1` ke beech palat-te hain, aur `(-1) · 3 = -3` ko remainder `1000000004` banna chahiye, negative number nahi.

**Example 3:** Sample 3, `a = 100000 100000 100000 7 9`, tickets `(1, 3)`, `(2, 4)`, `(4, 5)` → `993000007`, `999999517`, `63`.

**Kyun ye example?** Codes chhote hain, par `100000 · 100000 = 10^10` pehle hi 32 bits se aage hai, aur `10^15` `M` se bahut aage. Yahin `int` overflow hota hai aur yahin remainders asli products nahi rehte.

**Example 4:** `a = 500000004 2 7`, ticket `(2, 3)` → `14`.

**Kyun ye example?** `500000004` 2 ka inverse hai: `2 · 500000004 = 1000000008 = M + 1`. To `pre[2] = 1`, jabki asli product `1000000008` hai. "Chhota" remainder asli number ke size ke baare me kuch nahi batata, aur ticket `(2, 3)` dikhayega ki remainders ko divide karna kaise tootta hai.

Chalo station 1 se shuru karke Example 3 haath se karte hain, sirf remainders rakhkar:

- `pre[0] = 1`.
- `pre[1] = 1 · 100000 = 100000`.
- `pre[2] = 100000 · 100000 = 10^10`, aur `10^10 - 9 · 1000000007 = 999999937`.
- `pre[3] = 999999937 · 100000 mod M = 993000007`. (Jaancho: asli value `10^15 = 10^6 · M - 7000000` hai, to remainder `M - 7000000 = 993000007` hai.)
- `pre[4] = 993000007 · 7 mod M = 951000007`.
- `pre[5] = 951000007 · 9 mod M = 559000007`.

Aur Example 2, jahan codes `-1` hain: `pre[1] = 1000000006`, phir `pre[2] = 1000000006 · 1000000006 mod M = 1`, kyunki `(-1) · (-1) = 1`, aur `pre[3] = 1 · 3 = 3`. Ticket `(1, 2)` hai `pre[2] = 1` aur ticket `(1, 3)` hai `pre[3] = 3`, dono station 1 se, to kuch divide nahi karna. Ticket `(2, 3)` hai `-1 · 3 = -3`, aur `-3` ka remainder `1000000007 - 3 = 1000000004` hai. Yahin `pre[3] = 3` aur `pre[1] = 1000000006` mushkil dikha dete hain: 3 ko 1000000006 se koi integer division 1000000004 nahi deta.

Ticket `(2, 4)` hai `100000 · 100000 · 7 = 70000000000`, jiska remainder `999999517` hai. Ise `pre[4] = 951000007` aur `pre[1] = 100000` se kaise nikaalein?

Observations:

- **Products ke liye prefix products waise hi chalte hain jaise sums ke liye prefix sums.** `pre[r]` hai `pre[l - 1]` guna jawab: `pre[r] ≡ pre[l - 1] · answer (mod M)`.
- **To remainders ki duniya me jawab "`pre[r]` divided by `pre[l - 1]`" hai.** Hume aisa number chahiye jo `pre[l - 1]` se multiply karne ko undo kare.
- **Koi code modulo `M` 0 nahi, aur `M` prime hai**, to koi `pre[i]` bhi modulo `M` 0 nahi.

**Pehle ek galat raasta.** Sum wale formula ka seedha anuvaad: remainders par integer division ke saath `pre[r] / pre[l - 1]`. Example 3, ticket `(2, 4)` par: `951000007 / 100000 = 9510`. **Par ye galat jawab deta hai!** Jawab `999999517` hai. Example 4, ticket `(2, 3)` par: `pre[3] = 7` aur `pre[1] = 500000004`, to `7 / 500000004 = 0`, jabki jawab `2 · 7 = 14` hai. Integer division asli numbers par chalta hai. `pre[4]` asli product minus `M` ka koi multiple hai, aur `M` ka wo multiple `pre[1]` se poora divide nahi hota. **Seekh: remainders `+`, `-` aur `·` me bache rehte hain, `/` me kabhi nahi.**

Jo bachta hai wo hai **inverse** se multiplication. Prime `M` ke modulo me `x` ka inverse 1 se `M - 1` tak ka wo number `x^(-1)` hai jiske liye `x · x^(-1) mod M = 1`. Ye har us `x` ke liye hota hai jo `M` ka multiple nahi. Aur Fermat ka chhota theorem ise 1 line me deta hai: `x^(M - 1) mod M = 1`, to **`x^(-1) = x^(M - 2) mod M`**, lagbhag 30 steps ka 1 fast power. Tab

```
answer(l, r) = pre[r] · inverse(pre[l - 1]) mod M
```

Example 3, ticket `(2, 4)` par: `100000` ka inverse guna `951000007` hai `999999517`, sahi jawab. Example 4, ticket `(2, 3)` par: `500000004` ka inverse 2 hai (dono ek doosre ke inverse hain), aur `7 · 2 = 14`.

**Doosra galat raasta.** Inverses haath me aate hi koi `pre[r] · inverse(pre[l])` likhta hai. Example 1, ticket `(3, 3)` par: `pre[3] · inverse(pre[3]) = 1`. **Par ye galat jawab deta hai!** Jawab 5 hai. `pre[l]` se divide karna `a[l]` ko bhi hata deta hai, jo ticket ka pehla station hai. Ticket se pehle ke stations `1..l - 1` hain, to hum `pre[l - 1]` se divide karte hain. **Seekh: prefix sums jaisa hi `l - 1`. 1 station wala ticket iska sabse jaldi test hai.**

**Recap.** Ab tak 3 insights hain. (1) Running products har range ko "`pre[r]` me se `pre[l - 1]` nikaala hua" dete hain. (2) Nikaalna remainders ka division nahi ho sakta; ye `pre[l - 1]` ke inverse se multiplication hai. (3) Inverse isliye hai kyunki `M` prime hai aur koi code `M` ka multiple nahi, aur Fermat use power ki tarah deta hai. Bacha sirf speed ka sawaal.

### Brute force

Seedha tareeka har ticket ke codes multiply karta hai:

```
for each ticket (l, r):
    prod = 1
    for i = l .. r:
        prod = prod * a[i] mod M
    print prod
```

Ye saaf taur par sahi hai: ye definition hi hai, har multiplication ke baad remainder ke saath. Har product ke dono factors `M` se chhote hain, to wo 64 bits me aata hai.

Kitna dheema hai? Ek ticket saare `10^5` stations le sakta hai, aur `10^5` tickets ho sakte hain: `10^10` multiplications tak. Hamare sabse bade tests me `5 · 10^4` tickets hain jo har ek `10^5` stations ka lagbhag 90% lete hain, lagbhag `4.5 · 10^9` multiplications, aur C++ version 1 second ki limit ke saamne 20 seconds se zyada chalta hai. Chhote tests ke liye ye achha checker hai.

Barbaadi kahan hai? Har ticket lagbhag wahi codes phir se multiply karta hai. Prefix products wo kaam ek baar karte hain.

### Better

`pre[0..n]` ek baar banao. Har ticket ke liye fast power se `inverse(pre[l - 1]) = pre[l - 1]^(M - 2)` nikaalo aur multiply karo. Exponent `M - 2 = 1000000005` me 30 binary digits hain, to har fast power lagbhag 30 squarings aur zyada se zyada 30 aur multiplications hai. Banane me O(n) aur har ticket par O(log M): `10^5` tickets ke liye lagbhag `10^5 · 30 = 3 · 10^6` fast power steps. Ye yahan pehle se kaafi tez hai, aur ek bilkul achha solution hai. Par ek badhiya trick har ticket ko O(1) bana deti hai, aur wo jaanne layak hai, kyunki yahi trick `ncr-mod-prime-queries` me inverse factorials banati hai.

### Optimal

Maan lo `ipre[i]` `pre[i]` ka inverse hai. Har ek apne fast power se nikaal sakte the, kul `n + 1` fast powers. Par ye aapas me jude hain:

```
pre[i - 1] = pre[i] / a[i]   so   ipre[i - 1] = ipre[i] · a[i]
```

Shabdon me: pehle `i - 1` codes ko undo karne ke liye pehle `i` codes ko undo karo aur phir `a[i]` ko wapas multiply karo. To hume **sirf 1 fast power** chahiye, `ipre[n] = pre[n]^(M - 2)` ke liye, aur phir `i = n` se `i = 1` tak har baar 1 multiplication ke saath peeche chalo. Aakhir me `ipre[0]` 1 hona chahiye, jo ek achha self-check hai.

Tab har ticket `pre[r] · ipre[l - 1] mod M` hai, 1 multiplication.

Chalo Example 1 chalate hain. `pre = 1, 2, 6, 30, 210`. `ipre[4] = 210^(M - 2) mod M = 604761909`. Peeche chalte hue:

- `ipre[3] = ipre[4] · a[4] = 604761909 · 7 mod M = 233333335`, 30 ka inverse.
- `ipre[2] = 233333335 · 5 mod M = 166666668`, 6 ka inverse.
- `ipre[1] = 166666668 · 3 mod M = 500000004`, 2 ka inverse.
- `ipre[0] = 500000004 · 2 mod M = 1`. Self-check sahi hai.

Tickets: `(1, 4)` hai `pre[4] · ipre[0] = 210 · 1 = 210`. `(2, 3)` hai `pre[3] · ipre[1] = 30 · 500000004 mod M = 15`. `(3, 3)` hai `pre[3] · ipre[2] = 30 · 166666668 mod M = 5`. Saare 3 haath wale hisaab se mel khaate hain, aur koi bhi kuch divide nahi karta.

Ek value jaancho: `30 · 233333335 = 7000000050 = 7 · 1000000007 + 1`. To `233333335` sach me 30 ka inverse hai.

**Peeche kyun chalna, aage kyun nahi?** Aage chalna hoga `ipre[i] = ipre[i - 1] · inverse(a[i])`, jise har code ka inverse chahiye: phir se `n` fast powers. Peeche chalne me kisi code ka inverse nahi chahiye, sirf khud codes se multiplication, kyunki `i` se `i - 1` jaana prefix se ek code hataata hai, aur inverse me se `a[i]` hataane ka matlab use wapas multiply karna hai. Upar wala akela fast power, `pre[n]^(M - 2)`, saare `n + 1` inverses ki keemat chuka deta hai.

> **Note:** Is sab ke liye har `pre[i]` modulo `M` nonzero hona chahiye. `M` ka multiple wala ek code `pre[n] = 0` bana deta hai, jiska koi inverse nahi, aur tab `ipre` har jagah 0 hai. Ye problem 1 se `M - 1` tak ke codes ka vaada karti hai. Agar zero allowed hote, to tum har range me zeros ko prefix count se ginte aur sirf nonzero codes ke products rakhte.

**C++.**

```cpp
vector<long long> pre(n + 1, 1), ipre(n + 1, 1);
for (int i = 1; i <= n; i++) {
    pre[i] = pre[i - 1] * a[i] % MOD;
}
ipre[n] = power_mod(pre[n], MOD - 2);
for (int i = n; i >= 1; i--) {
    ipre[i - 1] = ipre[i] * a[i] % MOD;
}
// for each ticket (l, r):
long long ans = pre[r] * ipre[l - 1] % MOD;
```

`a`, `pre` aur `ipre` sab `long long` hain. Har multiplication ke dono factors `M` se chhote hain: `pre[i - 1]` aur `a[i]`, `ipre[i]` aur `a[i]`, `pre[r]` aur `ipre[l - 1]`. To har product lagbhag `1.000000014 · 10^18` se chhota hai aur fit hota hai. Agar `a` `vector<int>` hota, to bhi `pre[i - 1] * a[i]` `long long` me compute hota, kyunki 1 factor `long long` hai; par sab kuch `long long` rakhne se is par sochna hi nahi padta. `power_mod` wahi purana iterative fast power hai, aisa naam diya ki `pow` se na takraaye.

**Java.**

```java
long[] pre = new long[n + 1], ipre = new long[n + 1];
pre[0] = 1;
for (int i = 1; i <= n; i++) {
    pre[i] = pre[i - 1] * a[i] % MOD;
}
ipre[n] = powerMod(pre[n], MOD - 2);
for (int i = n; i >= 1; i--) {
    ipre[i - 1] = ipre[i] * a[i] % MOD;
}
// for each ticket (l, r):
long ans = pre[r] * ipre[l - 1] % MOD;
```

`new long[n + 1]` zeros se shuru hota hai, to `pre[0] = 1` haath se set karna padta hai (C++ me vectors 1 se shuru hote hain). Java ka `long` 64-bit hai aur wahi seema lagti hai. `int` arrays ke saath `pre[i - 1] * a[i]` `int` product hota: `2147483647` paar karte hi wo chupchaap wrap hota, `% MOD` se bahut pehle. Sample 3 par `int` me `100000 * 100000` `1410065408` hai, `10000000000` nahi, aur uske baad ki har value kachra hai. Na kuch crash hota hai, na koi chetaavni.

**Ye sahi kyun hai?** Asli numbers ke liye `pre[r] = pre[l - 1] · (a[l] · ... · a[r])` sach hai, to modulo `M` bhi sach hai. Dono taraf `ipre[l - 1]` se multiply karo, jiske liye `pre[l - 1] · ipre[l - 1] ≡ 1`: left side `pre[r] · ipre[l - 1]` ban jaati hai aur right side jawab. Aur `ipre[i - 1] = ipre[i] · a[i]` sahi hai kyunki `pre[i - 1] · ipre[i] · a[i] = pre[i] · ipre[i] ≡ 1`. Sahi `ipre[n]` se peeche chalne par har `ipre[i]` sahi hai.

**Complexity ke dabbe.** Brute force O(n · q) hai. Behtar kya ho sakta hai? Har ticket par 1 fast power ke saath O(n + q · log M), jo pehle se theek hai. Tickets ke liye O(n + q) aur 1 fast power sabse achha mumkin hai, kyunki kam se kam `n + 2q` numbers padhne hi hain. Sorting ya binary search yahan madad nahi karte: stations order me rehne chahiye, aur products monotone nahi.

## Code likho

Agar 2 arrays aur peeche chalna saaf hai, to code chhota hai. Pehle sanity checks:

- Kya `pre` aur `ipre` size `n + 1` ke hain, `pre[0] = 1` ke saath?
- Kya har value 64-bit integer hai, aur har multiplication ke turant baad remainder liya gaya?
- Kya `ipre[n]` akela fast power hai, aur peeche chalna `i = n` se 1 tak `ipre[i - 1] = ipre[i] · a[i]` hai?
- Kya aakhir me `ipre[0]` 1 ke barabar hai? (Testing ke dauraan ek jaldi assert.)
- Kya jawab `pre[r] · ipre[l - 1]` hai, `l - 1` ke saath, `l` nahi?
- Kya `MOD` integer `1000000007` hai, `1e9 + 7` nahi?
- Kya `q` jawab 1 output string me jama hote hain?

**Input size ke baare me.** Sabse bade tests me `10^5` codes aur `5 · 10^4` tickets hain, lagbhag 800 KB input. C++ `ios::sync_with_stdio(false)` aur `cin.tie(nullptr)` use karta hai, Java chhoti `In` class (`StringTokenizer` ke saath `BufferedReader`), aur dono poora output print karne se pehle 1 string me banate hain.

**Brute force se jaancho.** Ek chhota script jo 10 tak ke `n` aur `q` ke saath random codes aur tickets banata hai, dono solutions chalata hai aur compare karta hai, `ipre[l]` wali chook turant pakad leta hai (`a[l] ≠ 1` wala koi bhi ticket use dikha deta hai). Remainders ka division wo tab pakadta hai jab koi prefix `M` paar kare, jiske liye lagbhag 30000 se bade codes ya lambe tickets chahiye. Aur `int` products sirf lagbhag 46341 se bade codes ke saath pakde jaate hain, to random codes bade rakho.

[[code-tabs]]

C++, Java aur C versions ek hi program hain: codes padho, 1 loop me `pre` banao, 1 fast power se `ipre[n]` nikaalo, peeche chalo, aur har ticket ka jawab 1 multiplication se do. Python version 1 inverse ke liye built-in `pow(pre[n], MOD - 2, MOD)` use karta hai. JavaScript numbers sirf `2^53` tak exact hain, lagbhag `9 · 10^15`, aur 2 remainders ka product `10^18` tak jaata hai. `2 · 10^5` multiplications ke liye `BigInt` ki jagah JavaScript version ek chhota `mulMod` use karta hai jo 1 factor ko uske upar aur neeche ke 16 bits me todta hai, taaki har partial product `2^47` se neeche rahe.

## Jaancho aur seekho

Chalo code ko Sample 1 par chalate hain. Hum dekhte hain ki prefix products badhte hain, 1 fast power se inverses wapas aate hain, aur har ticket 1 multiplication se jawab paata hai.

[[visual:ticket-codes-dry-run]]

`pre` 2, 6, 30, 210 banta hai, peeche chalna 30, 6, 2 aur 1 ke inverses deta hai, aur tickets 210, 15 aur 5 dete hain.

**Time complexity:** `pre` ke liye O(n), 1 fast power ke liye O(log M), peeche chalne ke liye O(n), aur har ticket par O(1), to kul O(n + q + log M): `n = q = 10^5` ke liye lagbhag `3 · 10^5` multiplications, jabki brute force ko `10^10` tak.

**Space complexity:** `a`, `pre` aur `ipre` ke liye O(n).

**Better aur optimal, asal me.** `10^5` tickets ke saath har ticket par 1 fast power lagbhag `3 · 10^6` multiplications hai, C++ me kuch milliseconds. To in limits par pass hone ke liye peeche chalna zaroori nahi; ye ek saaf design hai ek muft self-check (`ipre[0] = 1`) ke saath, aur ye tab maayne rakhta hai jab inverses bahut baar use hon, jaise inverse factorials ki table jo `C(n, r)` ke `10^6` sawaalon ka jawab deti hai.

Dilchasp observations:

- **`+` ki jagah `·` aur `-` ki jagah inverse rakhne se prefix sums prefix products ban jaate hain.** `pre[0]` 0 ki jagah 1 ban jaata hai.
- **Remainders ko divide nahi kar sakte, par inverse se multiply kar sakte hain.** Iske liye prime modulus aur aisi value chahiye jo uska multiple na ho.
- **Saare `n + 1` inverses ke liye 1 fast power kaafi hai.** `ipre[i - 1] = ipre[i] · a[i]` se peeche chalo.
- **Chhota remainder asli size ke baare me kuch nahi batata.** Example 4 me `pre[2] = 1` asal me `1000000008` hai.
- **Yahan koi jawab kabhi 0 nahi.** Output me 0 ka matlab bug hai.

**Brute force ke bina ek property check.** Kisi bhi `l ≤ m < r` ke liye ticket `(l, m)` guna ticket `(m + 1, r)` modulo `M` ticket `(l, r)` ke barabar hona chahiye, kyunki 2 ranges milkar `l..r` ko theek ek baar dhakti hain. Aur ticket `(1, n)` `pre[n]` ke barabar hona chahiye. Ek test script inhe bade random input par jaanch sakta hai, jahan brute force bahut dheema hai, aur wo `l - 1` ya `r` par off-by-one turant pakadta hai.

Humne kaise test kiya:

- Brute force, har range multiply karke, har chhote test ko jaanchta hai.
- 1 station wale tickets aur station 1 se shuru hone wale tickets `ipre[l]` ko pakadte hain aur `ipre[0]` jaanchte hain.
- `50000` aur `100000` ke codes `int` products pakadte hain.
- `500000004` jaise codes, aur `M` paar karne wale products, remainders ka division pakadte hain.
- `1000000006` (`-1`) ke codes jaanchte hain ki jawab `0..M - 1` me rahein.
- `10^5` stations aur unka lagbhag 90% lene wale `5 · 10^4` tickets har ticket par multiply karna pakadte hain.

Aam galtiyan:

- Remainders par `pre[r] / pre[l - 1]`.
- `pre` ya codes ko 32-bit `int` me rakhna.
- `ipre[l - 1]` ki jagah `ipre[l]`.
- `pre[0]` ko 0 se shuru karna (Java ka default), jisse har product 0 ho jaata hai.
- Har `ipre[i]` ke liye naya fast power nikaalna aur use O(n) kehna: ye O(n · log M) hai, theek hai, par wo trick nahi.

Is chapter ki related problems: `fair-share-fraction-mod` (range average jo `P · Q^(-1)` ki tarah print hota hai, length ke inverse ke saath prefix sums), `ncr-mod-prime-queries` (wahi peeche chalna 1 Fermat inverse se inverse factorials banata hai) aur `divisor-sum-from-factorization` (`p - 1` ke inverses, us case ke saath jahan inverse nahi hota).

Interview follow-ups:

- **Agar code 0 ho sakta ho?** Zeros ka prefix count rakho. Jis ticket ke andar zero hai uska jawab 0; baaki ke liye nonzero codes ke prefix products use karo (`pre` me 0 ko 1 maano).
- **Agar modulus prime na ho, jaise `10^9`?** Inverses shayad na hon. Products ki sparse table ya segment tree use karo, jise sirf `·` chahiye: har ticket par O(log n) ya O(1).
- **Agar tickets ke beech code badal sake?** Prefix arrays purane ho jaate hain. Products ka segment tree O(log n) me jawab aur update deta hai.
- **Agar ticket `l..r` ke alawa baaki saare codes ka product maange?** Wo `pre[l - 1] · (pre[n] · ipre[r])` hai, phir bhi O(1).
- **Agar modulus koi aur prime ho, jaise `998244353`?** Sab kuch waise hi chalta hai; sirf inverse ka exponent us prime minus 2 ban jaata hai. 64-bit seema phir bhi lagti hai, kyunki dono factors modulus se chhote rehte hain.
- **Agar tickets online aayein, har ek pichhle jawab par nirbhar?** Kuch nahi badalta: dono arrays pehle ticket se pehle bante hain, aur har jawab phir bhi O(1) hai.
- **Agar 1 se `n` tak saare numbers ke inverses chahiye?** Ek O(n) recurrence hai, `inv[i] = -(M / i) · inv[M mod i] mod M`, aur inverse factorials yahan jaisa hi peeche chalna use karte hain.

**Revision card:** `pre[0] = 1`, `pre[i] = pre[i - 1] · a[i] mod M`; `ipre[n] = pre[n]^(M - 2)`, `ipre[i - 1] = ipre[i] · a[i]`; jawab `pre[r] · ipre[l - 1] mod M`; O(n + q + log M); har product ke liye 64-bit.

**Remainder ko kisi prefix se divide karna ho to uske inverse se multiply karo, aur saare prefix inverses 1 fast power se peeche chalkar nikaalo.**
