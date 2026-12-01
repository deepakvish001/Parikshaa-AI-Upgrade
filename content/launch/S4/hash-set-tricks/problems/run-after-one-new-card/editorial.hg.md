## Samasya

**`n` card numbers diye hain (kisi bhi order me, repeats ke saath), tum zyada se zyada 1 naya number jod sakte ho. Uske baad lagataar numbers `k, k + 1, ..., k + m - 1` ki sabse lambi chain ki length print karo jisme saare numbers maujood hon.**

```
Input:
8
4 1 8 2 9 10 6 2

Output:
5
```

Maujood numbers 1, 2, 4, 6, 8, 9, 10 hain. Card 7 khareedne se 6, 7, 8, 9, 10 length 5 ki chain ban jaati hai. Koi aur akela card isse behtar nahi karta.

## Samasya samjho

Chalo dheere chalte hain aur theek se kehte hain ki chain kya hai, kyunki poori problem isi par tiki hai.

- **Chain** numbers ka aisa hissa hai jisme koi chhed nahi: 8, 9, 10 length 3 ki chain hai.
- **Input ka order maayne nahi rakhta.** Cards biscuit packets se kisi bhi order me nikalte hain. Chain is baare me hai ki kaunse numbers maujood hain, list me kahan khade hain is baare me nahi.
- **Repeats do baar nahi ginte.** 7 wale teen cards abhi bhi ek number 7 hain. Akele 7 ki chain ki length 1 hai, chahe Ishaan ke paas uska 1 card ho ya 5.
- **Naya card 1 se upar koi bhi poora number ho sakta hai.** Wo kisi chhed ke andar ho sakta hai, kisi chain ke theek baad, ya 10^9 se bada bhi.

To input asal me numbers ka ek **set** hai. Repeats wali list bas wo tareeka hai jisse ye hum tak pahunchta hai.

Ab, 1 naya card kya kar sakta hai? Sirf 3 tarah ki khareed hai:

1. **Ek number jo pehle se hai.** Kuch nahi badalta. Ye bekaar hai, bas ye dikhata hai ki "zyada se zyada 1" me "kuch kaam ka na khareedna" bhi shaamil hai.
2. **Kisi chain ke theek bagal ka number**, jiske doosri taraf kuch nahi. Chain 1 se badh jaati hai.
3. **Ek number jo theek 1 number ka chhed bharta hai** 2 chains ke beech. 2 chains aur naya card milkar 1 chain ban jaate hain. Agar baayin chain me `L` numbers hain aur daayin me `R`, to judi hui chain me `L + 1 + R` hain.

Sabse door ka number length 1 ki chain banata hai, jo case 2 ko kabhi nahi harata.

Ye raha Sample 1 number line par, maujood number ke liye `#` aur chhed ke liye `.`:

```
number : 1 2 3 4 5 6 7 8 9 10
present: # # . # . # . # # #
```

Chains `1-2`, `4`, `6` aur `8-10` hain. Har chhed ki chaudaai 1 hai, to har padosi joda judd sakta hai. Jod dete hain `2 + 1 + 1 = 4` (3 khareedo), `1 + 1 + 1 = 3` (5 khareedo) aur `1 + 1 + 3 = 5` (7 khareedo). Sabse achha 5 hai.

> **Note:** Code se pehle interviewer se poochho ki dohraaye hue value ka matlab kya hai. Yahan statement saaf kehta hai: repeat chain ko lamba nahi karta. Is problem ke bahut se galat jawab us code se aate hain jo 2, 2, 3 ko 3 ki chain maanta hai.

Hal ka dhaancha, hal jaane se pehle:

```
read n and the numbers -> put them in a set -> find every chain once -> try "extend" and "join" for each chain -> print the best
```

### Input ke sawaal

- Kitne cards? **1 se 2 · 10^5 tak.**
- Number kitna bada? **1 se 10^9 tak.** To number se indexed saada array (ek "presence array") size 10^9 ka banana sawaal se baahar hai; isiliye humein set chahiye.
- Kya numbers dohra sakte hain? **Haan,** aur tests me ek number das hazaaron baar aa sakta hai.
- Kya list sorted hai? **Nahi.** Koi bhi order.

### Output ke sawaal

- Kya print hota hai? **1 integer, ek length.**
- Ye kitna chhota ho sakta hai? **2.** Kam se kam 1 card hai, to kam se kam 1 chain, aur uske theek baad wala card use 1 lamba kar deta hai.
- Kitna bada ho sakta hai? **Zyada se zyada `n + 1`:** saare `n` cards alag hain aur 1 chain banate hain, aur naya card use badhaata hai. Ye zyada se zyada 200001 hai, to `int` kaafi hai. Numbers khud `10^9 + 2` se neeche rehte hain, jo 32-bit `int` me bhi aate hain, phir bhi hum C++ aur Java me unhe 64-bit me rakhte hain, kyunki unpar `x + 1` aur `x - 2` nikalte hain aur 64-bit key ki koi keemat nahi.

Ab task pata hai. Chalo hal dhoondhte hain.

## Hal tak pahuncho

Chalo pehle kuch chhote cases haath se karte hain.

**Example 1:** Sample 1, `4 1 8 2 9 10 6 2` → `5`.

**Kyun ye example?** Isme ek repeat hai (2 do baar), length 1 aur 3 ki chains hain, aur har chain ke baad 1 chaudaai ka chhed hai. 3 alag jod mumkin hain, aur wo 3 alag lengths dete hain, to humein unhe compare karke sabse bada rakhna hai. Akele sabse lambi chain ko badhaana sirf `3 + 1 = 4` deta hai, to ye ye bhi dikhata hai ki "longest + 1" kaafi nahi.

**Example 2:** `7 7 7 7 7` → `2`.

**Kyun ye example?** Har card same hai. Akeli chain `7` hai, length 1, aur jawab 2 hai. Jo hal alag numbers ki jagah cards ginta hai wo yahan 5 ya 6 deta hai.

**Example 3:** `10 11 12 15 16 17` → `4`.

**Kyun ye example?** 2 chains `10-12` aur `15-17` judne layak lagti hain, par unke beech ke chhed me 2 numbers hain, 13 aur 14. 1 card unme se sirf 1 bharta hai. To hum jod nahi sakte, aur sabse achha `3 + 1 = 4` hai. Jo hal padosi chains ke har jode ko jodta hai wo 7 print karta hai.

**Example 4:** `1 2 2 2 3 5 6` → `6`.

**Kyun ye example?** Repeats chain `1-3` ke andar baithe hain. Sort karne ke baad list `1 2 2 2 3 5 6` hai, aur laaparwah scan `2 → 2` ka step dekhkar sochta hai ki chain toot gayi. Asli chains `1-3` aur `5-6` hain, akele chhed 4 ke saath, to jod `3 + 1 + 2 = 6` deta hai.

Chalo Example 1 haath se karte hain, dheere, usi tarah jaise baad me code se karwayenge.

Set `{1, 2, 4, 6, 8, 9, 10}` hai. Har number ko dekho aur poochho "kya isse theek neeche wala number missing hai?":

- 1: kya 0 hai? Nahi. To 1 ek chain **shuru** karta hai. Upar chalo: 2 hai, 3 nahi. Chain `1-2`, length 2.
- 2: kya 1 hai? Haan. To 2 ek pehle shuru hui chain ke andar hai. Chhod do.
- 4: kya 3 hai? Nahi. Start. Upar chalo: 5 nahi hai. Chain `4`, length 1.
- 6: kya 5 hai? Nahi. Start. 7 nahi hai. Chain `6`, length 1.
- 8: kya 7 hai? Nahi. Start. 9 haan, 10 haan, 11 nahi. Chain `8-10`, length 3.
- 9 aur 10: neeche wala number hai. Chhod do.

Ab har chain ke liye, jo `x` par shuru hoti hai aur length `len` hai:

- `1-2`: badhaana 3 deta hai. Kya koi chain `1 - 2 = -1` par khatam hoti hai? Nahi.
- `4`: badhaana 2 deta hai. Koi chain `4 - 2 = 2` par khatam hoti hai? Haan, `1-2`, length 2. Jod: `2 + 1 + 1 = 4`.
- `6`: badhaana 2 deta hai. Koi chain 4 par khatam? Haan, `4`, length 1. Jod: `1 + 1 + 1 = 3`.
- `8-10`: badhaana 4 deta hai. Koi chain 6 par khatam? Haan, length 1. Jod: `1 + 1 + 3 = 5`.

Sabse achha 5 hai.

Observations:

- **Chain apne pehle number se milti hai.** `x` pehla number tabhi hai jab `x - 1` missing ho. Har chain ka theek 1 pehla number hai.
- **Jod sirf 2 baayen dekhta hai.** `x` par shuru hone wali chain baayin chain se sirf chhed `x - 1` ke zariye judd sakti hai, aur tabhi jab `x - 2` maujood ho, yaani koi chain `x - 2` par khatam hoti hai.
- **Humein tez "kya ye hai?" chahiye.** Upar ka har step isi tarah ka sawaal hai: kya `x - 1` hai, kya `y + 1` hai, kya koi chain `x - 2` par khatam hoti hai. Hash set har ek ka jawab average O(1) me deta hai.
- **Set me repeats bekhatar hain.** Insert karte hi wo gayab ho jaate hain.

**Pehle ek galat mod.** Is problem se pehle ke lesson ne "sabse lambi chain" set se hal ki thi, to haath likh deta hai: sabse lambi chain dhoondho, usme 1 jodkar print karo. Example 1 par ye `3 + 1 = 4` deta hai. **Par ye galat jawab deta hai!** Jawab 5 hai, chhoti chain `6` ko `8-10` se jodne se. Yahan sabse achha jawab sabse lambi chain use karta hai, par apni extra length ek chhote padosi se laata hai, aur "seedha" plan padosiyon ko kabhi dekhta hi nahi. **Seekh: jab badlaav 2 tukdon ko jod sakta hai, to tukdon ke jode dekho, sirf sabse bada tukda nahi.**

**Doosra galat mod.** Koi sort karta hai, sorted list ko chains me kaatta hai, aur har chain ko usse pichhli chain se jod deta hai: `previous + 1 + current`. Example 3 par ye `3 + 1 + 3 = 7` deta hai. **Par ye galat jawab deta hai!** Jawab 4 hai. 12 aur 15 ke beech ke chhed me 2 numbers hain, aur 1 card dono nahi bhar sakta. **Seekh: jod tabhi allowed hai jab agli chain pichhli chain ke end se theek 2 upar shuru ho.**

### Brute force

Seedha tareeka kahani ke peechhe chalta hai: har wo card try karo jo Ishaan khareed sakta hai aur nateeja naapo.

Kaunse cards try karne layak hain? Sirf wo number jo uske kisi maujood number se theek upar ya theek neeche ho. Koi aur number kisi chain ko nahi chhoota, to wo 1 ki chain deta hai aur bas. Isse lagbhag `2n` candidates bachte hain.

```
best = 0
for each candidate c in {x + 1, x - 1 for every x in the set}:
    add c to the set
    measure the longest chain (walk up from every chain start)
    remove c
    best = max(best, that length)
print best
```

Ye saaf taur par sahi hai: ye har wo card try karta hai jo maayne rakh sakta hai aur imaandari se naapta hai.

Kitna dheema hai? Har naap set ke har number par jaata hai, to O(n) hai. Lagbhag `2n` candidates ke saath ye O(n²) hai: `n = 2 · 10^5` ke liye lagbhag `2 · 4 · 10^10 = 8 · 10^10` set operations. 10^8 simple steps per second par bhi ye kai minute hai. Kuch sau cards wale tests ke liye ye achha checker hai.

Ek doosra, chhupa hua dheema version bhi hai, aur ye wahi hai jo log tab likhte hain jab unhe lagta hai ki wo pehle se tez hain: **har number se upar chalo, sirf starts se nahi.** Chain 1, 2, ..., L par, 1 se chalna L steps leta hai, 2 se L - 1 steps, aur aise hi: kul lagbhag `L² / 2` steps. `10^5` numbers ki chain ke liye ye `5 · 10^9` lookups hain. Hamare tests me `10^5` aur usse zyada ki chains hain, aur ye version 1 second ki limit ke saamne 10 seconds se zyada chalta hai. Teesra version `x - 1` sahi check karta hai par set ki jagah **input list** par loop chalata hai, to jo start 70,000 baar aata hai wo apni chain 70,000 baar chalta hai. Tests me ye case bhi hai.

Barbaadi kahan hai? Har naap saari chains dobara banata hai, jabki 1 naya card zyada se zyada 2 chains badalta hai. Agar hum saari chains **ek baar** dhoondh lein, to har kaam ke card ka asar sirf chains se nikaal sakte hain.

### Optimal

Set par do passes.

**Pass 1: har chain ek baar dhoondho.** Set ke har `x` ke liye, agar `x - 1` set me nahi hai, to `x` ek start hai. `y = x, x + 1, ...` chalo jab tak `y + 1` set me hai. Chain `x..y` hai, `length = y - x + 1` ke saath. Ise map `endLen[y] = length` me rakho, iske **aakhri** number ki key se, aur joda `(x, length)` ek list me bhi rakho.

Ye kul milakar O(n) kyun hai? Start se chalna sirf apni chain ke numbers par jaata hai. Har number theek 1 chain ka hai, aur har chain ek baar chalti hai, apne 1 start se. To saari walks milkar `n` steps (zyada se zyada) leti hain, aur "kya `x - 1` hai?" checks har number par 1 hain.

**Pass 2: har chain ke liye 2 tarah ki khareed try karo.** `x` par shuru hone wali `length` ki chain ke liye:

- **Badhaao:** `length + 1`. (`y + 1` khareedo, ya `x - 1`; asar same hai.)
- **Jodo:** agar `endLen` me `x - 2` ki entry hai, use `left` kaho. `x - 1` khareedne se `left + 1 + length` milta hai.

Saari chains par sabse badi value rakho.

Hum sirf baayen kyun dekhte hain? Har jod ek joda hai "baayin chain, daayin chain" jinke beech 1 chaudaai ka chhed hai. Hum use theek ek baar dekhte hain, daayin chain ke start se. Daayen bhi dekhna bas wahi jod dobara dhoondhta.

Jod hamesha kisi bhi taraf badhaane jitna achha kyun hai? `left + 1 + length` `length + 1` se bada hai aur `left + 1` se bhi, kyunki dono lengths kam se kam 1 hain. To jab jod maujood ho, use lene me kabhi nuksaan nahi; par hum phir bhi dono nikaalte hain, kyunki zyaadatar chains ka koi jod-saathi nahi hota.

Chalo Sample 1 data structures ke saath chalte hain:

| chain | start `x` | end `y` | length | `endLen[x - 2]` | value |
|---|---|---|---|---|---|
| 1-2 | 1 | 2 | 2 | none | 3 |
| 4 | 4 | 4 | 1 | `endLen[2] = 2` | 4 |
| 6 | 6 | 6 | 1 | `endLen[4] = 1` | 3 |
| 8-10 | 8 | 10 | 3 | `endLen[6] = 1` | 5 |

Sabse achha 5 hai, jaisa haath se mila.

Aur Example 4, `1 2 2 2 3 5 6`: set `{1, 2, 3, 5, 6}` hai. Starts 1 (chain `1-3`, length 3) aur 5 (chain `5-6`, length 2) hain. 5 wali chain ke liye `endLen[3] = 3`, to jod `3 + 1 + 2 = 6` hai. 2 ke repeats set banaate waqt gayab ho gaye, to wo kuch kaat nahi sake.

**C++.**

```cpp
unordered_set<long long> have;   // filled with the card numbers
unordered_map<long long, int> endLen;   // last number of a chain -> its length
vector<pair<long long, int>> starts;
for (long long x : have) {
    if (!have.count(x - 1)) {   // x starts a chain
        long long y = x;
        while (have.count(y + 1)) y++;
        int length = (int)(y - x + 1);
        endLen[y] = length;
        starts.push_back({x, length});
    }
}
int best = 0;
for (auto [x, length] : starts) {
    int cand = length + 1;
    auto it = endLen.find(x - 2);
    int left = (it == endLen.end()) ? 0 : it->second;
    if (left > 0) cand = left + 1 + length;
    best = max(best, cand);
}
```

`endLen[x - 2]` ki jagah `endLen.find` use hota hai, kyunki `operator[]` har missing key ke liye zero entry daal deta. Yahan phir bhi jawab sahi aata, par map bekaar badhta hai aur ye aadat chhodne layak hai. Insert se pehle `have.reserve(2 * n + 1)` call karna set badhte waqt rehashing se bachata hai.

**Java.**

```java
HashSet<Long> have = new HashSet<>();   // filled with the card numbers
HashMap<Long, Integer> endLen = new HashMap<>();   // last number of a chain -> its length
List<long[]> starts = new ArrayList<>();
for (long x : have) {
    if (!have.contains(x - 1)) {   // x starts a chain
        long y = x;
        while (have.contains(y + 1)) y++;
        int length = (int) (y - x + 1);
        endLen.put(y, length);
        starts.add(new long[] {x, length});
    }
}
int best = 0;
for (long[] s : starts) {
    long x = s[0];
    int length = (int) s[1];
    int cand = length + 1;
    int left = endLen.getOrDefault(x - 2, 0);
    if (left > 0) cand = left + 1 + length;
    best = Math.max(best, cand);
}
```

Java me keys boxed `Long` objects hain. `2 · 10^5` numbers ke saath ye theek hai: kuch laakh boxes aur lookups 2 second ki limit se kaafi neeche chalte hain. `have.contains(x - 1)` par dhyaan do jahan `x` ek `long` hai: expression `long` hai, `Long` me box hota hai, aur lookup kaam karta hai. Agar `x` `int` hota aur set `HashSet<Long>`, to `contains(x - 1)` `Integer` me box hota aur `Long` se **kabhi** match nahi karta. Wo bug compile hota hai aur chupchaap har cheez ke liye "missing" kehta hai. Key ka type aur expression ka type same rakho.

**Ye sahi kyun hai?** Har chain ka theek 1 start hai, to pass 1 har chain ko theek ek baar uski sahi length ke saath list karta hai. Har kaam ka card ya to 1 chain ke bagal me hai (value `length + 1`) ya 2 chains ke beech 1 chaudaai ka chhed bharta hai (value `left + 1 + length`), aur pass 2 har chain aur har aise jode ke liye dono tarah nikaalta hai. Inme sabse bada jawab hai.

**Sorting wala tareeka.** Sorting bhi kaam karti hai, aur C me ye swaabhaavik choice hai kyunki C me hash set nahi hai. Numbers sort karo. Unhe scan karo, chain tab tak badhaao jab tak agla number current end ke barabar (repeat) ya current end + 1 ho. Jab chain khatam ho, uske start ko pichhli chain ke end se compare karo: agar `start == prevEnd + 2`, to jod `prevLen + 1 + len` mumkin hai. Ye sort ke liye O(n log n) aur scan ke liye O(n) hai. `n = 2 · 10^5` ke liye dono tareeke tez hain. Set wala tareeka wo hai jo ye chapter sikhata hai, aur ye tab chamakta hai jab numbers ek-ek karke aate hain ya sort karna allowed nahi; sort wala kam memory leta hai aur usme hashing ke surprises nahi. Situation dekhkar chuno, aur dono jaano.

## Code likho

Jab 2 passes saaf hon, code chhota hai. Pehle sanity checks:

- Kya repeats simatte hain? (Set me insert karo, ya sort ke baad 0 ke step ko "wahi chain" maano.)
- Kya chain sirf wahan shuru hoti hai jahan `x - 1` missing hai, aur kya hum **set** par loop chalate hain, input list par nahi?
- Kya har chain jod lookup ke liye apne **end** se rakhi hai?
- Kya jod `x - 2` par check hota hai, `x - 1` par nahi? (`x - 1` chhed hai; jab `x` start ho to wo kabhi set me nahi hota.)
- Kya "badhaao" hamesha try hota hai, taaki akeli chain `length + 1` de?
- Kya `n = 1` par jawab kam se kam 2 hai?

**Input size ke baare me.** Sabse bade tests me `2 · 10^5` tak numbers hain. C++ `ios::sync_with_stdio(false)` aur `cin.tie(nullptr)` use karta hai; Java chhoti `In` class (ek `BufferedReader` aur `StringTokenizer`) use karta hai. Output 1 number hai, to print karna chinta nahi.

**Brute force ke saath test karo.** 1 se 15 ke beech 10 tak random numbers wala stress test "kisi bhi gap ko jodo" bug lagbhag turant pakad leta hai, kyunki aise inputs me 2 chaudaai ke chhed aam hain. Itni chhoti range me repeats "repeats chain todte hain" bug bhi pakadte hain. O(n²) walks sahi hain, to stress test unhe nahi pakad sakta; sirf lambi chain wala bada test pakadta hai, isiliye hidden tests me `10^5` numbers ki chains hain.

[[code-tabs]]

C++, Java, Python aur JavaScript versions 2 passes ko step-by-step follow karte hain. C version sorting wala tareeka use karta hai, kyunki C ki standard library me hash set nahi hai: wo `qsort` se sort karta hai, sorted array ko chains me kaatta hai (0 ya 1 ka step chain me rehta hai), aur jod ke liye `start == prevEnd + 2` check karta hai. Saare 5 har test par same jawab dete hain.

## Jaancho aur seekho

Chalo code ko Sample 1 par chalate hain. Hum pass 1 ko har chain uske start se dhoondhte dekhte hain, phir pass 2 ko har chain ke liye badhaao aur jodo try karte.

[[visual:card-chain-dry-run]]

Chains `1-2`, `4`, `6` aur `8-10` hain. Unki values 3, 4, 3 aur 5 hain, to jawab 5 hai.

**Time complexity:** average O(n). Set banana `n` inserts hai. Pass 1 har number par `x - 1` ka 1 lookup karta hai aur har chain ek baar chalta hai, to kul zyada se zyada `2n` lookups. Pass 2 har chain par 1 map lookup karta hai. `n = 2 · 10^5` ke liye ye `10^6` se kam hash operations hain, brute force ke lagbhag `8 · 10^10` ke saamne. Sorting wala tareeka O(n log n) hai.

**Space complexity:** set, map aur starts ki list ke liye O(n).

Dilchasp observations:

- **Start ek missing padosi se pehchaana jaata hai.** "x - 1 missing hai" gair-maujoodgi ka check hai, aur set gair-maujoodgi ka jawab utna hi sasta deta hai jitna maujoodgi ka.
- **Chains ko unke end se rakhna jod ko 1 lookup bana deta hai.** Daayin chain poochhti hai "`x - 2` par kaun khatam hota hai?", aur map turant jawab deta hai.
- **1 badlaav 2 tukde jod sakta hai.** Jab bhi koi operation padosiyon ko chipka sake, jawab padosiyon ke jodon ke baare me hai, sirf sabse bade tukde ke baare me nahi.
- **Chhed theek 1 chauda hona chahiye.** 2 ke chhed ko 2 cards chahiye; `k` cards ke saath tum aise chhed bhar sakte ho jinki chaudaaiyon ka jod `k` ho, jo ek alag, mushkil problem hai.
- **Walk O(n) sirf isliye hai kyunki wo starts se shuru hoti hai.** Wahi loop body har number se chalao to lambi chain par O(n²) hai.

Humne kaise test kiya:

- Brute force ne, har kaam ka card try karke, har chhota test check kiya.
- Lambi chains ke beech 2 chaudaai ke chhed "kisi bhi gap ko jodo" hal ko pakadte hain.
- Chains ke andar har number 1 se 3 baar dohraana us hal ko pakadta hai jo sort ke baad repeat ko chain kaatne deta hai.
- `10^5` aur zyada numbers ki chains, shuffled, har number se chalne ko pakadti hain.
- 70,000 numbers ki chain jiska pehla number 70,000 baar aur aata hai, input list se starts lene ko pakadti hai.
- `10^9` tak ke numbers check karte hain ki `10^9` ke baad wala card allowed hai aur kuch overflow nahi hota.
- `n` alag lagataar numbers sabse bada jawab dete hain, `n + 1`; `n` odd numbers sabse chhota non-trivial jawab dete hain, 3.

Aam galtiyan:

- Sabse lambi chain + 1 print karna aur kabhi jod try na karna.
- Aisi 2 chains jodna jinke beech 2 ya zyada numbers missing hain.
- Repeats ko chain ke members ginna, ya sort ke baad repeat ko chain todne dena.
- Har number se upar chalna, jo lambi chain par O(n²) hai.
- Starts dhoondhte waqt input list (repeats ke saath) par loop chalana.
- Java me `Integer` aur `Long` keys mix karna taaki `contains` kabhi match na kare.

Is chapter ke related problems: `longest-consecutive-roll-numbers` (bina naye card ke sabse lambi chain, is problem ki neenv), `next-number-present-count` (wahi "kya `x + 1` hai?" sawaal, chalne ki jagah ginne ke liye) aur `distinct-cells-on-walk` (positions ka set, jahan key 1 number ki jagah ek joda hai).

Interview follow-ups:

- **Agar Ishaan `k` cards khareed sake?** Alag numbers sort karo, taaki har chhed ki ek chaudaai ho. Phir chains par sliding window use karo: window ke liye chahiye cards uske andar ke chhedon ki chaudaaiyon ka jod hain, aur window tab tak valid hai jab tak wo jod zyada se zyada `k` ho. Bache cards kinaare badhaate hain. Ye O(n log n) hai.
- **Agar cards ek-ek karke aayein aur har ek ke baad jawab dena ho?** Chains ko 2 maps me rakho, `startLen` aur `endLen`. Naya number `v` `v - 1` par khatam hone wali chain aur `v + 1` se shuru hone wali chain dhoondhta hai, unhe jodta hai, aur 2 kinaare update karta hai. Har aamad O(1) hai. Sabse achhe jod ko bhi track karne me thodi aur saavdhaani chahiye.
- **Agar tum 1 card hata bhi sako?** Hataana kabhi kisi chain ki madad nahi karta; ise chhod do. Interviewers kabhi-kabhi ye dekhne ke liye jodte hain ki tum notice karte ho ya nahi.
- **Agar numbers bahut bade hon, 10^18 tak?** Wahi code 64-bit keys ke saath chalta hai. Sirf range ke upar `x + 1` par dhyaan chahiye.

**Revision card:** numbers ka set; chain wahan shuru hoti hai jahan `x - 1` missing ho; sirf starts se upar chalo; length end se rakho; jawab = `length + 1` aur `left + 1 + length` (jab koi chain `x - 2` par khatam ho) me sabse bada; O(n).

**Jab 1 badlaav 2 tukdon ko chipka sake, har tukda ek baar dhoondho, tukdon ko unke kinaaron se index karo, aur har tukde ko apne padosi se O(1) me poochhne do.**
