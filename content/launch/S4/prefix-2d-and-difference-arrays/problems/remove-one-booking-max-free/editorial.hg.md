## Samasya

**Ek hall ke `D` din aur `n` bookings hain; booking `k` din `l` se `r` tak dhakti hai. Koi din booked hai agar kam se kam 1 booking use dhakti hai. Theek 1 booking cancel karo taaki sabse zyada din booked rahein, aur wo ginti print karo.**

```
Input:
8 3
1 3
2 5
7 8

Output:
6
```

Din 1 se 5 aur 7 se 8 booked hain, kul 7 din; din 6 kabhi nahi. Booking `1 3` cancel karne se sirf din 1 jaata hai, kyunki din 2 aur 3 ab bhi booking `2 5` ke paas hain. To `7 - 1 = 6` din booked rehte hain. `2 5` cancel karne se din 4 aur 5 jaate, aur `7 8` cancel karne se din 7 aur 8.

## Samasya samjho

Turant code par mat koodo. Sawaal aisa lagta hai jaise "sabse chhoti booking kaunsi hai?", par aisa nahi hai. Chalo statement ko tod kar dekhte hain.

- **Din:** `1` se `D`. Inke bahar kuch nahi hai.
- **Bookings:** `n` ranges `[l, r]`. Ye overlap kar sakti hain, chhoo sakti hain, dohra sakti hain, ya door baith sakti hain.
- **Booked din:** jise **kam se kam 1** booking dhakti hai. Ek hi din par 2 bookings bhi 1 hi booked din banaati hain.
- **Chaal:** **theek 1** booking cancel karo. 0 nahi, 2 nahi.
- **Lakshya:** cancel ke baad booked dinon ki ginti jitni ho sake utni badi. **Wo ginti print karo, booking nahi.**

Ye raha Sample 1 ek table me. Row `c` **coverage** hai: kitni bookings us din ko rakhti hain.

| din | 1 | 2 | 3 | 4 | 5 | 6 | 7 | 8 |
|---|---|---|---|---|---|---|---|---|
| booking 1 se 3 | x | x | x | | | | | |
| booking 2 se 5 | | x | x | x | x | | | |
| booking 7 se 8 | | | | | | | x | x |
| c (coverage) | 1 | 2 | 2 | 1 | 1 | 0 | 1 | 1 |

Ab dekho cancel 1 din ke saath kya karta hai. Agar `c = 2` ya zyada hai, to din ke paas kam se kam 1 aur booking rehti hai, to wo booked rehta hai. Agar `c = 0` hai, to din kabhi booked tha hi nahi, aur ab bhi nahi hai. **Sirf `c = 1` wala din ja sakta hai, aur tabhi jab cancel hui booking wahi 1 ho jo use rakhti hai.**

> **Note:** Interview me, "hatane ke liye sabse acchi booking" dhoondhne se pehle poochho ki 1 booking hatane se kya badalta hai. Yahan sirf wo din badalte hain jo wo booking akeli rakhti hai. "Sabse accha chunaav" ko "har chunaav ki keemat" me badalna aksar poora problem hota hai.

Hal ka dhaancha, hal jaanne se pehle:

```
read D, n and the n bookings -> count coverage for every day -> find the cost of each booking -> print booked - smallest cost
```

### Input ke baare me sawaal

- Kitne din? **1 se 10^6 tak.**
- Kitni bookings? **1 se 5 · 10^4 tak.**
- Kya 2 bookings ki range same ho sakti hai? **Haan.** Tab dono me se koi bhi koi din akeli nahi rakhti.
- Kya booking 1 din ki ho sakti hai? **Haan,** `l = r` allowed hai.
- Kya booking din `D` par khatam ho sakti hai? **Haan,** `r = D`. Difference array ke liye ye yaad rakho.
- Kya kuch dinon par koi booking na ho? **Haan.** Wo din kabhi booked nahi hote, cancel se pehle bhi nahi, baad me bhi nahi.

### Output ke baare me sawaal

- Kya print hota hai? **1 number,** cancel ke baad sabse zyada booked din.
- Kya ye 0 ho sakta hai? **Haan,** jab `n = 1`: akeli booking ko jaana hi hai, aur hall har din khaali hai.
- Ye kitna bada ho sakta hai? **Zyada se zyada `D = 10^6`.** Ye `int` me aaraam se fit hota hai. Coverage zyada se zyada `n = 5 · 10^4` hai, wo bhi fit hota hai.

Ab kaam pata hai. Chalo hal dhoondte hain.

## Hal tak pahuncho

Pehle kuch inputs haath se hal karte hain.

**Example 1:** Sample 1, 8 dinon par bookings `1 3`, `2 5`, `7 8` → `6`.

**Kyun ye example?** Sabse chhoti booking, `7 8`, cancel karne ke liye sabse acchi **nahi** hai. Booking `1 3` lambi hai, par uske 3 me se 2 din `2 5` ke saath bante hain, to wo akeli sirf 1 din rakhti hai. Isme ek din, din 6, bhi hai jise koi booking nahi dhakti.

**Example 2:** Sample 2, 6 dinon par bookings `2 4`, `2 4`, `5 6` → `5`.

**Kyun ye example?** 2 bookings ki range same hai. Unme se 1 cancel karne ki keemat 0 din hai, kyunki uska joda har din ab bhi rakhta hai. Din 1 ka coverage 0 hai, to jawab 5 hai, 6 nahi.

**Example 3:** Sample 3, 7 dinon par akeli booking `3 5` → `0`.

**Kyun ye example?** Ye "theek 1" ka sabse chhota case hai: `n = 1` par akeli booking ko jaana hi hai. Har din coverage 0 par khatam hota hai, aur jawab 0 hai, `D - 3 = 4` nahi.

**Example 4:** 10 dinon par bookings `1 4`, `3 9`, `9 10` → `9`.

**Kyun ye example?** Yahan sabse chhoti booking, `9 10`, sach me cancel karne ke liye sabse acchi hai, par iski keemat iski poori lambai 2 din nahi hai. Din 9 `3 9` ke saath bantta hai, to keemat sirf din 10 hai. Lambai ghataane wala solution 8 print karta hai.

Chalo Example 1 din 1 se haath se karte hain. Pehle coverage, din-ba-din:

- Din 1: sirf `1 3` dhakti hai. `c = 1`.
- Din 2: `1 3` aur `2 5`. `c = 2`.
- Din 3: `1 3` aur `2 5`. `c = 2`.
- Din 4: sirf `2 5`. `c = 1`.
- Din 5: sirf `2 5`. `c = 1`.
- Din 6: koi nahi. `c = 0`.
- Din 7: sirf `7 8`. `c = 1`.
- Din 8: sirf `7 8`. `c = 1`.

Booked din: `c ≥ 1` wale saare din, yaani 7. Ab har cancel ki keemat, uski range me `c = 1` wale din gin kar:

- `1 3` cancel: din 1, 2, 3 ke `c = 1, 2, 2` hain. Sirf din 1 jaata hai. Keemat 1.
- `2 5` cancel: din 2 se 5 ke `c = 2, 2, 1, 1` hain. Din 4 aur 5 jaate hain. Keemat 2.
- `7 8` cancel: din 7 aur 8 ke `c = 1, 1` hain. Dono jaate hain. Keemat 2.

Sabse sasta cancel 1 ka hai, to `7 - 1 = 6` din booked rehte hain.

Observations:

- **Jawab `booked` minus sabse sasti keemat hai.** Har cancel saare booked din rakhta hai, sivaay unke jo wo akeli rakhti thi. To hume wo booking chahiye jiske "akele" din sabse kam hon.
- **Booking ki keemat `[l, r]` me `c = 1` wale dinon ki ginti hai.** Apni range ke andar booking ke din ka `c ≥ 1` hota hai (khud booking), to `c = 1` ka matlab "sirf yahi booking".
- **Saare dinon ka coverage range-update ka kaam hai.** Har booking `[l, r]` ke har din me 1 jodti hai. Ye theek difference array hai: `d[l] += 1`, `d[r + 1] -= 1`, phir 1 running sum.
- **Range me `c = 1` wale din ginna range-sum ka kaam hai.** Har din ko 1 se mark karo agar `c = 1`, warna 0; phir marks par prefix sum "`[l, r]` me kitne" ka jawab O(1) me deta hai.

**Pehle ek galat mod.** "Booking cancel karne se uske din khaali hote hain, to sabse chhoti cancel karo." Example 1 par sabse chhoti `7 8` hai 2 din ki, aur code `7 - 2 = 5` print karta hai. **Par ye galat jawab hai!** Jawab 6 hai. Cancel wo din khaali nahi karta jo koi aur booking ab bhi rakhti hai. Booking `1 3` lambi hai par 2 din baantti hai, to sirf 1 khaali karti hai. **Sabak: range hatane ki keemat uski lambai nahi, balki uska wo hissa hai jise aur koi nahi dhakta.**

**Doosra galat mod.** Ab keemat sahi hai (`c = 1` wale din), par shuruaat galat hai: "cancel ke baad `D` minus khoye din booked rehte hain." Example 1 par ye `8 - 1 = 7` print karta hai. **Par ye galat jawab hai!** Din 6 kabhi booked tha hi nahi. Wo cancel ke baad "booked reh" nahi sakta. Example 3 par wahi galti 0 ki jagah `7 - 3 = 4` print karti hai. **Sabak: un dinon se shuru karo jo abhi booked hain, `c ≥ 1` wale din, saare `D` dinon se nahi.**

**Teesri chook, khud difference array me.** `d[r + 1] -= 1` ki jagah `d[r] -= 1` likhne se har booking 1 din pehle ruk jaati hai. Example 1 par coverage `1, 2, 1, 1, 0, 0, 1, 0` ban jaata hai: din 3 1 booking wala lagta hai, din 5 aur 8 khaali lagte hain, aur code 4 print karta hai. **Sabak: "ruko" nishaan range ke baad wale pehle din par jaata hai. Ise 1 din ki booking par jaancho: `l = r` us din coverage 1 dena chahiye.**

### Brute force

Seedha tareeka niyam ke saath chalta hai: har booking ko cancel karke dekho, aur gino.

```
best = 0
for each booking k to cancel:
    clear d
    for each booking j != k: d[l_j] += 1, d[r_j + 1] -= 1
    walk the days, count the days with running sum > 0
    best = max(best, that count)
print best
```

Ye saaf sahi hai: ye saare `n` chunaav aazmaata hai aur har ek ko theek ginta hai. Ye brute force bhi coverage ginne ke liye difference array use karta hai. Iske bina har booking ke din ek-ek mark karna har chunaav par `n · D` tak le sakta tha.

Ye kitna dheema hai? `n` me se har chunaav `D + 2` slots saaf karta hai, `2(n - 1)` nishaan likhta hai aur `D` din chalta hai: kul lagbhag `n · (n + D)` steps. `n = 5 · 10^4` aur `D = 10^6` par ye lagbhag `5 · 10^10` steps hain. C++ version hamare bade tests par 1 second ki limit ke saamne 20 second se zyada chalta hai. Chhote tests ke liye ye accha checker hai.

Barbaadi kahan hai? Har chunaav lagbhag wahi coverage dobara banata hai. 1 booking cancel karna sirf uski range par coverage 1 kam karta hai. Saari `n` bookings ka coverage, ek baar bana, me wo sab hai jo hume chahiye.

### Optimal

Coverage ek baar banao, phir har booking ki keemat O(1) me nikaalo.

**Step 1: coverage.** Size `D + 2` ka `d` banao, sab 0. Har booking ke liye:

```
d[l]     += 1     one more booking from day l
d[r + 1] -= 1     one less after day r
```

Size `D + 2` isliye hai kyunki din 1 se `D` tak hain aur `r = D` wali booking `d[D + 1]` likhti hai.

**Step 2: dinon par 1 pass.** Running sum `c[day] = c[day - 1] + d[day]` rakho. Usi loop me:

- agar `c[day] > 0`, to din ko `booked` me gino;
- `one[day] = one[day - 1] + (1 if c[day] == 1 else 0)` banao, din 1 se `day` tak ke wo din jo theek 1 booking ke paas hain.

Yahan phir is chapter ki 2 layers hain. `d` ka running sum layer 1 hai: wo nishaanon ko coverage me badalta hai. Running count `one` layer 2 hai: "kya `c` 1 ke barabar hai?" wale marks par prefix sum.

**Step 3: har booking ki keemat.**

```
lost(l, r) = one[r] - one[l - 1]
```

**Step 4: jawab.**

```
answer = booked - (smallest lost over all bookings)
```

Chalo Example 1 chalaate hain:

| din | 0 | 1 | 2 | 3 | 4 | 5 | 6 | 7 | 8 | 9 |
|---|---|---|---|---|---|---|---|---|---|---|
| d[day] | - | 1 | 1 | 0 | -1 | 0 | -1 | 1 | 0 | -1 |
| c[day] | 0 | 1 | 2 | 2 | 1 | 1 | 0 | 1 | 1 | - |
| c == 1? | - | 1 | 0 | 0 | 1 | 1 | 0 | 1 | 1 | - |
| one[day] | 0 | 1 | 1 | 1 | 2 | 3 | 3 | 4 | 5 | - |

`booked = 7`, `c > 0` wale din. Phir:

- `1 3`: `one[3] - one[0] = 1 - 0 = 1`.
- `2 5`: `one[5] - one[1] = 3 - 1 = 2`.
- `7 8`: `one[8] - one[6] = 5 - 3 = 2`.

Sabse chhoti keemat 1 hai, to jawab `7 - 1 = 6` hai. Ye haath wale run se milta hai. Dhyaan do ki `d[9] = -1` booking `7 8` likhti hai par kabhi padha nahi jaata, kyunki loop din 8 par ruk jaata hai.

Aur Example 4, 10 dinon par bookings `1 4`, `3 9`, `9 10`. Coverage `1, 1, 2, 2, 1, 1, 1, 1, 2, 1` hai, to saare 10 din booked hain. `c = 1` wale din 1, 2, 5, 6, 7, 8 aur 10 hain, to `one = 1, 2, 2, 2, 3, 4, 5, 6, 6, 7`. Booking `1 4` ki keemat `one[4] - one[0] = 2`, booking `3 9` ki `one[9] - one[2] = 6 - 2 = 4`, aur booking `9 10` ki `one[10] - one[8] = 7 - 6 = 1`. Jawab `10 - 1 = 9` hai.

Example 2 aur 3 keemat ke 2 siron ko jaanchte hain. Example 2 me, 6 dinon par bookings `2 4`, `2 4`, `5 6`, coverage `0, 2, 2, 2, 1, 1` hai. Din 2 se 6 booked hain, to `booked = 5`, aur `c = 1` wale din sirf 5 aur 6 hain, to `one = 0, 0, 0, 0, 1, 2`. `2 4` ki har copy ki keemat `one[4] - one[1] = 0 - 0 = 0` hai: uska joda uska har din rakhta hai. Booking `5 6` ki keemat `one[6] - one[4] = 2`. Sabse chhoti keemat 0 hai, aur jawab `5 - 0 = 5`. Din 1, coverage 0 ke saath, ginti me kabhi nahi aata. Example 3 me, 7 dinon par akeli booking `3 5` coverage `0, 0, 1, 1, 1, 0, 0` deti hai, to `booked = 3` aur `one` 3 par khatam hota hai. Akeli booking ki keemat `one[5] - one[2] = 3 - 0 = 3`, aur jawab `3 - 3 = 0`. `n = 1` ke liye koi special case nahi chahiye: jo booking har jagah akeli hai uski keemat uske saare din hain, aur wahi saare booked din hain.

**Ye sahi kyun hai?** Cancel hui booking `k = [l, r]` fix karo. `[l, r]` ke bahar ka din apna coverage rakhta hai, to wo cancel ke baad theek tab booked hai jab pehle tha. `[l, r]` ke andar ka din coverage me 1 khota hai: `c ≥ 2` ho to booked rehta hai, aur `c = 1` ho to chala jaata hai (ye 0 nahi ho sakta, kyunki booking `k` use dhakti hai). To `k` cancel karne ke baad booked din `booked` minus `[l, r]` me `c = 1` wale din hain, aur `one[r] - one[l - 1]` theek wahi din ginta hai. Saare `k` par sabse chhoti keemat lene se sabse bada result milta hai.

**Ek tasveer jo madad karti hai.** Coverage ko skyline ki tarah banao: din `d` ek column hai jiski oonchai `c[d]` hai. Booking cancel karna uski range ke columns se 1 parat hata deta hai. 2 ya zyada oonchai wale columns khade rehte hain; sirf theek 1 oonchai wale column zameen par girte hain. `one` array baayen se ginta hai ki kitne columns ki oonchai theek 1 hai, to `one[r] - one[l - 1]` un columns ko ginta hai jo girenge.

> **Note:** Yahi idea bahut se "1 interval hatao" sawaalon ka jawab deta hai. Coverage ek baar banao, us exact coverage wale din mark karo jo maayne rakhta hai (yahan 1), marks ka prefix sum lo, aur har interval ki keemat 1 subtraction se nikaalo. "2 intervals hatao" ke liye zyada dhyaan chahiye, kyunki 2 intervals coverage 2 wala din baant sakte hain.

**C++.**

```cpp
vector<int> d(D + 2, 0);
for (int k = 0; k < n; k++) {
    d[L[k]] += 1;
    d[R[k] + 1] -= 1;
}
vector<int> c(D + 1, 0), one(D + 1, 0);
int booked = 0;
for (int day = 1; day <= D; day++) {
    c[day] = c[day - 1] + d[day];
    if (c[day] > 0) booked++;
    one[day] = one[day - 1] + (c[day] == 1 ? 1 : 0);
}
int least = D + 1;
for (int k = 0; k < n; k++)
    least = std::min(least, one[R[k]] - one[L[k] - 1]);
// answer: booked - least
```

Sab kuch `int` me fit hota hai: coverage zyada se zyada `5 · 10^4` hai, aur `booked` aur `one` zyada se zyada `10^6`. Hum `least` ko `D + 1` se shuru karte hain, jo kisi bhi keemat se bada hai, to pehli booking use hamesha badal deti hai.

**Java.**

```java
int[] d = new int[D + 2];
for (int k = 0; k < n; k++) {
    d[L[k]] += 1;
    d[R[k] + 1] -= 1;
}
int[] c = new int[D + 1], one = new int[D + 1];
int booked = 0;
for (int day = 1; day <= D; day++) {
    c[day] = c[day - 1] + d[day];
    if (c[day] > 0) booked++;
    one[day] = one[day - 1] + (c[day] == 1 ? 1 : 0);
}
int least = D + 1;
for (int k = 0; k < n; k++)
    least = Math.min(least, one[R[k]] - one[L[k] - 1]);
// answer: booked - least
```

Bookings ko (`L` aur `R` me) rakhna zaroori hai, kyunki ve hume do baar chahiye: ek baar nishaan likhne ke liye, ek baar coverage poora hone ke baad keemat nikaalne ke liye. Booking padhte hi uski keemat nahi nikaal sakte, kyunki baad ki bookings ab bhi uske dinon ka coverage badal sakti hain.

**Complexity boxes.** Brute force O(n · (n + D)) hai. Bookings sort karne se O(n log n) sweep milta hai, jo bhi chalta hai, par din itne chhote (`10^6`) hain ki seedhe array indexes ki tarah use ho sakte hain. O(n + D) ka matlab hai bookings par 1 pass aur dinon par 1 pass, aur saari bookings padhna to hum taal nahi sakte.

## Code likho

Agar coverage table aur keemat ka formula saaf hai, to code chhota hai. Pehle sanity checks:

- Kya `d` ka size `D + 2` hai, taaki `r = D` hone par `d[r + 1]` safe ho?
- Kya "ruko" nishaan `d[r + 1]` par hai, `d[r]` par nahi?
- Kya `booked` `c > 0` wale din ginta hai, saare `D` din nahi?
- Kya `one[0] = 0` hai, aur keemat `one[r] - one[l - 1]`, `l - 1` ke saath, `l` nahi?
- Kya bookings ki keemat **saari** bookings ka coverage banne ke baad hi nikaali jaati hai?
- Kya `least` har sambhav keemat se upar shuru hota hai, aur kya `n = 1` 0 deta hai?

**Input size ke baare me.** Sabse bade tests me 7-digit dinon wali `5 · 10^4` bookings hain, lagbhag 700 KB input, aur chalne ke liye `D = 10^6` din. Kisi bhi language me ye chalna sasta hai: har din 3 simple statements. C++ `ios::sync_with_stdio(false)` aur `cin.tie(nullptr)` use karta hai, aur Java chhoti `In` class. Output 1 number hai, to print karne ki koi keemat nahi.

**Memory.** `d`, `c` aur `one` 3 arrays hain, har ek me lagbhag `10^6` integers, `int` me 12 MB, 256 MB se kaafi neeche. `c` array ek akela running variable ho sakta hai, jaisa C version karta hai, kyunki har `c[day]` sirf apne step me use hota hai.

**Brute force se test karo.** Ek chhota script jo `D` 15 tak aur `n` 6 tak ke random inputs banaata hai, dono programs chalaata hai aur pehle fark par rukta hai, "poori lambai" wali chook aur `d[r]` wali chook turant pakad leta hai. "`D` se shuru" pakadne ke liye use bina dhake dinon wale inputs chahiye, to kuch bookings ko jaan-boojhkar sankri range do. Toota `n = 1` pakadne ke liye use shaamil karo; `n ≥ 2` wale random tests ise kabhi nahi dikhaate.

**Bade tests par galat jawab kaise dikhte hain.** `10^6` dinon ke season me jahan saari `5 · 10^4` bookings pehle `10^4` dinon me thoosi hain, sacha jawab lagbhag `10^4` hai, kyunki baaki din kabhi booked nahi hote. `D` se shuru karne wala solution lagbhag `10^6` print karta hai, ek number jo tab tak theek lagta hai jab tak use input se na milao. Us test par jahan har range do baar aati hai, har booking ki keemat 0 hai aur jawab seedha `booked` hai; sabse chhoti lambai ghataane wala solution utna kam print karta hai. Hamare hidden groups `anti` aur `random_large` isi tarah ke tests rakhte hain, to har chook galat jawab ki tarah dikhti hai, kismat wale pass ki tarah nahi.

[[code-tabs]]

C++ aur Java code step-by-step milte hain: bookings padho aur rakho aur saath me unke nishaan likho, dinon par ek baar chalo `c`, `booked` aur `one` ke liye, phir har booking ki keemat 1 subtraction se nikaalo aur `booked - least` print karo. C aur JavaScript versions coverage ko array ki jagah 1 running variable me rakhte hain.

## Jaancho aur seekho

Chalo code ko Sample 1 par chalaate hain. Hum dekhenge 8 dinon par chalna coverage, booked ginti aur `one` array banata hai, aur phir har booking ki keemat 1 subtraction se nikalti hai.

[[visual:hall-cancel-dry-run]]

Coverage `1, 2, 2, 1, 1, 0, 1, 1` hai, to 7 din booked hain, aur `one` 5 par khatam hota hai. 3 bookings ki keemat 1, 2 aur 2 hai, aur program `7 - 1 = 6` print karta hai.

**Time complexity:** nishaan likhne ke liye O(n), dinon par chalne ke liye O(D), bookings ki keemat ke liye O(n), to kul O(n + D). `n = 5 · 10^4` aur `D = 10^6` ke liye ye lagbhag `1.1 · 10^6` simple steps hain, brute force ke lagbhag `5 · 10^10` ke saamne.

**Space complexity:** O(n + D): bookings ke 2 arrays aur dinon par arrays.

Dilchasp observations:

- **1 cheez hataane ki keemat aksar local hoti hai.** Sirf cancel hui booking ke akele rakhe din badalte hain. Wo local keemat dhoondho aur global khoj `n` numbers par ek minimum ban jaati hai.
- **Theek 1 coverage chaabi wala mark hai.** "Dhaka" (`c ≥ 1`) nahi aur "khaali" (`c = 0`) nahi, balki "sirf 1 se dhaka". Kaunse din mark karne hain, ye chunna hi asli step hai.
- **Prefix sum kisi bhi 0/1 mark par chalta hai.** Har din mark hone ke baad, "`[l, r]` me kitne marked din" 1 subtraction hai, range sum jaisa hi.
- **Sabse chhoti booking ek jaal hai.** Jab bhi bookings overlap karti hain, lambai aur keemat alag hote hain; Example 1 dikhata hai ki sabse chhoti sabse sasti bhi nahi hai.
- **Bina dhake din khel ke bahar hain.** Ve cancel se pehle aur baad dono khaali hain, to jawab me kabhi nahi aate.

Humne kaise test kiya:

- Brute force ne, jo har cancel aazmaata hai, har chhota test jaancha.
- Overlap karti bookings jahan sabse chhoti sabse sasti nahi hai, `r - l + 1` ghataana pakadti hain.
- Lambe season ke kuch hi dinon me thoosi bookings `D` se shuru karna pakadti hain.
- 1 din ki bookings aur din `D` par khatam hone wali bookings `d[r + 1]` ki jagah `d[r]`, aur `d` ka size, pakadti hain.
- Barabar bookings aur nested bookings 0 ki keemat jaanchti hain; `n = 1` jawab 0 jaanchta hai.
- `10^6` dinon par `5 · 10^4` bookings O(n · (n + D)) wala dobara ginna pakadti hain.

Aam galtiyan:

- Akele rakhe dinon ki jagah sabse chhoti booking ki lambai ghataana.
- Kam se kam 1 coverage wale dinon ki jagah `D` se shuru karna.
- "Ruko" nishaan `d[r]` par likhna, ya `d` ka size `D + 1` rakhna.
- Saari bookings coverage me aane se pehle kisi booking ki keemat nikaalna.
- `one[l - 1]` ki jagah `one[l]` lena, jo keemat se din `l` gira deta hai.

Is chapter ke related problems: `meeting-room-peak` (difference array se coverage, phir uska maximum), `festival-lights-on` (coverage, phir kam se kam 1 coverage wale din), aur `covered-by-exactly-k-carpets` (wahi "coverage ek number ke barabar" wala mark, 2D me).

Interview follow-ups:

- **Kaunsi booking cancel karni chahiye?** `least` ke saath index `k` bhi rakho. Ties me statement ko batana hoga ki kaunsa print karna hai, jaise sabse chhota index.
- **Agar din `10^9` tak jaayein to?** Dinon par array bahut bada hai. 2n endpoints sort karo, compress karo, aur unke beech ke gaps par wahi coverage aur `one` counts chalao, har gap ko uski lambai ka weight dekar.
- **Agar theek 2 bookings cancel karni hon to?** Keemat ab 2 akeli keemton ka jod nahi: coverage 2 wala din jo theek un 2 bookings ke paas hai, wo bhi jaata hai. Har pair ke liye unke saath rakhe din ginne padte hain, jiske liye zyada samajhdaar structure chahiye.
- **Agar har booked din alag kiraya `w[day]` kamaaye to?** 0/1 marks ki jagah `c = 1` wale dinon par `w[day]` rakho, aur `booked` ko `c ≥ 1` wale dinon par `w` ka jod gino. Wahi 2 prefix steps chalte hain.
- **Agar panchayat kitni bhi bookings cancel kar sake par saare booked din rakhna chahe to?** Tab booking tabhi ja sakti hai jab wo koi din akeli na rakhe, aur use hataana baaki ki keemat badal sakta hai. Ye greedy set-cover jaisa sawaal ban jaata hai, 1 formula nahi.

**Revision card:** `d[l] += 1`, `d[r + 1] -= 1` (size `D + 2`); 1 pass: `c[day]`, `booked` (`c > 0` wale din), `one[day]` (`c == 1` ka prefix count); `[l, r]` ki keemat `one[r] - one[l - 1]`; jawab `booked` minus sabse chhoti keemat; O(n + D).

**Jab 1 range hataani ho, to har range ki keemat us hisse se lagao jo sirf wahi dhakti hai: coverage ek baar gino, theek ek baar dhake din mark karo, aur baaki prefix sum par chhod do.**
