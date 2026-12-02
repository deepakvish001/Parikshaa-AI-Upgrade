## Samasya

**`n` card codes `a[1..n]` (har ek 0 se `10^12` tak) aur ek lucky number `k` diye hain, un pairs `i < j` ko gino jinke liye `a[i] + a[j] = k`. Kuch hidden tests is tarah bane hain ki plain C++ hash map bahut dheema ho jaaye.**

```
Input:
6 10
3 7 5 5 7 2

Output:
3
```

3 wala card 7 wale dono cards ke saath pair banata hai, 5 wale 2 cards aapas me pair banate hain, aur 2 wale card ka partner 8 nahi hai. Ye `2 + 1 = 3` pairs hain.

## Samasya samjho

**Ye wahi ginti ka idea hai jo tum pehle se jaante ho.** S3 `pair-sum-count` ne ledger ki wo entries gini thin jo milkar `K` banati hain, aur hashing patterns chapter ke S4 `matching-jersey-pairs` ne barabar pairs ke liye wahi "pehle dekho, phir jodo" loop use kiya tha. Agar wo loop saaf hai, to yahan algorithm 5 lines ka hai. **Twist tests me hai.** Wo 1 khaas, bahut aam code ke khilaaf bane hain, plain `std::unordered_map<long long, int>`, aur use 1 second ki limit ke saamne 10 se 30 seconds tak chalate hain. Ye problem isi ko aate hue dekhne aur aisa map likhne ke baare me hai jise tests tod na sakein.

Program ka dhaancha:

```
read n, k and the codes -> for each card: add the count of earlier partners, then record the card -> print the total
```

### Input ke sawaal

- Kitne cards? **1 se 2 · 10^5 tak.**
- Code kitna bada? **0 se 10^12 tak.** Ye `2^31 - 1` se aage hai, to codes ko 64 bits chahiye.
- `k` kitna bada? **0 se 2 · 10^12 tak,** taaki `10^12` ke 2 codes milkar use bana sakein.
- Kya 2 cards par same code ho sakta hai? **Haan,** aur wo phir bhi 2 alag cards hain.
- Kya code `k` se bada ho sakta hai? **Haan.** Tab uska partner `k - a[i]` negative hai, aur kisi card ka code negative nahi, to uska bas koi partner nahi.

### Output ke sawaal

- Theek kya gina jaata hai? **Positions ke pairs `i < j`,** values ke pairs nahi. 5 wale 3 cards aur `k = 10` 3 pairs dete hain.
- Kya card khud ke saath pair bana sakta hai? **Nahi.** `k / 2` wala akela card pair nahi hai.
- Jawab kitna bada ho sakta hai? Agar har card `k / 2` dikhaye, to har pair ginta hai: `n (n - 1) / 2`. `n = 2 · 10^5` ke liye ye **19999900000** hai, `2^31 - 1` se aage. Jawab ko C++ me `long long` aur Java me `long` chahiye.
- Agar kuch pair na bane? **0 print karo.**

> **Note:** Values ko 64 bits chahiye **aur** jawab ko 64 bits chahiye, 2 alag kaarnon se. Values badi hain kyunki codes bade hain; jawab bada hai kyunki pairs bahut hain, chahe har code chhota ho. 2 · 10^5 cards wala test jinme sab 7 dikhate hain, input me ek bhi bade number ke bina `int` counter ko overflow kar deta hai.

## Hal tak pahuncho

Chalo kuch haath se ginte hain.

**Example 1:** `k = 10`, codes `3 7 5 5 7 2` → `3`.

**Kyun ye example?** Isme ek value pair (3 ke saath 7) hai jisme ek taraf dohraati hai, to 1 card 2 ke saath pair banata hai; ek barabar pair (5 ke saath 5), jo `x = k / 2` wala case hai; aur bina partner ka ek card. Ginti ke niyam ka har hissa ek baar dikhta hai.

**Example 2:** `k = 0`, codes `0 0 0 0` → `6`.

**Kyun ye example?** Har card `k / 2` hai. 4 me se koi bhi 2 cards jeette hain, `4 · 3 / 2 = 6`. Yahi case hai jo `n^2 / 2` ki tarah badhta hai aur poore size par `int` ko overflow karta hai. Ye `k = 0` bhi jaanchta hai.

**Example 3:** `k = 10^12`, codes `500000000000 999999999999 1 500000000000 1000000000000` → `2`.

**Kyun ye example?** Codes `2^31 - 1` se aage hain. 2 aadhe pair banate hain, 999999999999 1 ke saath pair banata hai, aur `10^12` wale card ko 0 chahiye hota, jo wahan nahi hai.

**Example 4:** `k = 5`, codes `10 7 3 2` → `1`.

**Kyun ye example?** 10 aur 7 wale cards partners `-5` aur `-2` dhoondhte hain. Negative key ka map lookup theek hai; use bas kuch nahi milta. Sirf 3 aur 2 pair banate hain.

Chalo Example 1 pehle card se karte hain, ab tak dekhe gaye codes ki notebook `cnt` ke saath:

- Card 1, code 3: partner `10 - 3 = 7`. Abhi koi 7 nahi dekha, pairs = 0. 3 likho: `cnt[3] = 1`.
- Card 2, code 7: partner 3. 3 wala 1 card dekha, pairs = 1. 7 likho.
- Card 3, code 5: partner 5. Abhi koi 5 nahi dekha, pairs = 1. 5 likho: `cnt[5] = 1`.
- Card 4, code 5: partner 5. 5 wala 1 card dekha, pairs = 2. 5 likho: `cnt[5] = 2`.
- Card 5, code 7: partner 3. 3 wala 1 card dekha, pairs = 3. 7 likho: `cnt[7] = 2`.
- Card 6, code 2: partner 8. Koi nahi dekha, pairs = 3.

Observations:

- **Har pair theek ek baar, apne right card `j` par gina jaata hai.** Jab card `j` dekhta hai, map me theek cards `i < j` hote hain. To pair `(i, j)` tab gina jaata hai jab `j` process hota hai, `i` par kabhi nahi, do baar kabhi nahi.
- **Jodne se pehle dekho.** Kyunki card `j` apne lookup ke baad joda jaata hai, wo kabhi khud ko nahi paata. Isse `k / 2` wala case muft me sambhal jaata hai: pehle 5 ko kuch nahi milta, doosre ko 1 milta hai.
- **Har card ki sirf 1 partner value.** Card `j` ke liye partner theek `k - a[j]` hona chahiye. Har card par 1 lookup.

**Pehle ek galat mod.** "Har code gino, phir har code `x` ke liye `cnt[x] · cnt[k - x]` guna karo, aur total aadha karo kyunki har pair dono taraf se dikhta hai." Example 1 par: 3 aur 7 dete hain `1 · 2 + 2 · 1 = 4`, aadha 2, abhi tak sahi. Par 5 deta hai `cnt[5] · cnt[5] = 4`, jo aadha hokar 2 hai, aur sach number 1 hai. Kul `(2 + 2 + 4) / 2 = 4`. **Par ye galat jawab deta hai!** Jawab 3 hai. `x = k / 2` ke liye `cnt[x] · cnt[x]` har card ko khud ke saath pair karta hai aur har asli pair ko do baar ginta hai; sahi number `cnt[x] · (cnt[x] - 1) / 2` hai. **Seekh: jab pair ke 2 hisse ek hi value ho sakte hain, us case ko alag sambhalo, ya wo one-pass loop use karo jo use kabhi milta hi nahi.**

**Doosra galat mod, jis par ye chapter hai.** Plain `unordered_map<long long, int>` ke saath one-pass loop sahi hai. Is problem ke anti tests par ye 9.5 se 30 se zyada seconds chalta hai. **Seekh: algorithm sahi ho sakta hai aur data structure phir bhi tests se haar sakta hai.**

### Brute force

Har pair try karo:

```
ans = 0
for i in 0 .. n-1:
    for j in i+1 .. n-1:
        if a[i] + a[j] == k: ans += 1
```

Ye saaf sahi hai aur ise koi map nahi chahiye. Ye `n (n - 1) / 2` checks karta hai: `n = 2 · 10^5` ke liye lagbhag `2 · 10^10`. Iska hamara C++ version sabse bade random test par 1 second ki limit ke saamne 13.3 seconds leta hai.

### Optimal

Algorithm wahi loop hai jo haath wale run me tha:

```
for each card x:
    ans += cnt[k - x]     (0 if missing)
    cnt[x] += 1
```

O(n) map operations. Poori mushkil ye hai ki "map operation" sach me O(1) hona chahiye.

**Plain map yahan kyun haarta hai.** gcc ki libstdc++ me `std::hash<long long>` number ko hi lautata hai, aur `B` buckets wala `unordered_map` key `x` ko bucket `x mod B` me rakhta hai. `B` ek fixed list ka prime hai. Humne judge ke g++ (13.3, `-O2 -std=c++17`) par keys daalte hue ise print kiya: ye chalta hai `..., 20753, 42043, 85229, 172933, ...`. To jab map me 42044 se 85229 alag codes hote hain, usme theek **85229** buckets hote hain.

Ab is problem ki chaal. Tests **har code ko 85229 ka multiple banate hain, aur `k` ko bhi 85229 ka multiple.** Tab:

- har code `x` `0 mod 85229` hai, to har insert bucket 0 me jaata hai;
- har partner `k - x` bhi `0 mod 85229` hai, to har lookup bhi bucket 0 me jaata hai.

Bucket 0 das hazaaron nodes wali 1 linked list ban jaata hai. Naye code ka insert poori list chalta hai ye jaanchne ke liye ki code naya hai. Lookup use tab tak chalta hai jab tak partner na mil jaaye, ya bilkul ant tak agar partner nahi hai. Har guzarte node ke liye libstdc++ `node key mod 85229` phir se nikaalta hai ye dekhne ke liye ki bucket khatam hua ya nahi, jo ek 64-bit division hai.

Agar sirf codes multiples hote aur `k` nahi, to lookups doosre, khaali bucket me jaate aur tez hote; akele inserts phir bhi dheeme hote. `k - x` ko bhi takraana nuksaan dugna kar deta hai. Hamare 2 anti tests aur aage jaate hain: wo `k` aisa chunte hain ki **koi partner hai hi nahi**. Jawab 0 hai, plain map ko kuch nahi milta, aur har ek lookup haar maanne se pehle poori chain chalta hai.

**Ye kitne steps hain?** anti-2 lo. Jab map 42043 codes tak badhta hai, uske buckets chhote primes hain aur codes phail jaate hain, to wo hissa sasta hai. Code 42044 par table 85229 buckets par switch karti hai aur ab tak ka har code bucket 0 me girta hai. Uske baad bache lagbhag 34000 naye codes me se har ek 2 poori walks karta hai: apne missing partner ka lookup aur insert. Chain 42044 se 76000 nodes tak badhti hai, to ye lagbhag `2 · (76000^2 - 42044^2) / 2 ≈ 4 · 10^9` node visits hain, har ek 64-bit division ke saath. 2000 dohraaye cards ke lookups jodo, aur time 30 seconds se aage chala jaata hai.

Hamare judge par naapa gaya (1 second limit):

| test | cards | alag codes | partners hain? | plain `unordered_map` | splitmix64 map |
|---|---|---|---|---|---|
| anti-1 | 78000 | 76000 | haan, 27790 pairs | 28.4 s | 19 ms |
| anti-2 | 78000 | 76000 | nahi, 0 pairs | 30 s se zyada | 24 ms |
| anti-3 | 60000 | 55000 | haan, 13840 pairs | 9.5 s | 16 ms |
| anti-4 | 70000 | 70000 | nahi, 0 pairs | 24.4 s | 19 ms |

O(n^2) brute force bhi anti-1 ko 1.7 seconds me khatam kar deta hai: hamle me fansa map **har pair try karne se bhi dheema** hai, kyunki chain walk ka har step ek division aur ek cache miss ka padta hai, jabki brute force ek seedha array chalta hai.

> **Note:** Hamare judge par gcc 13 ki libstdc++ ke saath 42044 se 85229 keys ke liye 85229 wo prime hai jo chot pahunchata hai. Ye us library ka fact hai, har judge ka vaada nahi. Bade inputs ke liye usi list ke agle primes (172933, 351061, ...) wahi kaam karte hain, aur doosri libraries doosre tareeke use karti hain. Kabhi tests ko apne buckets mat chunne do.

**C++ me fix: aisa hash jise tests pehle se na jaan sakein.** Key ko splitmix64 se milao aur program shuru hote waqt clock se padha ek offset jodo:

```cpp
struct SplitMixHash {
    static unsigned long long mix(unsigned long long x) {
        x += 0x9e3779b97f4a7c15ULL;
        x = (x ^ (x >> 30)) * 0xbf58476d1ce4e5b9ULL;
        x = (x ^ (x >> 27)) * 0x94d049bb133111ebULL;
        return x ^ (x >> 31);
    }
    size_t operator()(unsigned long long x) const {
        static const unsigned long long OFFSET =
            chrono::steady_clock::now().time_since_epoch().count();
        return mix(x + OFFSET);
    }
};

unordered_map<long long, int, SplitMixHash> cnt;
cnt.reserve(n);
long long ans = 0;
for (int i = 0; i < n; i++) {
    long long x = a[i];
    auto it = cnt.find(k - x);
    ans += (it == cnt.end() ? 0 : it->second);
    cnt[x] += 1;
}
```

**splitmix64 kyun kaam karta hai.** Har round ek bade odd constant se guna karta hai aur upar ke bits ko `x ^ (x >> 30)` se neeche mod deta hai. Kisi bhi input bit ka badlaav output ke lagbhag aadhe bits palat deta hai. To `85229 · c` aur `85229 · (c + 1)`, jo ek niyamit tareeke se alag hain, bina kisi dikhne wale pattern ke nikalte hain, aur `mix(x) mod B` kisi bhi prime `B` ke liye barabar phailta hai. Mixing ke baad 85229 ke multiples random 64-bit numbers jaise dikhte hain, to wo saare buckets par phail jaate hain.

**Offset mix ke andar kyun jaata hai.** splitmix64 public hai. Kaafi sabr ke saath koi aise codes dhoondh sakta hai jinka `mix(x) mod 85229` barabar ho aur uske khilaaf naya anti test bana sakta hai. Mixing ke **baad** value jodna madad nahi karta: `mix(x) + C` aur `mix(y) + C` theek tab takraate hain jab `mix(x)` aur `mix(y)` takraate hain. Offset mixing se **pehle** jodna har run par badal deta hai ki kaunse codes takraayenge, aur offset clock se aata hai, jise test nahi jaan sakta. `reserve(n)` sirf rehashing bachata hai; akela ye bachaav **nahi** hai, kyunki ye bas usi list ka ek aur jaana-maana prime chunta hai.

Dhyan do `cnt.find(k - x)`, `cnt[k - x]` nahi. `operator[]` har missing key ke liye 0 daal deta hai. anti-2 par plain map ke saath ye bucket 0 me 76000 aur zero entries jod deta, sab 85229 ke multiples; achhe hash ke saath bhi ye bina wajah map ka size dugna karta hai.

**C++ me doosra fix: koi hashing nahi.** Codes sort karo aur dono siron se 2 pointers chalo. Agar `a[i] + a[j] < k`, to `i` ko right le jao; agar bada hai, to `j` ko left. Jab ye `k` ke barabar ho, to har sire par barabar codes ki run gino, `run_i · run_j` jodo, aur dono runs chhod do. Agar sum milne par `a[i] == a[j]`, to `i` se `j` tak har card `k / 2` dikhata hai, to un `m` cards ke liye `m (m - 1) / 2` jodo aur ruk jao. Sort ki wajah se ye O(n log n) hai aur is par hamla nahi ho sakta. Hamara C solution theek yahi karta hai.

Example 1 par sorted codes `2 3 5 5 7 7` hain aur `k = 10`. `i` ko 2 par aur `j` ko aakhri 7 par rakh kar shuru karo: `2 + 7 = 9 < 10`, `i` ko aage badhao. Ab `3 + 7 = 10`: left ki run 1 card hai (3), right ki run 2 cards (dono 7), to `1 · 2 = 2` jodo aur dono runs chhodo. Ab `i` aur `j` 5 wale 2 cards par hain: `5 + 5 = 10` aur `a[i] == a[j]`, to unke beech ke `m = 2` cards `2 · 1 / 2 = 1` pair dete hain. Ruko. Total 3 hai, hash map jitna hi.

**Java.** `HashMap<Long, Integer>` in tests se bach jaata hai: iski table ka size 2 ki power hai aur ye hash ko `h ^ (h >>> 16)` se milata hai, to odd prime ke multiples phail jaate hain, aur Java 8 se 8 se zyada entries wala bucket red-black tree ban jaata hai. Hamara Java solution anti tests lagbhag 0.15 seconds me khatam karta hai. Java ki keemat **boxing** hai: har `long` key ek `Long` object banti hai, aur `k - x` ke saath har lookup bhi ek naya `Long` box karta hai.

```java
HashMap<Long, Integer> cnt = new HashMap<>(2 * n);
long ans = 0;
for (int i = 0; i < n; i++) {
    long x = a[i];
    ans += cnt.getOrDefault(k - x, 0);
    cnt.merge(x, 1, Integer::sum);
}
```

`ans` `long` hai. Agar ye `int` hota, to `ans += cnt.getOrDefault(...)` compile ho jaata aur chupchaap wrap hota: 2 · 10^5 cards par jo sab 7 dikhate hain, Java `int` version 19999900000 ki jagah ek negative number print karta hai.

**Python aur JavaScript.** Python `dict` integer ko `x mod (2^61 - 1)` par hash karta hai aur 2 ki power wali table ko upar ke bits ke saath probe karta hai, to ye keys achhe se phailti hain: anti tests par lagbhag 55 ms. Number keys wala JavaScript `Map` bhi yahan tez hai (lagbhag 80 ms). JavaScript numbers doubles hain, jo `2^53` tak har poora number theek rakhte hain; `10^12` tak ke codes, `2 · 10^12` tak `k` aur `2 · 10^10` tak ka jawab sab fit hote hain, to is problem me seedhe Numbers safe hain.

**Yahan "expected O(n)" ka matlab kya hai.** Hash map ka har operation par O(1) is baat ka average hai ki keys buckets me kaise girti hain. Achhe, anjaan hash ke saath wo average **kisi bhi** input ke liye tikta hai, kyunki randomness program me hai, input me nahi. Fixed, jaane-maane hash ke saath average sirf un inputs ke liye tikta hai jo uske khilaaf nahi chune gaye. Reference aur plain map me poora farak yahi hai: wahi algorithm, kaagaz par wahi O(n), aur in tests par 1000 se zyada ka factor.

**Complexity boxes.** Brute force O(n^2) hai. 2 pointers ke saath sorting O(n log n) hai. Achhe hash wala hash map expected O(n) hai. Hamle me fansa plain map practice me O(n^2) hai, aur brute force se ek constant se dheema.

## Code likho

Sanity checks:

- Kya `k`, codes aur `ans` sab 64-bit hain?
- Kya lookup card jodne se **pehle** hota hai, taaki card kabhi khud ke saath pair na bane?
- Kya lookup ek `find` / `getOrDefault` / `get` hai, insert karne wala `operator[]` nahi?
- Kya C++ map ke paas custom hash hai (ya koi hash hi nahi)?
- Kya negative partner `k - x` bezarar hai? Map me wo bas nahi milta; array wale version me wo out-of-bounds index hota, jo map use karne ka ek aur kaaran hai.
- Kya input tez padha jaata hai? 2 · 10^5 tak numbers aate hain.

**Apne map ki ye kamzori kaise jaancho.** `1, 2, 3, ...` daalte hue `bucket_count()` print karo taaki tumhare compiler ki prime list mile. Phir apne size ke prime ke multiples wale codes banao, aur ek `k` jo bhi multiple ho, aur apna program time karo. Yahan ke anti tests aise hi bane; `gen.py` ke upar ka comment primes aur times likhta hai.

**Brute force ke khilaaf bhi test karo.** Anti tests speed jaanchte hain; sahi hone ke liye alag test chahiye. Ek chhota script jo 10 cards tak aur 0 se 5 tak ke codes wale random inputs banaye, tumhara solution aur brute force chalaye, aur pehle farak par ruke, self-pair bug aur "dekhne se pehle jodo" bug kuch hi koshishon me pakad leta hai, kyunki chhote codes `x = k / 2` ko bahut aam bana dete hain. Ye `int` overflow nahi pakdega, kyunki chhote inputs ke jawab chhote hote hain; uske liye jaan-boojh kar bahut se barabar cards wala test chahiye, isiliye hidden tests me aise 2 hain.

**Contest me ise aate hue dekhna.** 3 sawaal: kya key default hash wala integer hai; kya code gcc par C++ hai; kya koi mera code padh kar uske khilaaf tests bana sakta hai, jaise hacking round me? Agar haan, to `SplitMixHash` ki 10 lines jodo. Speed me iski koi keemat nahi: normal tests par reference plain map jitna hi tez hai.

[[code-tabs]]

References plan se milte hain: splitmix64 map ke saath C++, `HashMap<Long, Integer>` ke saath Java, `dict` ke saath Python, `Map` ke saath JavaScript, aur sorting aur 2 pointers ke saath C. Har ek har test par wahi ginti print karta hai aur anti tests 0.2 seconds se kaafi kam me khatam karta hai.

## Jaancho aur seekho

Chalo code ko Sample 1 par chalate hain aur har card ko apna partner dhoondhte, phir map me judte dekhte hain.

[[visual:lucky-pairs-dry-run]]

Pairs cards 2, 4 aur 5 par aate hain: 7 ko 3 milta hai, doosre 5 ko pehla 5 milta hai, aur doosre 7 ko 3 milta hai. Jawab 3 hai.

**Time complexity:** achhe hash ke saath expected O(n), kyunki har card aise map me 1 lookup aur 1 insert karta hai jiski keys phailti hain. Sort aur 2 pointers wala version O(n log n) hai. Anti tests par plain `unordered_map` practice me O(n^2) hai.

**Space complexity:** `d ≤ n` alag codes ke saath map ke liye O(d), aur input ke liye O(n).

Dilchasp observations:

- **Hamla lookups par bhi nishaana lagata hai.** Collision hamla tab sabse tagda hai jab jo keys tum daalte ho aur jo dhoondhte ho, dono bure bucket me girein. Pair-sum loop me test `k` ke through dono ko control karta hai.
- **Chained bucket ke liye miss sabse bura case hai.** Mili hui key walk jaldi rok deti hai; missing key poori chain chalti hai. 0 jawab wale tests sabse zyada chot dete hain.
- **Jawab badi values ke bina overflow hota hai.** Bahut se chhote barabar codes `2^31 - 1` paar karne ke liye kaafi hain.
- **`k / 2` har pair-sum problem ka khaas case hai.** Dekho-phir-jodo ise bina kisi `if` ke sambhalta hai.
- **Brute force hamle me fanse map ko hara sakta hai.** Hashing phaili keys par ek daav hai; jab daav fail hota hai, seedha array scan jeetta hai.

Humne kaise test kiya:

- Brute force ne har chhota test jaancha.
- `k / 2` wale cards (Sample 2, `3 3 3 3 3`, `k = 8` ke saath akela 4) self pairs aur aadhi ki gayi poori ginti pakadte hain.
- `k` se bade codes negative partners jaanchte hain.
- 7 wale 2 · 10^5 cards aur `k = 14`, aur `k = 0` ke saath 2 · 10^5 zeros, 19999900000 pairs dete hain aur `int` counter pakadte hain.
- 85229 ke 60000 se 78000 multiples ke 4 anti tests, `k` bhi multiple, unme se 2 bina kisi partner ke, plain `unordered_map` pakadte hain (9.5 s se 30 s se zyada).
- 2 · 10^5 random chhote codes O(n^2) pair loop pakadte hain (13.3 s).

Aam galtiyan:

- Dushman tests wali problem par plain `unordered_map<long long, int>`.
- C++ me `operator[]` ke saath `cnt[k - x]`, jo har missing partner daal deta hai.
- Card ko dekhne se pehle jodna, jo `k / 2` cards ko khud ke saath pair kar deta hai.
- `cnt[x] · cnt[k - x]` ginna aur aadha karna, jo `x = k / 2` par toot jaata hai.
- `int` jawab.

Interview follow-ups:

- **Agar sawaal `k` ke farak wale pairs maangta?** Partner `x - k` ya `x + k` hai; dono dhoondho, `k = 0` ke liye wahi dhyan rakh kar.
- **Agar saare codes 10^6 se neeche hote?** Tab counts ka array map ko poori tarah hata deta: koi hash nahi, koi hamla nahi. Range ke baahar ke partners bas chhod diye jaate.
- **Agar pairs ginne ki jagah list karne hote?** Output khud 2 · 10^10 pairs rakh sakta tha, to sawaal ko ek limit chahiye hoti; ginti hi O(n) ko mumkin banati hai.
- **3 cards jo milkar `k` banayein?** Har beech wale card ke liye uske left aur right ke pairs gino; ya sort karke har pehle card ke liye 2 pointers use karo, O(n^2). Jo bhi map use karo uspar wahi anti-hash dhyan lagta hai.
- **Agar codes aur `k` 10^18 tak jaate?** `k - x` phir bhi 64 bits me aata hai, kyunki dono `2^63` se neeche hain, par brute force ya 2 pointers me `a[i] + a[j]` `2 · 10^18` tak pahunch sakta hai, jo abhi bhi `2^63 - 1`, lagbhag `9.2 · 10^18`, se neeche hai. Usse aage tum jodne ki jagah `a[i]` ko `k - a[j]` se compare karte, taaki kuch overflow na ho.
- **Kya `std::map` safe chunaav hai?** Haan: har operation hamesha O(log n). Ye achhe hash map se ek constant se dheema hai, par input me kuch bhi ise bura nahi bana sakta.

**Revision card:** `k - x` dhoondho, phir `x` jodo; 64-bit jawab; `find`, `operator[]` nahi; C++ me clock offset ke saath splitmix64 hash, ya sort aur 2 pointers; Java, Python aur JavaScript maps yahan safe hain.

**Sahi algorithm aur pehle se pata hash phir bhi dheema program hai: jab tests keys aur lookups dono chunte hain, to key ka bucket apna raaz banao.**
