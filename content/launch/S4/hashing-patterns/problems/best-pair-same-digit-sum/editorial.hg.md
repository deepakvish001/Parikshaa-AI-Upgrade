## Samasya

**`n` positive values `a[1..n]` di hain. 2 alag positions `i ≠ j` par sabse bada `a[i] + a[j]` dhoondho jinki values ka digit sum same ho. Agar koi 2 values digit sum share nahi karti, to `-1` print karo.**

```
Input:
6
51 71 17 42 33 60

Output:
111
```

Digit sums 6, 8, 8, 6, 6 aur 6 hain. Digit sum 6 wali values 51, 42, 33 aur 60 hain; inme best pair `51 + 60 = 111` hai. Digit sum 8 wali values 71 aur 17 hain, jo `88` deti hain. To jawab 111 hai. Dhyaan do ki `71 + 60 = 131` bada hai, par 71 aur 60 ke digit sums alag hain, to wo jud nahi sakte.

## Samasya samjho

Turant code par mat koodo. Pehle rule ke baare me bilkul saaf ho jaate hain, phir is baare me ki us rule ke tahat "best" ka matlab kya hai.

**Digit sum** kisi value ke decimal digits ka jod hai. `51` → `5 + 1 = 6`. `1100000000` → `1 + 1 = 2`; zero kuch nahi jodte. `1999999999` → `1 + 9 · 9 = 82`.

**Rule:** 2 coupons tabhi jud sakte hain jab unke digit sums barabar hon. To coupons **groups** me bant jaate hain, har digit sum ka 1 group, aur pair 1 group ke andar se hi aana chahiye. Alag groups ke coupons kabhi nahi milte.

**Lakshya:** saare allowed pairs me sabse bada total. 2 baatein:

- **2 alag coupons.** `i ≠ j`. Coupon khud se nahi jud sakta, chahe uska digit sum khud ke digit sum ke barabar ho.
- **Barabar values theek hain.** 2000000000 wale 2 alag coupons ek sahi pair hain. "Alag coupons" ka matlab alag positions hai, alag values nahi.

Ye raha Sample 1 groups me banta hua:

| digit sum | group ke coupons | group ka best pair |
|---|---|---|
| 6 | 51, 42, 33, 60 | 60 + 51 = 111 |
| 8 | 71, 17 | 71 + 17 = 88 |

Jawab "best pair" column ka sabse bada hai: 111.

> **Note:** "Group ke andar pair ka sabse bada jod" hamesha "us group ki sabse badi value plus doosri sabse badi value" hai. Ye dikh jaaye to tumhe kabhi saare pairs dekhne ki zaroorat nahi: har group ko sirf apne 2 sabse bade members chahiye. "Best pair" ko "best 2" me badalna is problem ka mukhya kadam hai.

Hal ka dhaancha, hal jaane se pehle:

```
read the values -> for each value: digit sum s, try it with the best earlier value of group s, update group s -> print the best try, or -1
```

**Digit sums check karne me madadgaar ek tathya.** Ek number aur uska digit sum 9 se divide karne par same remainder chhodte hain. Jaise `51 = 5 · 9 + 6` aur uska digit sum 6 hai; `60 = 6 · 9 + 6` aur uska digit sum bhi 6 hai. To 1 group ke saare coupons ka mod 9 remainder same hai. Ulti baat sach nahi: `15` aur `69` dono remainder 6 chhodte hain, par unke digit sums 6 aur 15 hain, to wo alag groups me hain. To remainder key ki jagah digit sum ko nahi badal sakta. Wo sirf galat nikla digit sum pakad sakta hai: agar `digitsum(x) % 9 != x % 9`, to digit-sum code me bug hai. Debug karte waqt ye ek sasta assertion hai.

### Input ke sawaal

- Kitne coupons? **1 se 2 · 10^5 tak.** 1 coupon ho to koi pair nahi.
- Value kitni badi? **1 se 2 · 10^9 tak.** Ye 32-bit `int` me aati hai (`2,147,483,647` tak), par bas kinaare par.
- Kitne alag digit sums ho sakte hain? Value me zyada se zyada 10 digits hain, aur `2 · 10^9` se neeche sabse bada digit sum `1999999999` ka hai: `82`. Sabse chhota 1 hai. **To zyada se zyada 82 groups hain,** coupons chahe kitne bhi hon.
- Kya values repeat ho sakti hain? **Haan.** Barabar values ke digit sums hamesha barabar hote hain, to 2 barabar coupons hamesha jud sakte hain.

### Output ke sawaal

- Kitne numbers? **1:** best total, ya `-1`.
- `-1` kab aata hai? **Jab har group me sirf 1 coupon ho.** Zyada se zyada 82 groups ke saath, ye sirf `n ≤ 82` par ho sakta hai. `n ≥ 83` par, pigeonhole principle se, kisi group me 2 coupons honge aur jawab kabhi `-1` nahi hoga.
- Ye kitna bada ho sakta hai? `2 · 10^9` ke 2 coupons `4 · 10^9` dete hain. **Ye 32-bit `int` me nahi aata,** chahe har value aati ho. Jod ke liye C++ me `long long` aur Java me `long` use karo.

Ab task pata hai. Chalo hal dhoondhte hain.

## Hal tak pahuncho

Chalo kuch cases haath se karte hain.

**Example 1:** Sample 1, `51 71 17 42 33 60` → `111`.

**Kyun ye example?** Digit-sum-6 group ka best pair 1st aur 6th coupon hai, door-door, beech me usi group ke 2 chhote coupons ke saath. Aur poore me 2 sabse bade coupons (71 aur 60) alag groups me hain, to "2 sabse bade lo" fail hota hai.

**Example 2:** `18 43 125` → `-1`.

**Kyun ye example?** Digit sums 9, 7 aur 8, sab alag. Har group me 1 coupon hai, to koi pair hi nahi. Jo solution jawab 0 se shuru karta hai wo yahan 0 print karta hai.

**Example 3:** `2000000000 1999999999 1100000000 2000000000` → `4000000000`.

**Kyun ye example?** Jawab alag positions par 2 barabar values hain, aur ye `2^31 - 1` se bada hai. Isme `1999999999` bhi hai, digit sum 82 ke saath apne group me akela: agar coupon khud se pair ban sakta, to `2 · 1999999999 = 3999999998` ek candidate ki tarah aata.

**Example 4:** `5 5 14` → `19`.

**Kyun ye example?** Saare 3 ka digit sum 5 hai. 2 barabar values 10 deti hain, par `5 + 14 = 19` behtar hai. Barabar values allowed hain, par wo apne aap best pair nahi hain.

Chalo pehle coupon se shuru karke Example 1 haath se, dheeme tareeke se hal karte hain: har digit sum nikaalo, coupons ko groups me baanto, phir har group ke top 2 lo.

- Digit sums: `51 → 6`, `71 → 8`, `17 → 8`, `42 → 6`, `33 → 6`, `60 → 6`.
- Group 6: `51, 42, 33, 60`. 2 sabse bade 60 aur 51 hain: `111`.
- Group 8: `71, 17`. 2 sabse bade 71 aur 17 hain: `88`.
- 111 aur 88 me best 111 hai.

Ye chalta hai, par ye pehle groups banata hai aur phir unpar dobara chalta hai. Kya hum ise padhte-padhte, 1 pass me kar sakte hain? Chalo coupons par order me chalte hain aur har coupon ke liye poochhte hain, **"isse pehle wale coupons me iska best partner kaun hai?"** Uske group me best pichhla partner bas sabse badi pichhli value hai. To hume har digit sum ke liye sirf ab tak ki sabse badi value yaad rakhni hai:

- `51` (sum 6): group 6 me pehle kuch nahi. Yaad rakho `best[6] = 51`.
- `71` (sum 8): group 8 me kuch nahi. Yaad rakho `best[8] = 71`.
- `17` (sum 8): best partner 71, try `88`. Ab tak jawab 88. `best[8]` 71 hi rehta hai.
- `42` (sum 6): best partner 51, try `93`. Jawab 93. `best[6]` 51 hi rehta hai.
- `33` (sum 6): best partner 51, try `84`. Jawab 93 hi rehta hai.
- `60` (sum 6): best partner 51, try `111`. Jawab 111. Ab `best[6] = 60`.

Jawab 111 hai, 1 pass ke baad.

Observations:

- **Pair sirf 1 group se aa sakta hai.** To sab kuch "har digit sum ke liye" hai: digit sum se keyed map.
- **Har coupon ka best pichhla partner uske group ki sabse badi pichhli value hai.** Koi bhi chhota partner chhota total deta hai.
- **Har pair apne baad wale coupon par try hota hai.** Jab hum best pair ke baad wale coupon par pahunchte hain, uske group ka rakha maximum pehle wale coupon jitna ya usse bada hai, to try utna hi achha ya behtar hai, aur wo ab bhi allowed pair hai.
- **Map chhota rehta hai.** Zyada se zyada 82 keys, `n` chahe kuch bhi ho.

**Pehle ek galat mod.** "Sabse bada total 2 sabse bade coupons se aata hai," koi kehta hai, values sort karta hai aur top 2 jodta hai. Example 1 par ye `71 + 60 = 131` hai. **Par ye galat jawab deta hai!** 71 ka digit sum 8 hai aur 60 ka 6; wo jud nahi sakte. Rule tay karta hai ki kaunse pairs maujood hain, to poore me 2 sabse bade shaayad pair hi na hon. **Seekh: allowed set ke andar maximise karo. Pehle rule ki key se group karo, phir har group ke andar best lo.**

**Doosra galat mod.** 1-pass loop me pehle naye coupon se `best[s]` update karna, aur phir `best[s] + x` try karna natural lagta hai. Example 2 par `18` (sum 9) `best[9] = 18` set karta hai, aur phir `best[9] + 18 = 36` try karta hai. **Par ye galat jawab deta hai!** Output `-1` ki jagah 250 (`125 + 125`) ban jaata hai. Coupon khud se pair ban gaya. **Seekh: jab pichhle items me partner dhoondho, to pehle dekho aur khud ko baad me jodo. Ye is chapter ke har pair-counting loop wala "dekho, phir jodo" order hi hai.**

**Teesra galat mod.** Koi aur har digit sum ke liye **pehla** dekha coupon rakhta hai, ye sochkar ki "mujhe bas koi partner chahiye". `5 14 23 50` par (saare digit sum 5) ye `5` rakhta hai aur `5 + 14`, `5 + 23` aur `5 + 50` try karta hai, to 55 print karta hai. **Par ye galat jawab deta hai!** Jawab `23 + 50 = 73` hai. Best partner sabse bada pichhla hai, pehla nahi. **Seekh: har key ke liye jo rakhte ho wo theek wahi summary honi chahiye jo sawaal ko chahiye. Yahan sawaal "best total" hai, to summary "sabse badi value" hai, aur use har coupon par update hona chahiye.**

### Brute force

Har pair try karo:

```
ans = -1
for i = 0 .. n-1:
    for j = i+1 .. n-1:
        if digitsum(a[i]) == digitsum(a[j]):
            ans = max(ans, a[i] + a[j])
print ans
```

Digit sums pehle ek baar nikaal kar, ye saaf taur par sahi hai: ye alag coupons ka har pair check karta hai aur best allowed total rakhta hai. Ye `-1` se shuru hota hai, to koi allowed pair na ho to `-1`.

Ye kitna dheema hai? `n(n - 1) / 2` pairs, `n = 2 · 10^5` ke liye lagbhag `2 · 10^10`. Sabse tight C++ loop ko bhi iske liye kai seconds chahiye; hamare sabse bade tests par C++ version 1 second ki limit ke saamne 25 seconds se zyada chalta hai. Ye chhote tests ke liye achha checker hai.

Barbaadi kahan hai? Position `j` wale coupon ke liye saare `i < j` par andar ka kaam sirf 1 number ki parwaah karta hai: same digit sum wali sabse badi pichhli value. Har `j` ke liye wo maximum shuru se dobara nikaalna barbaadi hai; use update rakhna har coupon par O(1) ka kharch hai.

### Optimal

Coupons par ek baar chalo, ek hash map `best` ke saath: digit sum → us digit sum wali ab tak ki sabse badi value.

Har coupon `x` ke liye:

1. Uska digit sum `s` nikaalo.
2. Agar `best` me `s` hai, to pair try karo: `ans = max(ans, best[s] + x)`.
3. Phir update karo: `best[s] = max(best[s], x)` (ya bas `x` agar `s` naya hai).

`ans = -1` se shuru karo. Agar koi pair kabhi try nahi hua, to ye `-1` hi rehta hai.

Chalo Sample 1 ko map ke saath chalaate hain:

| coupon `x` | `s` | pehle `best[s]` | try | `ans` | baad me `best[s]` |
|---|---|---|---|---|---|
| 51 | 6 | (koi nahi) | - | -1 | 51 |
| 71 | 8 | (koi nahi) | - | -1 | 71 |
| 17 | 8 | 71 | 88 | 88 | 71 |
| 42 | 6 | 51 | 93 | 93 | 51 |
| 33 | 6 | 51 | 84 | 93 | 51 |
| 60 | 6 | 51 | 111 | 111 | 60 |

Jawab 111 hai.

Aur Example 3, jahan values badi hain: `2000000000` (sum 2) → `best[2] = 2000000000`. `1999999999` (sum 82) → `best[82] = 1999999999`, koi try nahi. `1100000000` (sum 2) → try `3100000000`, ans `3100000000`; `best[2]` `2000000000` hi rehta hai. `2000000000` (sum 2) → try `4000000000`, ans `4000000000`. Dhyaan do ki `1999999999` kabhi khud ke saath try nahi hota, kyunki jab wo current coupon hai, `best[82]` abhi hai hi nahi.

Example 4, `5 5 14`, 2 steps ka order kaam karte dikhata hai. `5` (sum 5): try karne ko kuch nahi, `best[5] = 5`. Doosra `5` (sum 5): try `5 + 5 = 10`, ans 10; `best[5]` 5 hi rehta hai. `14` (sum 5): try `5 + 14 = 19`, ans 19; ab `best[5] = 14`. 2 barabar coupons ek sahi pair the, aur loop ne use paaya, par ek behtar pair baad me aaya.

**Ye sahi kyun hai?** Maan lo `p < q` ek best pair ki positions hain, value `v = a[p] + a[q]` ke saath. Jab loop `q` par pahunchta hai, `best[s]` (common digit sum `s` ke liye) `q` se pehle ki positions par digit sum `s` wali sabse badi value hai, to `best[s] ≥ a[p]`, aur loop `best[s] + a[q] ≥ v` try karta hai. Wo try khud ek allowed pair hai (rakhi value ek alag, pehle ka, same digit sum wala coupon hai), to wo `v` se zyada nahi ho sakta. To `ans` theek `v` tak pahunchta hai. Aur har try allowed pair hai, to `ans` kabhi `v` se upar nahi jaata.

**Map ek array ho sakta hai.** Lesson ne poocha tha ki plain array kab map ko harata hai. Yahan keys digit sums hain, 1 se 82 tak ke poore numbers. To `long long best[83]`, jahan 0 ka matlab "abhi kuch nahi" (har value kam se kam 1 hai), bina kisi hashing ke map ka kaam karta hai. Hamare C aur JavaScript references theek yahi karte hain. C++, Java aur Python references map rakhte hain, kyunki tab wahi code kisi bhi key ke liye chalta hai, jaise digit product ya sorted-digits string, jahan keys chhote numbers nahi hain.

**Ek aur tareeka: har group ke top 2.** Pass ke dauraan pairs try karne ki jagah, har group ki 2 sabse badi values rakho (`first[s] ≥ second[s]`), aur ant me un groups par best `first[s] + second[s]` lo jinme 2 values hain. Ye wahi jawab deta hai. Jab nayi value 2 rakhi values ke beech aati hai to thoda zyada dhyaan chahiye, isiliye "try, phir update" loop chhota hai.

**Ek aur tareeka: key se sort.** Pairs `(digit sum, value)` banao aur unhe sort karo. Ab har group padosiyon ka ek block hai, value ke badhte order me, to group ka best pair uski aakhri 2 entries hain. Sorted list par 1 pass, har entry ko same digit sum wali agli entry se milaakar, jawab de deta hai. Isme sort ke liye O(n log n) lagta hai, map se dheema, par isme hash map ki zaroorat hi nahi aur bina hash map wali language me ye achha plan hai. Ye wahi idea doosre roop me hai: same key wale items ko saath laao, phir sirf ek key ke andar dekho.

**Digit sum nikaalna.** Aam loop hai: `s = 0; while (x > 0) { s += x % 10; x /= 10; }`. Ye har digit par ek baar chalta hai, in values ke liye zyada se zyada 10 baar. Python me ek shortcut hai jab number abhi text hai: token `b"51"` me character codes 53 aur 49 hain, aur kyunki `"0"` 48 hai, `sum(t) - 48 * len(t)` bina kisi division ke `5 + 1 = 6` hai. Hamara Python reference tez rehne ke liye yahi use karta hai.

**C++.**

```cpp
int digitSum(long long x) {
    int s = 0;
    while (x > 0) {
        s += x % 10;
        x /= 10;
    }
    return s;
}
// in main:
unordered_map<int, long long> best;
long long ans = -1;
for (int i = 0; i < n; i++) {
    long long x;
    cin >> x;
    int s = digitSum(x);
    auto it = best.find(s);
    if (it != best.end()) {
        ans = max(ans, it->second + x);
    }
    best[s] = max(best[s], x);
}
```

Check `find` use karta hai, to pehli baar dikha digit sum try nahi hota. Update `best[s] = max(best[s], x)` is baat par tika hai ki nayi key ke liye `best[s]` 0 ke saath banta hai, aur har value kam se kam 1 hai, to `max` `x` chunta hai. `x`, `best` aur `ans` sab `long long` hain, to `it->second + x` 64 bits me nikalta hai.

**Java.**

```java
static int digitSum(long x) {
    int s = 0;
    while (x > 0) {
        s += x % 10;
        x /= 10;
    }
    return s;
}
// in main:
HashMap<Integer, Long> best = new HashMap<>();
long ans = -1;
for (int i = 0; i < n; i++) {
    long x = in.nextLong();
    int s = digitSum(x);
    Long b = best.get(s);
    if (b != null) {
        ans = Math.max(ans, b + x);
    }
    best.put(s, b == null ? x : Math.max(b, x));
}
```

`best.get(s)` naye digit sum ke liye `null` lautaata hai, jo dono baatein batata hai: "abhi koi partner nahi" aur "`x` ko waise hi rakh do". `b + x` ek `Long` aur ek `long` jodta hai, to jod `long` ki tarah nikalta hai. Hum `x` ko jaan-boojh kar `long` padhte hain: agar `x` aur rakhi value dono `int` hote, to `b + x` `int` me nikalta aur `2 · 10^9` ke paas ki 2 values ke liye wrap ho jaata, jo theek hamare ek wrong solution ka bug hai.

## Code likho

Code se pehle sanity checks:

- Kya jawab `-1` se shuru hota hai, aur koi pair try na hone par `-1` print hota hai?
- Kya partner current coupon ke `best` update karne se **pehle** dhoondha jaata hai?
- Kya `best` har digit sum ki **sabse badi** value rakhta hai, har coupon par update hokar?
- Kya pair ka jod 64 bits me nikalta hai?
- Kya digit sum number ke andar ke zeros sambhalta hai (`1100000000` → 2)?
- Kya barabar values ko pair banne diya jaata hai jab wo alag coupons hain?

**Input size ke baare me.** 1 line par `2 · 10^5` tak numbers, to tez padho: C++ me `ios::sync_with_stdio(false)` aur Java me `In` reader. Map me zyada se zyada 82 keys hain, to uski speed mushkil se maayne rakhti hai; digit sums har coupon par zyada se zyada 10 steps lete hain, kul lagbhag `2 · 10^6` steps.

**Brute force se test karo.** `n` 10 tak aur values 100 tak wala stress test "check se pehle update" bug lagbhag turant pakad leta hai, kyunki itni kam values ke saath apne group me akeli value aam hai. 100 tak ki values ke digit sums 1 se 18 hain, to size 1 aur 2 ke groups dono aam hain. "Sabse badi ki jagah pehli value" bug ko aisa group chahiye jahan baad ki value pehli se badi ho aur uske baad teesri value aaye, jo size 10 ke random tests bhi jaldi pakad lete hain. `int` overflow ko `10^9` se upar ki values chahiye, jo chhoti values wala stress test kabhi nahi banata; isiliye hidden tests me jaan-boojh kar `4 · 10^9` ke paas ke pairs hain.

[[code-tabs]]

C++ aur Java code line-dar-line milte hain: `n` padho, phir har coupon ke liye digit sum nikaalo, use uske group ke rakhe best ke saath try karo, aur wo best update karo. Python values ko text tokens ki tarah padhta hai aur digit sum seedha character codes se nikaalta hai. C aur JavaScript map ki jagah 83 slots ka array use karte hain, jahan 0 ka matlab "abhi koi coupon nahi"; JavaScript me har value aur har jod `2^53` se bahut neeche hai, to plain `Number`s sahi rehte hain.

## Jaancho aur seekho

Chalo code ko Sample 1 par chalaate hain. Har coupon ke liye hum uska digit sum, uske group ke best pichhle coupon ke saath try (jab wo ho), aur us group ke best ka update dekhte hain.

[[visual:digit-sum-pair-dry-run]]

Tries 88, 93, 84 aur 111 hain; jawab 111 hai. Map ant me `best[6] = 60` aur `best[8] = 71` rakhta hai.

**Time complexity:** har coupon par 1 digit sum (zyada se zyada `d = 10` steps) aur O(1) map ka kaam, to kul O(n · d): `n = 2 · 10^5` ke liye lagbhag `2 · 10^6` steps, jabki brute force ke liye lagbhag `2 · 10^10` pair checks.

**Space complexity:** O(digit sums ki ginti), zyada se zyada 82 entries, `n` chahe kuch bhi ho. Values ko khud store karne ki bhi zaroorat nahi.

Dilchasp observations:

- **"Group me best pair" matlab "group me best 2".** Ye pairs ke sawaal ko single values ke sawaal me badal deta hai, jise map track kar sakta hai.
- **Best pichhla partner kaafi hai.** Hume kabhi poora group nahi chahiye, sirf uska abhi ka maximum.
- **Key space chhota hai.** Digit sums 1 se 82 tak hain, to map 83 slots ka array ho sakta hai, lesson ka "count array map ko harata hai" wala case.
- **`-1` sirf chhote `n` par hota hai.** Zyada se zyada 82 groups ke saath, 83 coupons me hamesha ek pair hai. Random tests ke liye achha sanity check.
- **Har value `int` me aati hai, jod nahi.** Overflow jodne me chhupa hai, input me nahi.

Humne ise kaise test kiya:

- Brute force ne, har pair try karke, har chhota test check kiya.
- Apne digit-sum class me akeli sabse badi value check se pehle `best` update karna pakadti hai.
- Aise groups jinki values input ke saath badhti hain, sabse badi ki jagah pehli value rakhna pakadte hain.
- `2 · 10^9` ke paas ki values ke pairs `int` jod pakadte hain.
- Saare digit sums alag (`-1`), 1 coupon, aur 2 barabar coupons chhote cases check karte hain.
- `2 · 10^5` coupons O(n²) brute force pakadte hain.

Aam galtiyan:

- Digit sums ko nazarandaaz karke poore me 2 sabse badi values lena.
- Pair try karne se pehle `best[s]` update karna, to coupon khud se pair banta hai.
- Har digit sum ki sabse badi ki jagah pehli ya aakhri value rakhna.
- Jawab 0 se shuru karna aur `-1` ki jagah 0 print karna.
- 2 aisi `int` values jodna jo har ek `2^31` se neeche hain, par jinka jod nahi.

Is chapter ki related problems: `matching-domino-pairs` (signature share karne wale pairs, maximise ki jagah gine hue), `same-route-groups` (nikaali hui key se grouping) aur `three-stall-budget-count` (pichhli values ke map ke saath "jodne se pehle dekho" order).

Interview follow-ups:

- **Agar hume pair ka sabse chhota total chahiye?** Har digit sum ki sabse badi ki jagah sabse chhoti value rakho; baaki loop wahi hai.
- **Agar print karna ho ki kaunse 2 coupons best total dete hain?** Har group ki best value ke saath uski position rakho, aur jab bhi `ans` sudhre, 2 positions yaad rakho.
- **Agar same digit sum wale 3 coupons jud sakte?** Har group ki 3 sabse badi values rakho, aur ant me 3 values wale groups par 3 ka best jod lo.
- **Agar best ki jagah allowed pairs ki ginti chahiye?** Har digit sum ke coupons gino aur har group ke liye `c · (c - 1) / 2` jodo, ya "dekho, phir jodo" counting loop use karo.
- **Agar rule digit product use karta?** Key badal jaati hai, aur wo ab chhoti range nahi (products 9^9 tak jaate hain), to array ki jagah hash map chahiye. Loop wahi rehta hai.
- **Agar har value 10^5 digits tak ki string hoti?** Digit sum seedha text se aata hai, hamare Python trick ki tarah, par ab wo `9 · 10^5` tak ja sakta hai, to map (ya utne size ka array) use karo. 2 bahut badi values compare karne me bhi dhyaan chahiye: lambi string badi hai, aur barabar lambai ki strings letter-dar-letter compare hoti hain. Aisi 2 values ke jod ko big-number addition chahiye, jo har try par O(length) leta hai, to har group ki 2 sabse badi values rakho aur ant me har group par sirf ek baar jodo.

**Revision card:** key = digit sum; `best[s]` = group `s` ki ab tak ki sabse badi value; har `x` ke liye: agar `best[s]` hai to `best[s] + x` try karo, phir `best[s] = max(best[s], x)`; `-1` se shuru karo; O(n · d); zyada se zyada 82 keys, to array chalta hai; 64-bit jod.

**Jab sirf same key wale items pair ban sakte hain, har key ka best item rakho, aur har naye item ko apni jagah lene se pehle apna partner try karne do.**
