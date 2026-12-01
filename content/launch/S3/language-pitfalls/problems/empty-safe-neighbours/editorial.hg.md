## Samasya

**Closing balances ki `q` lists di hain, kuch khaali aur kuch me sirf 1 value. Har list ke liye 2 padosi dinon ke beech ka sabse bada jump `|a[i+1] - a[i]|` print karo, ya 0 jab list me 2 se kam values hon.**

```
Input:
5
4 10 -5 20 18
0
1 7
2 -3 -3
3 1 100 50

Output:
25
0
0
0
99
```

1st account 10, -5, 20, 18 chalta hai. Uske jumps 15, 25 aur 2 hain, to jawab 25 hai. 2nd account me koi din nahi aur 3rd me 1 din hai: koi 2 padosi nahi, to 0. 4th -3 par hi rehta hai: 0 ka jump. 5th pehle 99 aur phir 50 jump karta hai, to 99.

## Samasya samjho

Turant code par mat koodo. Pehle statement dheere padhte hain aur har zaroori baat nikaalte hain.

Statement ko tod kar dekho:

- **Har list apne aap me alag hai.** Hum har account ka jawab alag dete hain. 1 list se agli list me kuch nahi jaata.
- **Sirf padosi gine jaate hain.** Jump din `i` aur din `i + 1` ke beech hai, door ke dinon ke beech kabhi nahi. Sample ki 1st list me sabse chhoti aur sabse badi values -5 aur 20 hain, 25 ke fark par, aur wo sanyog se ek padosi pair bhi hain; aam taur par aisa nahi hota.
- **Jump ek size hai.** Hum `|a[i+1] - a[i]|` lete hain, to 25 ki giraavat aur 25 ki badhat dono 25 hain.
- **Chhoti lists normal hain.** `k = 0` wali list (line sirf `0` hai) ya `k = 1` wali list me padosiyon ka koi pair nahi, aur uska jawab 0 hai.

Hal pata nahi, par dhaancha pata hai:

```
read q -> for each list: read k and k values -> walk the k - 1 neighbour pairs, keep the largest jump -> print it
```

> **Note:** Ye chapter C++ aur Java ke jaalon ke baare me hai. Padosiyon par chalna wo pehla loop hai jo har koi seekhta hai. Yahan ke lalchaane wale galat solutions ka loop ka idea sahi hai aur phir bhi fail hote hain: 1 khaali list par crash hota hai, aur 2 bahut bade jump ke liye galat number print karte hain.

### Input ke sawaal

- Kitni lists? **20000 tak.** Aur saari lists ki kul values **zyaada se zyaada 60000** hain. To poora input chhota hai; ek baar padhna kaafi hai.
- 1 balance kitna bada? **-2·10^9 se 2·10^9 tak** (paise me, overdraft ke liye negative). `int` ki range -2147483648 se 2147483647 hai, to 1 balance `int` me aata hai.
- 1 jump kitna bada? 2·10^9 ke balance ke bagal me -2·10^9 ka balance 4·10^9 ka jump hai. Ye `int` me nahi aata. 2147483648 ka jump bhi nahi aata. Jump ko 64 bits chahiye: C++ me `long long`, Java me `long`.
- List kitni chhoti ho sakti hai? **`k = 0` allowed hai.** Tab line `0` hai aur kuch nahi.

### Output ke sawaal

- Kitni lines? **Theek `q`,** har list ki 1, khaali lists ki bhi.
- Bina padosiyon wali list ke liye kya print hota hai? **0.**

Ab kaam pata hai. Chalo hal dhoondhte hain.

## Hal tak pahuncho

Chalo kuch chhote cases haath se hal karte hain, aur dekhte hain hamare haath kya karte hain.

**Example 1:** sample ki 5 lists → `25`, `0`, `0`, `0`, `99`.

**Kyun ye example?** Isme har wo length hai jo maayne rakhti hai: 4 values, 0 values, 1 value, 2 barabar values aur 3 values. Isme ek negative balance hai, ek jump jo giraavat hai (10 se -5) aur ek jump jo badhat hai (-5 se 20). Ek khaali list beech me baithi hai, to jo program us par crash hota hai wo aakhri jawab kabhi print nahi karta.

**Example 2:** lists `2000000000 -2000000000`, `-2000000000 0 2000000000` aur `1500000000 -1500000000 1000000000 -1000000000` → `4000000000`, `2000000000`, `3000000000`.

**Kyun ye example?** Har balance `int` me aata hai, par jumps 4000000000, 3000000000 aur 2500000000 nahi aate. Sirf 2000000000 aata hai. Jo program `int` me subtract karta hai wo 1st aur 3rd jawab galat deta hai aur 2nd phir bhi sahi, jisse bug random lagta hai.

**Example 3:** ek khaali list, list `-2000000000` aur list `3 3 3 3 4 4` → `0`, `0`, `1`.

**Kyun ye example?** Khaali list pehle aati hai, to jo program us par crash hota hai wo kuch bhi print nahi karta. 1 value wali list me sabse chhota allowed balance hai, jise koi subtraction kabhi nahi chhoota. Aakhri list me 0 jumps ke beech ek chhota jump chhupa hai.

Hamare haathon ne kya kiya? Har list ke liye humne din 1 aur din 2 dekhe, phir din 2 aur din 3, aur aise hi aakhri 2 dinon tak. `k` values ki list me aise `k - 1` pairs hote hain. `k = 1` ke liye wo 0 pairs hain; `k = 0` ke liye bhi koi pair nahi. Har pair ke liye humne jump ka size likha aur sabse bada rakha. Agar humne kuch nahi likha, to jawab 0 tha.

Observations:

- `k` values ki list me `max(0, k - 1)` padosi pairs hote hain, kabhi negative ginti nahi.
- Jawab 0 se shuru hota hai aur sirf badhta hai, isliye bina pairs wali list bina kisi special case ke 0 print karti hai.
- 1 balance 32 bits me aata hai, par jump ko 33 bits plus ek sign chahiye. Subtraction 64 bits me hona chahiye.

### Brute force

Chalo pehle kuch aisa likhte hain jiske sahi hone par hume poora bharosa ho. Ye definition ko shabd-ba-shabd follow karta hai: list ki har positions ki jodi `(i, j)` dekho aur `|a[j] - a[i]|` tabhi rakho jab `j = i + 1` ho.

```
for each list a of length k:
    gaps = [ |a[j] - a[i]|  for every i, j with j = i + 1 ]
    print max(gaps), or 0 if gaps is empty
```

Ye saaf taur par sahi hai, aur Python me ye na overflow kar sakta hai na end ke aage padh sakta hai. Ye har list me `k · k` pairs dekhta hai, jo 20000 values ki list ke liye slow hai, isliye hum ise sirf chhote tests ke checker ki tarah rakhte hain.

### Optimal

Padosiyon par ek baar chalo:

```
best = 0
for i from 0 while i + 1 < k:
    best = max(best, |a[i+1] - a[i]|)      (in 64 bits)
print best
```

Ye sahi kyun hai? Loop theek pairs `(0, 1)`, `(1, 2)`, ..., `(k - 2, k - 1)` par jaata hai: ye tab tak chalta hai jab tak `i + 1 < k`, to aakhri `i` hai `k - 2`. Ye har padosi pair ek baar hai, aur `best` end me sabse bada jump hai. Jab `k` 0 ya 1 ho, to test `0 + 1 < k` turant false hai, loop nahi chalta, aur `best` 0 rehta hai, jo sahi jawab hai. Har list O(k) leti hai, aur saari lists milkar O(kul values).

Code 3 lines ka hai. Uske 3 hisson me se har ek me ek jaal hai.

**Jaal 1: khaali list par `a.size() - 1`.** C++ me bahut log loop ki bound ko size minus 1 likhte hain:

```
for (int i = 0; i < a.size() - 1; i++)
    best = max(best, llabs(a[i + 1] - a[i]));
```

Ye sample ki 1st list par chalta hai. **Lekin ye galat jawab deta hai!** 2nd list par, khaali wali, program crash hota hai, aur judge uske baad ke jawab kabhi nahi dekhta. Kyun? `a.size()` ek `int` nahi hai. Ye `size_t` hai, ek unsigned type, hamari machine par 64 bits ka. Unsigned numbers negative nahi ho sakte: wo wrap ho jaate hain. To khaali list ke liye `a.size() - 1` -1 nahi hai. Ye 0 - 1 wrap hokar hai, yaani 18446744073709551615. Loop test `0 < 18446744073709551615` true hai, aur program us list ka `a[1]` aur `a[0]` padhta hai jisme koi element nahi. Khaali `vector` ke paas koi memory hi nahi hoti, to pehla hi read 0 ke paas ke address ko chhoota hai aur operating system program ko segmentation fault (exit code 139) se rok deta hai. Hamara judge signal par crash ko wrong answer report karta hai.

Comparison `i < a.size() - 1` me ek doosri, chupchaap problem bhi hai: `i` ek signed `int` hai aur `a.size() - 1` unsigned, to C++ compare karne se pehle `i` ko unsigned number bana deta hai. `-Wall -Wextra` ke saath GCC ne loop wali line par warning di: `comparison of integer expressions of different signedness: 'int' and 'std::vector<long long int>::size_type'`. Wo warning theek wahi ishaara hai jo tumhe chahiye. Use cast se chup mat karao; bound theek karo.

Safe forms, sabse achhe se sabse kharab tak:

- Signed `int k` ke saath `for (int i = 0; i + 1 < k; i++)`. Kuch subtract nahi hota, to kuch wrap nahi ho sakta.
- `for (size_t i = 1; i < a.size(); i++)` aur `a[i] - a[i - 1]` use karo. Phir se size se koi subtraction nahi.
- Pehle `int n = (int) a.size();`, phir `i < n - 1`. Ab khaali list ke liye `n - 1` ek signed -1 hai.

> **Note:** Java me ye jaal hai hi nahi: `list.size()` aur `arr.length` `int` hain, to khaali list ke liye `list.size() - 1` -1 hai aur loop bas nahi chalta. Ye C++ ka jaal hai, kyunki C++ ke sizes unsigned hain. Jab bhi C++ me `.size() - something` likho, poochho ki container khaali hone par kya hoga.

**Jaal 2: jump `int` me nikalta hai.** Ek Java programmer dekhta hai ki har balance `int` me aata hai, list ko `int[]` me rakhta hai, aur `int d = Math.abs(a[i + 1] - a[i]);` likhta hai. **Lekin ye galat jawab deta hai!** Example 2 par ye `4000000000`, `2000000000`, `3000000000` ki jagah `294967296`, `2000000000`, `2000000000` print karta hai. Chalo 1st list haath se karte hain. `a[1] - a[0] = -2000000000 - 2000000000 = -4000000000`. Ye `int` nahi hai, to Java 2^32 = 4294967296 jodkar use wrap karta hai: result 294967296 hai. Uska `Math.abs` 294967296 hai, ek jump jo lagbhag 14 guna chhota hai. 3rd list me 3 jumps 3000000000, 2500000000 aur 2000000000 ban jaate hain 1294967296, 1794967296 aur 2000000000, to ab sabse bada aakhri wala hai, 2000000000.

Ek aur bhi buri kone wali baat hai. List `2000000000 -147483648` lo. Asli jump 2147483648 hai, sabse bade `int` se theek 1 zyaada. `int` me `-147483648 - 2000000000` wrap hokar -2147483648 banta hai, sabse chhota `int`. Aur `Math.abs(-2147483648)` ab bhi -2147483648 hai: uska positive saathi 2147483648 `int` me hai hi nahi, to `abs` ke paas lautane ko kuch nahi. Phir `Math.max(0, -2147483648)` 0 rakhta hai, aur program 2 billion se zyaada ke jump ke liye 0 print karta hai. Hamare edge tests me ye list hai.

**Jaal 3: bahut der se chauda karna.** Ek C++ programmer jaanta hai ki jawab ko 64 bits chahiye, list ko `vector<int>` rakhta hai, aur `long long d = llabs(a[i + 1] - a[i]);` likhta hai. `d` `long long` hai, aur `llabs` `long long` leta hai, to safe lagta hai. **Lekin ye galat jawab deta hai!** Ye Java version wale hi galat numbers print karta hai. Subtraction `a[i + 1] - a[i]` ke 2 `int` operands hain, to ye `int` me chalta hai aur pehle overflow karta hai. Sirf toota hua result baad me `llabs` ke liye chauda hota hai. C++ me wo overflow undefined behaviour hai, to compiler kuch aur ajeeb karne ke liye bhi azaad hai.

Jaal 2 aur 3 ka fix ek hi hai: subtraction se pehle values ko 64-bit banao. List ko `vector<long long>` ya `long[]` me rakho. Ya 1 operand ko chauda karo: C++ me `(long long) a[i + 1] - a[i]`, Java me `(long) a[i + 1] - a[i]`. Cast ko poore difference ke chaaron taraf likhna, `(long long) (a[i + 1] - a[i])`, phir se bahut der hai.

> **Note:** `int` is problem ki har value rakh sakta hai, phir bhi unme se 2 ka `int` difference overflow kar sakta hai. `[-2·10^9, 2·10^9]` ke 2 numbers ka difference `[-4·10^9, 4·10^9]` me aata hai. Type chunne se pehle har expression ki range likho, sirf input ki nahi.

**C++.** Har list ko ek naye `vector<long long> a(k)` me padho. `for (int i = 0; i + 1 < k; i++)` se loop karo, `llabs(a[i + 1] - a[i])` lo (ya `abs`, jiska C++ me `long long` version hai), aur maximum ko `long long best = 0` me rakho. Jawab 1 string me jodo aur ek baar print karo.

**Java.** `BufferedReader` aur `StringTokenizer` se padho, `Long.parseLong` se `long[]` me parse karo, aur `long` difference par `Math.abs` use karo. `Math.abs(long)` me bhi `Long.MIN_VALUE` par wahi kona hai, par hamare differences 4·10^9 ke andar rehte hain, usse bahut door.

**Python.** Jab `k` 0 ya 1 ho to `range(k - 1)` khaali hai, kyunki Python ka `k - 1` ek normal negative number hai. Integers kabhi overflow nahi karte. Dono me se koi jaal nahi hai, aur isi wajah se Python version ek achha model hai ki C++ aur Java code ko kya karna chahiye.

**JavaScript.** Zyaada se zyaada 4·10^9 ka difference 2^53 se bahut neeche hai, to yahan plain `number` exact hai; `BigInt` ki zaroorat nahi. `i + 1 < k` wala loop khaali lists sambhaal leta hai.

**C.** `%lld` ke saath `long long` values, aur wahi signed loop. C me `size()` nahi hai, par yahi jaal aata hai agar tum length ko `size_t` me rakho aur `len - 1` likho.

## Code likho

Agar plan saaf hai, to code chhota hai. Pehle sanity checks:

- Kya loop bound kisi unsigned size se subtract kiye bina likha hai, jaise `i + 1 < k`?
- Kya har account ke liye nayi list banti hai, taaki purani list agli me na ghuse?
- Kya values (ya kam se kam har subtraction ka 1 operand) subtract karne se pehle 64-bit hain?
- Kya `best` 0 se shuru hota hai, taaki chhoti lists 0 print karein?
- Kya har list, khaali bhi, theek 1 line print karti hai?

[[code-tabs]]

C++ code har list ko naye `vector<long long>` me padhta hai, `i + 1 < k` se us par chalta hai, aur 64-bit difference ka sabse bada `llabs` rakhta hai. Java code `long[]` aur `Math.abs` ke saath yahi karta hai. Python code ko dono me se koi fikr nahi chahiye: chhoti lists ke liye uska range khaali hai, aur uske integers ki koi size limit nahi.

## Jaancho aur seekho

Chalo code ko sample 1 par chalaate hain aur har padosi pair dekhte hain.

[[visual:gap-dry-run]]

List 1 me 4 values hain. Uske 3 pairs jumps |-5 - 10| = 15, |20 - (-5)| = 25 aur |18 - 20| = 2 dete hain, to `best` 15 banta hai, phir 25, aur 25 hi rehta hai. List 2 khaali hai: loop nahi chalta aur 0 print hota hai. List 3 me 1 value hai: phir koi pair nahi, 0. List 4 me 2 barabar values hain: 0 ke jump wala 1 pair, to 0. List 5 me jumps 99 aur 50 hain, to 99. 5 lists, 5 lines.

### Apni machine par kaise pakdo

Dono jaal friendly tests par chhup jaate hain. Bina khaali list wala sample kabhi khaali vector par `a.size() - 1` nahi chalata, aur chhote balances kabhi overflow nahi karte. To jaan-boojhkar 2 chhote inputs banao. 1st hai `1` aur `0`: 1 khaali list. `a.size() - 1` wala C++ program us par exit code 139 ke saath mar jaata hai. `-D_GLIBCXX_DEBUG` ke saath build karne par wo saaf message ke saath ruka: `attempt to subscript container with out-of-bounds index 1, but container only holds 0 elements`. `-fsanitize=address` ke saath usne kaha `AddressSanitizer: SEGV on unknown address` aur loop ki line bataayi. 2nd input list `2000000000 -147483648` hai, jise 2147483648 print karna chahiye; Java ka `int` version 0 print karta hai. Aur `-Wall -Wextra` on rakho: signedness wali warning seedha jaal 1 ki taraf ishaara karti hai.

**Time complexity:** O(kul values). Har value ek baar padhi jaati hai, aur har padosi pair ek baar dekha jaata hai.

**Space complexity:** sabse badi list ke liye O(k), plus output.

Dilchasp observations:

- **Unsigned numbers 0 se neeche nahi jaate; wo upar wrap ho jaate hain.** 64-bit `size_t` ke liye 0 - 1 18446744073709551615 hai. Wo 1 baat crash ko samjha deti hai.
- **Crash ki guarantee nahi hai.** Yahan khaali `vector` ke paas memory nahi, to pehla read turant fault karta hai. Agar vector `clear()` ke saath dobara use hua hota, to uski purani memory abhi bhi wahan hoti, aur program baasi values padhkar crash ki jagah galat number print karta. Undefined behaviour kuch bhi dikh sakta hai.
- **`abs` hamesha positive nahi hota.** Sabse chhote `int` ka koi positive saathi nahi, to `Math.abs(Integer.MIN_VALUE)` aur `abs(INT_MIN)` positive jawab nahi de sakte.

Humne ise kaise test kiya:

- Pair-by-pair brute force ne har chhota test check kiya.
- Samples 1 aur 3 aur kai hidden tests me khaali lists hain, pehli, beech aur aakhri positions par.
- 2·10^9 se 10^8 ke andar ke balances aur random signs wale tests zyaadatar jumps ko 2147483647 ke paar le jaate hain.
- 1 edge test me theek 2147483647 ka jump hai (fit hota hai) aur 1 me theek 2147483648 ka (`Math.abs` wala kona).
- Sabse bade tests me 20000 lists hain, ya kuch lambi lists me 60000 values, 1 MiB ke andar.

Aam galtiyan:

- Pehle khaali `v` check kiye bina `i < v.size() - 1` (ya `i <= v.size() - 1`).
- Balances ko `int` me rakhna aur `int` me subtract karna.
- Subtraction ke baad difference ko cast karna: `(long long) (a - b)`.
- `best` ko 0 ki jagah pehle jump se shuru karna, jo bina jumps wali lists par toot-ta hai.
- Khaali list ke liye line print karna bhool jaana.

Is chapter ke related problems: `abs-of-minimum` (wo value jiska `abs` fit nahi hota) aur `safe-midpoint-search` (ek aur sum, `lo + hi`, jo 64-bit range se bahar jaata hai jabki har input fit hota hai).

Interview follow-ups:

- **Agar sirf padosi nahi, kisi bhi 2 dinon ke beech ka sabse bada jump chahiye?** Wo list ki sabse badi value minus sabse chhoti value hai, running minimum aur maximum ke saath 1 pass, phir bhi 64 bits me.
- **Agar sabse bade jump ka din bhi chahiye?** Jab bhi `best` strictly badhe, index `i` rakh lo; tie pehle wala din rakhta hai.
- **Agar lists `std::list` ya kisi aise container me hon jisme `[]` nahi?** 2 iterators, `prev` aur `cur`, ke saath chalo, aur `cur == end()` par ruko. `begin()` ko `prev` lene se pehle `empty()` check karo, jaal 1 wali wajah se hi.

**Revision card:** padosiyon par `i + 1 < k` (signed) se chalo, `i < v.size() - 1` se kabhi nahi: khaali `v` ke liye wo bound 18446744073709551615 hai. Subtract karne se pehle values ko `long long` / `long` me rakho: `[-2·10^9, 2·10^9]` ki 2 values 4·10^9 door ho sakti hain. `best` ko 0 se shuru karo taaki chhoti lists ko special case na chahiye.

**Khaali list ek normal input hai: har loop bound aise likho ki 0 values ka matlab 0 rounds ho, aur 64 bits me subtract karo.**
