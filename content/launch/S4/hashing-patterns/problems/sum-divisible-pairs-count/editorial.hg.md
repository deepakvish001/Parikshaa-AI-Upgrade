## Samasya

**`n` score changes `s[1..n]` (negative ho sakte hain) aur ek number `k` diya hai. Positions ke wo pairs `i < j` gino jinke liye `s[i] + s[j]` `k` ka multiple hai. 0 aur negative multiples bhi gine jaate hain. Ginti 64-bit number ki tarah print karo.**

```
Input:
7 4
3 5 -1 8 4 7 1

Output:
7
```

Wo pairs jinke sum ko `4` divide karta hai: `3 + 5 = 8`, `3 + 1 = 4`, `5 + (-1) = 4`, `5 + 7 = 12`, `-1 + 1 = 0`, `8 + 4 = 12` aur `7 + 1 = 8`. Ye 7 pairs hain. Jaise `3 + (-1) = 2` nahi ginta, aur `3 + 7 = 10` bhi nahi.

## Samasya samjho

Turant code par mat koodo. Pehle pakka karo ki yahan "`k` ka multiple" ka matlab kya hai, kyunki negative numbers ise mushkil banate hain.

Kahaani: Pune ke ek Diwali fair me `n` players me se har ek wheel ghumata hai aur use score change `s[i]` milta hai: points jeete to positive, haare to negative, aur wheel blank par ruka to 0. Organisers har us **2 players ki team** ko prize dete hain jiska total wheel ke poore rounds ke barabar ho, yaani `k` ka multiple. Wo jaanna chahte hain ki kitne prizes taiyaar karne hain.

Statement ko un hisson me todte hain jo maayne rakhte hain:

- **Team 2 alag players ki hoti hai**, positions `i < j`. Koi player khud ke saath team nahi hai, aur team `(i, j)` wahi hai jo `(j, i)`.
- **Shart sum par hai:** `s[i] + s[j]` `k` se divisible hona chahiye. Yaani kisi poore number `t` ke liye `s[i] + s[j] = k · t`.
- **`t` 0 ya negative ho sakta hai.** Total 0 ginta hai (0 = `k · 0`), aur `k = 4` par `-8` bhi.
- **Values negative, 0 ya positive ho sakti hain.** `k` hamesha positive hai.
- **Hum 1 number print karte hain,** teams ki ginti.

Hal ka dhaancha, hal jaanne se pehle:

```
for each player j in order:
    how many earlier players make a good team with j?  -> add that to the answer
    then remember player j for the players after
print the answer
```

Ye lesson wala "pehle gino, phir jodo" walk hai. Poora sawaal ye hai ki har player ke baare me kya yaad rakhein, taaki "kitne pehle wale players `j` me fit hote hain" 1 tez lookup ho.

> **Note:** Jab koi shart 2 elements ko milaati hai, use "`i` ke baare me kuch" aur "`j` ke baare me kuch" me todne ki koshish karo jo match hone chahiye. `k` se divisible hone wale sum ke liye wo "kuch" har value ka **remainder** hai. Jab shart aise toot jaati hai, hash map matches gin sakta hai.

### Input ke baare me sawaal

- Kitne players? **1 se 2 · 10^5 tak.**
- `k` kitna bada? **1 se 10^9 tak.** `k = 1` par har sum `k` ka multiple hai, to har pair ginta hai.
- Score change kitna bada? **-10^9 se 10^9 tak.** Negative values allowed hain, to `%` ke saath saavdhaan rehna hai.
- Kya values repeat ho sakti hain? **Haan.** Kai players ki same value ya same remainder ho sakta hai.

### Output ke baare me sawaal

- Kya jawab 0 ho sakta hai? **Haan,** jab koi 2 players fit na hon.
- Kitna bada ho sakta hai? **`k = 1` par saare `n · (n - 1) / 2` pairs ginte hain.** `n = 2 · 10^5` ke liye ye 19999900000 hai, lagbhag `2 · 10^10`, jo 32-bit `int` (2147483647) me fit nahi hota. Ginti **64-bit honi hi chahiye**.
- Kya sum khud overflow ho sakta hai? **`|s[i] + s[j]|` zyada se zyada 2 · 10^9 hai,** jo 32-bit `int` me bhi fit nahi hota, to agar kabhi 2 values jodo, 64 bits me jodo.

Chhote sawaal, bade asar: negative values badalti hain ki remainder kaise lete hain, 10^9 tak ka `k` remainder se index hone wala array khatam kar deta hai, aur jawab ka size 64 bits maangta hai.

Ab task samajh aa gaya. Chalo hal dhoondhte hain.

## Hal tak pahuncho

Pehle kuch cases haath se karte hain.

**Example 1:** `k = 4`, values `3 5 -1 8 4 7 1` → 7.

**Kyun ye example?** Isme ek negative value hai (`-1`), aisi values jo `k` ke multiples hain (`8` aur `4`), aur aisi values jinke remainders ek doosre ko poora karte hain (`3` aur `1`). Ye "aam" case hai jisme har tarah ki value hai, aur 7 values ke saath hum abhi bhi saare 21 pairs haath se likh sakte hain.

**Example 2:** `k = 1`, values `-5 0 7 2` → 6.

**Kyun ye example?** Har integer 1 ka multiple hai, to saare `4 · 3 / 2 = 6` pairs ginte hain. Yahan har remainder 0 hai. Jo program bhool jaata hai ki remainder 0 remainder 0 ke saath pair banata hai, wo 0 print karta hai.

**Example 3:** `k = 6`, values `3 9 -3 15 6` → 6.

**Kyun ye example?** Values `3, 9, -3, 15` sabka remainder 3 hai, jo 6 ka theek aadha hai, to inme se koi bhi 2 jodkar 6 ka multiple bante hain: ye `4 · 3 / 2 = 6` pairs hain. Value `6` ka remainder 0 hai aur uska koi partner nahi, kyunki wo akeli hai. Dhyan do ki `-3` ka remainder 3 hai, `-3` nahi: `-3 = 6 · (-1) + 3`.

Example 1 par index 0 se shuru karte hain aur seedhe tareeke se har pair jaanchte hain, `(s[i] + s[j]) % 4`:

- `i = 1` (3): 5 ke saath → 8 haan, -1 ke saath → 2 nahi, 8 ke saath → 11 nahi, 4 ke saath → 7 nahi, 7 ke saath → 10 nahi, 1 ke saath → 4 haan. 2 pairs.
- `i = 2` (5): -1 ke saath → 4 haan, 8 ke saath → 13 nahi, 4 ke saath → 9 nahi, 7 ke saath → 12 haan, 1 ke saath → 6 nahi. 2 pairs.
- `i = 3` (-1): 8 ke saath → 7 nahi, 4 ke saath → 3 nahi, 7 ke saath → 6 nahi, 1 ke saath → 0 haan. 1 pair.
- `i = 4` (8): 4 ke saath → 12 haan, 7 ke saath → 15 nahi, 1 ke saath → 9 nahi. 1 pair.
- `i = 5` (4): 7 ke saath → 11 nahi, 1 ke saath → 5 nahi. 0 pairs.
- `i = 6` (7): 1 ke saath → 8 haan. 1 pair.

Total `2 + 2 + 1 + 1 + 0 + 1 = 7`. Yahi brute force hai: saare pairs par 2 loops.

Ab values ki jagah remainders dekho. 4 ke modulo me values `3 5 -1 8 4 7 1` ke remainders `3 1 3 0 0 3 1` hain. 7 achhe pairs phir se dekho: wo hamesha remainder 3 ke saath remainder 1 hain, ya remainder 0 ke saath remainder 0. Kabhi kuch aur nahi.

Observations:

- **Sirf remainders maayne rakhte hain.** `s[i] + s[j]` `k` se tabhi divisible hai jab `(r_i + r_j)` `k` se divisible ho, jahan `r` `0..k-1` me remainder hai. Kisi value me `k` ka multiple jodne se ye kabhi nahi badalta ki sum `k` se divisible hai ya nahi.
- **Remainders 0 aur `k - 1` ke beech hain, to `r_i + r_j` 0 aur `2k - 2` ke beech hai.** Us range me `k` ke multiples sirf 0 aur `k` hain. To achhe pair me **`r_i + r_j = 0`** (dono 0) ya **`r_i + r_j = k`** hota hai.
- **To har remainder `r` ka theek 1 partner remainder hai:** `r > 0` par `k - r`, aur `r = 0` par `0`. Dono cases ek hi formula hain **`need = (k - r) % k`**.
- **Remainder ka partner wo khud ho sakta hai:** `r = 0` hamesha, aur `k` even ho to `r = k / 2`. Aise players apne hi remainder wale players ke saath pair banate hain.
- **`k` 10^9 ho sakta hai,** to remainders bade numbers ho sakte hain; hume remainder se count ka map chahiye, size `k` ka array nahi.

Example 1 ke pairs par doosra observation jaanchte hain. `5 + 7 = 12`: remainders 1 aur 3 jodkar 4 bante hain, jo `k` hai. `8 + 4 = 12`: remainders 0 aur 0 jodkar 0 bante hain. Aur ek fail hone wala pair, `3 + (-1) = 2`: remainders 3 aur 3 jodkar 6 bante hain, jo `k` aur `2k` ke beech hai par `k` nahi, to ye 4 ka multiple nahi.

Ye is chapter ki pehli samasya wala complement idea hai, values se remainders par le jaaya gaya. Wahan `w` ka partner `T - w` tha; yahan remainder `r` ka partner `(k - r) % k` hai.

### Brute force

```
pairs = 0
for i = 1 to n:
    for j = i + 1 to n:
        if (s[i] + s[j]) % k == 0: pairs = pairs + 1
print pairs
```

Saaf taur par sahi: har pair ek baar dekha jaata hai, aur test khud definition hai. Dhyan do ki C++ aur Java me negative sums ke saath bhi `(s[i] + s[j]) % k == 0` sahi hai: wahan bhi `-8 % 4` `0` hai. Negative `%` ki pareshani tabhi aati hai jab hum remainder ko **key** ki tarah use karte hain, jaise hum dekhenge.

Kitna dheema hai? Ye hamesha `n · (n - 1) / 2` pairs test karta hai. `n = 2 · 10^5` ke liye ye lagbhag **2 · 10^10 tests** hain, har ek me ek jod aur ek division. Division processor ke sabse dheeme seedhe operations me se ek hai. 10^9 operations per second par bhi ye 20 second ya zyada leta, aur C++ ki seema 1 second hai. `n = 2 · 10^5` wale hamare tests is brute force ko seema se bahut aage chalaate hain, to ye TLE hai. Chhote tests par ye perfect checker hai, aur yahi hamara `brute.py` hai.

> **Note:** Time ka andaaza lagate waqt mehnge operations alag gino. 2 · 10^10 jod hi bahut dheeme hote; 2 · 10^10 divisions aur bure hain, kyunki 64-bit division jod se kai guna zyada samay leta hai.

### Optimal

Observations plan dete hain. Players par order me chalo, map `cnt[r]` ke saath = kitne **pehle wale** players ka remainder `r` hai. Player `j` ke liye:

```
r    = remainder of s[j], in 0..k-1
need = (k - r) % k                 // the partner remainder
pairs = pairs + cnt[need]          // every earlier player with that remainder is a good team
cnt[r] = cnt[r] + 1                // now player j is an earlier player for the rest
```

Pehle gino, phir khud ko jodo: isse koi player khud ke saath pair nahi banata, aur har pair ek baar gina jaata hai, apne baad wale player par. Ye theek self-partner remainders 0 aur `k / 2` ke liye maayne rakhta hai: `r = 0` wala player `j` `need = 0` dhoondhta hai, aur use khud ko nahi paana chahiye.

`k = 4` ke saath Example 1 chalate hain. Values `3 5 -1 8 4 7 1`.

- `j = 1`, value 3: `r = 3`, `need = 1`. `cnt[1] = 0`, pairs 0. Phir `cnt = {3: 1}`.
- `j = 2`, value 5: `r = 1`, `need = 3`. `cnt[3] = 1`, pairs 1. Phir `cnt = {3: 1, 1: 1}`.
- `j = 3`, value -1: `r = 3`, `need = 1`. `cnt[1] = 1`, pairs 2. Phir `cnt = {3: 2, 1: 1}`.
- `j = 4`, value 8: `r = 0`, `need = 0`. `cnt[0] = 0`, pairs 2. Phir `cnt[0] = 1`.
- `j = 5`, value 4: `r = 0`, `need = 0`. `cnt[0] = 1`, pairs 3. Phir `cnt[0] = 2`.
- `j = 6`, value 7: `r = 3`, `need = 1`. `cnt[1] = 1`, pairs 4. Phir `cnt[3] = 3`.
- `j = 7`, value 1: `r = 1`, `need = 3`. `cnt[3] = 3`, pairs 7. Phir `cnt[1] = 2`.

Hum 7 print karte hain, haath ke 21 tests jitna hi, 7 map lookups ke saath.

Example 3 aadha remainder dikhata hai. `k = 6`, values `3 9 -3 15 6`, remainders `3 3 3 3 0`. `r = 3` ke liye partner `(6 - 3) % 6 = 3` hai, wo khud. Walk 4 teenon ke liye `0, 1, 2, 3` jodta hai, jo 6 hai, aur aakhir wala 6 (remainder 0) `cnt[0] = 0` paata hai. Total 6. Kyunki hum jodne se pehle ginte hain, pehla 3 khud ke saath pair nahi banata.

**Ye sahi kyun hai?** Koi bhi pair `i < j` lo. Uska sum `k` se tabhi divisible hai jab `r_i = need_j` ho, upar ke observations se. Jab walk `j` par pahunchta hai, player `i` pehle se `cnt[r_i]` me hai, to pair step `j` par jud jaata hai, ek baar. Wo step `i` par nahi judta, kyunki `j` abhi map me nahi hai. Koi player khud se match nahi hota, kyunki `cnt` badhne se pehle padha jaata hai. To total theek achhe pairs ki ginti hai.

**Negative numbers ke remainders lena.**

Ye is samasya ka jaal hai. C++ aur Java me `%` operator left side ka sign rakhta hai: **`-1 % 4` `-1` hai**, 3 nahi. Python alag hai: `-1 % 4` 3 hai. Ganit me -1 ka modulo 4 remainder 3 hai, kyunki `-1 = 4 · (-1) + 3`.

Ye kyun maayne rakhta hai? Kyunki hum remainder ko map key ki tarah use karte hain. C++ me seedhe `r = s % k` ke saath Example 1 dekho:

- Value `-1` ko `r = -1` milta hai aur wo key `-1` ke neeche store hoti hai.
- Baad me value `1` (remainder 1) apna partner remainder 3 dhoondhti hai. Use 3 ke neeche store 2 players milte hain (values 3 aur 7), par value `-1` nahi, jo `-1` ke neeche baithi hai.
- To pair `-1 + 1 = 0`, ek bilkul achhi team, kho jaata hai. Program 6 print karta hai. **Lekin ye galat jawab hai!** Sahi jawab 7 hai.

Fix hai har remainder ko `0..k-1` me laana:

- C++: `r = ((s % k) + k) % k`. Pehla `%` `-(k-1)..k-1` me value deta hai, `k` jodne se wo positive banti hai, aur doosra `%` `k..2k-1` ko wapas neeche laata hai.
- Java: `r = Math.floorMod(s, k)`, jo theek yahi karta hai.
- Python: `r = s % k` pehle se sahi hai.
- JavaScript: C++ ki tarah `%` sign rakhta hai, to `((s % k) + k) % k` use karo.

Seekh: remainder ko index ya key ki tarah use karne se pehle pakka karo ki wo `0..k-1` me hai. Ise 1 negative value par haath se jaancho.

> **Note:** Yahan `((s % k) + k) % k` 64 bits me surakshit hai, kyunki `|s % k| < k ≤ 10^9`, to jod 2 · 10^9 se kam hai. Agar `k` sabse badi 64-bit value ke paas ho sakta, to jod khud overflow kar sakta tha; tab branch use karo: `r = s % k; if (r < 0) r += k;`.

**Baaki lalchaane wale galat raaste.**

**0 ka partner.** Bahut log partner remainder `k - r` likhte hain. Ye `r = 1..k-1` ke liye sahi hai, par `r = 0` par ye `k` deta hai, aur koi remainder kabhi `k` nahi hota. To `k` ke 2 multiples kabhi pair nahi bante. Example 1 me team `8 + 4 = 12` kho jaati hai aur program 6 print karta hai; Example 2 me, jahan har remainder 0 hai, ye 6 ki jagah 0 print karta hai. Fix hai `(k - r) % k`, ya 0 ke liye special case. Seekh: formula ko range ke dono siron par jaancho, `r = 0` aur `r = k - 1`.

**Jodo, phir gino.** Agar tum `cnt[need]` padhne se pehle `cnt[r]` badhate ho, to wo player jiska remainder apna hi partner hai (0, ya `k / 2`) khud ke saath pair banata hai. Example 3 par ye 6 ki jagah `1 + 2 + 3 + 4 + 1 = 11` deta hai. Ye wahi galti hai jo `matching-jersey-pairs` me thi, aur fix bhi wahi.

**Counts ka array.** "Remainders chhote numbers hain, to `cnt[0..k-1]` ko array ki tarah use karo." Jab `k` chhota ho, maan lo 10^6 tak, to ye sabse tez choice hai. Par yahan `k` 10^9 ho sakta hai, aur 10^9 counts ke array ko 4 GB chahiye, 256 MB ki seema se kahin zyada. Program input padhne se pehle hi crash hota hai ya maara jaata hai. Lesson ki seekh: keys chhoti aur ghani hon to array, badi ho sakti hon to map. Zyada se zyada `n` alag remainders hi kabhi aate hain, to zyada se zyada 2 · 10^5 keys wala map kaafi hai.

**32-bit ginti.** `k = 1` aur `n = 2 · 10^5` ke saath jawab 19999900000 hai. `int` ghoom jaata hai. Total ke liye `long long` ya `long` use karo. Ek akela count `cnt[r]` zyada se zyada `n` hai aur `int` me fit hota hai, to sirf total ko 64 bits chahiye.

**C++: `0..k-1` me remainders, ek map, aur 64-bit total.**

```cpp
unordered_map<long long, int> cnt;
cnt.reserve(2 * n + 1);
long long pairs = 0;
for (int j = 0; j < n; j++) {
    long long r = ((s[j] % k) + k) % k;
    long long need = (k - r) % k;
    auto it = cnt.find(need);
    if (it != cnt.end()) pairs += it->second;
    cnt[r]++;
}
cout << pairs << "\n";
```

`reserve(2 * n + 1)` walk se pehle saari keys ki jagah bana deta hai, to badhte waqt table kabhi dobara nahi banti. Hum `need` ko `find` se dhoondhte hain, to missing key koi khaali entry nahi banati.

**Java: wahi `Math.floorMod` ke saath.**

```java
HashMap<Long, Integer> cnt = new HashMap<>(2 * n + 1);
long pairs = 0;
for (int j = 0; j < n; j++) {
    long r = Math.floorMod(s[j], k);
    long need = (k - r) % k;
    pairs += cnt.getOrDefault(need, 0);
    cnt.merge(r, 1, Integer::sum);
}
System.out.println(pairs);
```

`Math.floorMod(s, k)` `k` ke sign wali value deta hai, to yahan hamesha `0..k-1`. Key type `Long` hai, aur `r` aur `need` `long` hain, to lookups match karte hain. `n = 2 · 10^5` ke saath `HashMap` zyada se zyada 4 · 10^5 operations karta hai, boxing ke saath bhi 2-second ki seema ke kaafi andar.

Bina hashing ka ek tareeka bhi hai, jo hamara C program use karta hai, kyunki C ki library me map nahi hai: har value ko uske remainder me badlo, remainders sort karo, aur gino. Remainder-0 ka run apne andar pair banata hai. Phir baaki ke dono siron se 2 pointers andar chalte hain: agar 2 remainders jodkar `k` se kam hain, to left wala har bache partner ke liye chhota hai, use right badhao; agar `k` se zyada, to right wale ko left laao; agar theek `k`, to 2 run lengths ko multiply karo, ya agar dono sire same remainder `k / 2` hain, to us run ke andar pairs gino. Ye O(n log n) hai, aur two-pointers chapter ka achha istemaal hai, par map chhota hai aur yahan wahi pattern chahiye.

Teesra tareeka frequencies se ginta hai, `matching-jersey-pairs` ke Tareeka 1 jaisa. Maan lo `f[r]` remainder `r` wale players ki ginti hai. Remainder 0 wale apas me pair banate hain: `f[0] · (f[0] - 1) / 2`. Agar `k` even hai, to remainder `k / 2` ke liye bhi yahi. Har doosra remainder `r` jisme `r < k - r` hai, remainder `k - r` ke saath pair banata hai, `f[r] · f[k - r]` teams deta hai, aur hum remainders ke har aise pair ko sirf `r < k - r` dekh kar ek baar lete hain. Ye sahi hai, par isme 3 cases hain jahan count-first walk me ek bhi nahi, aur har case bug ki ek jagah hai.

## Code likho

Submit karne se pehle sanity checks:

- Kya har remainder `0..k-1` me hai, negative values ke liye bhi?
- Kya partner remainder `(k - r) % k` hai, taaki 0 0 ke saath pair bane?
- Kya tum `cnt[r]` badhane se pehle `cnt[need]` padhte ho?
- Kya total 64-bit hai?
- Kya `cnt` ek map hai, size `k` ka array nahi?

[[code-tabs]]

Saare 5 programs pehle `0..k-1` me remainder lete hain. Python, C++, Java aur JavaScript phir hash map ke saath count-first walk karte hain. C program remainders sort karta hai aur 2 pointers se ginta hai, jaise upar bataya. JavaScript numbers 2^53 tak exact hain, lagbhag 9 · 10^15, to remainders aur jawab dono surakshit hain.

## Jaancho aur seekho

Example 1 par code chalao aur dekho har player apna partner remainder kaise dhoondhta hai.

[[visual:remainder-dry-run]]

Har step value, `0..3` me uska remainder, partner remainder, aur kitne pehle wale players ka wo remainder hai, dikhata hai. Value `-1` remainder 3 ke neeche store hoti hai, to aakhri value, 1, 3 partners paati hai: 3, -1 aur 7.

**Time complexity:** average O(n). Har player 1 remainder, 1 lookup aur 1 update leta hai. `n = 2 · 10^5` ke liye ye lagbhag 4 · 10^5 map operations hain, jabki brute force lagbhag 2 · 10^10 jod aur divisions karta hai. Sort-aur-2-pointers wala version O(n log n) hai.

**Space complexity:** map ke liye O(n): har alag remainder ki zyada se zyada 1 key, aur zyada se zyada `n` remainders aate hain, chahe `k` 10^9 ho.

Dilchasp observations:

- **Sum ki divisibility sirf remainders par tiki hai.** Pehle har value ko uske remainder se badlo.
- **Har remainder ka theek 1 partner hai, `(k - r) % k`.** Ye pair ki shart ko lookup bana deta hai, fixed sum ke `T - x` ki tarah.
- **2 remainders apne hi partner hain:** 0 hamesha, aur `k` even ho to `k / 2`. Count-first unhe bina special case ke sambhaalta hai.
- **Negative `%` language ki ek detail hai jo galat jawab ban jaati hai** jaise hi remainder key banta hai.
- **`k` ka size array ya map tay karta hai.** Alag keys ki ginti zyada se zyada `n` hai, `k` chahe jo ho.

Humne kaise test kiya:

- Brute force ne, jo har pair ko khud sum se test karta hai, har chhota test jaancha.
- Negative values wale tests, aur values ke saath unke negatives mile tests, key ki tarah use hua negative remainder pakadte hain.
- Jin tests me har value `k` ka multiple hai, `k = 1` samet, wo `r = 0` ke liye partner `k - r` pakadte hain.
- Jin tests me har value ka remainder `k / 2` hai, wo self-partner case aur "jodo, phir gino" jaanchte hain.
- `k = 1` ya saare `k` ke multiples aur `n = 2 · 10^5` wale tests jawab lagbhag 2 · 10^10 banate hain aur 32-bit counter pakadte hain.
- 10^9 tak ke `k` wale tests size `k` ka array khatam karte hain.
- `n = 2 · 10^5` wale tests C++ brute force ko, lagbhag 2 · 10^10 pair tests, 1 second se bahut aage chalaate hain.

Aam galtiyan:

- C++, Java ya JavaScript me `s % k` ko key banana, jahan wo negative ho sakta hai.
- Partner ko `k - r` likhna aur `k` ke multiples ke pairs chhodna.
- Count padhne se pehle badhana.
- `int` total.
- `k` 10^9 ho sakta ho tab size `k` ka array.
- Kisi check me 2 values ko 32-bit `int` me jodna: `10^9 + 10^9` hi overflow ho jaata hai.

Is chapter ki related samasyaein: `tiffin-pair-earliest` (`w` ka partner `T - w` hai, values par wahi lookup), `matching-jersey-pairs` (barabar values par count-first), aur `xor-partner-pairs` (`a` ka partner `a XOR x` hai, doosre partner niyam ke saath wahi walk).

Interview follow-ups:

- **Agar difference `s[i] - s[j]` `k` ka multiple hona chahiye?** Tab 2 remainders **barabar** hone chahiye, to ye remainders par `matching-jersey-pairs` ban jaata hai.
- **Agar `k` chhota ho, maan lo zyada se zyada 10^5?** Map ki jagah array `cnt[0..k-1]` use karo. Wahi walk, practice me tez.
- **Agar `k` se divisible sum wale triples chahiye?** Remainders ke saath, aakhri element `j` fix karo aur wo pairs `i1 < i2 < j` gino jinke remainders jodkar `(k - r_j) % k` bante hain. Iske liye remainder ke hisaab se pairs ke counts chahiye, jo `k` chhota ho to O(n · k) hai, warna alag idea.
- **Agar sawaal un subarrays ka ho jinka sum `k` se divisible hai?** Tab prefix sums lo, aur **barabar** remainders wale prefixes ke pairs gino. Ye prefix remainders par wahi map hai, aur is chapter ke ideas ka ek classic follow-up.
- **Agar values stream me aayein aur har ek ke baad ginti batani ho?** Walk pehle se yahi karta hai: har step ke baad `pairs` print karo.

**Revision card:** `r = s mod k` `0..k-1` me (`((s % k) + k) % k` ya `Math.floorMod`); `need = (k - r) % k`; `pairs += cnt[need]`, phir `cnt[r]++`. Map, array nahi (k 10^9 tak). 64-bit total. Jaal: negative `%`, 0 ke liye partner `k - r`, gino se pehle jodna, int total, O(n^2) pairs.

**Sum `k` se tab divisible hai jab remainders ek doosre ko poora karein: har value ko `0..k-1` ke remainder me badlo, uska partner dhoondho, aur jodne se pehle gino.**
