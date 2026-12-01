## Samasya

**`n` chhote letters ki string `s` di hai (choodi ke dabbon ke rang). Lagaatar letters ka sabse lamba stretch dhoondho jisme har letter even baar aata hai, aur uski lambai print karo. Agar aisa koi stretch nahi, to 0 print karo.**

```
Input:
9
abdacacdd

Output:
6
```

Stretch `dacacd` (dabbe 3 se 8) me `d` 2 baar, `a` 2 baar aur `c` 2 baar hai, isliye har rang jodi me bik sakta hai. Baaki saare letters isme 0 baar aate hain, aur 0 even hai. Lambai 8 ka koi stretch jodi nahi banta, isliye jawab 6 hai.

## Samasya samjho

Seedha code par mat koodo. Ye chapter ki aakhri se pehli problem hai, aur ye 2 ideas jodti hai: lesson wala "barabar prefixes, pehla wala rakho" trick, aur bahut saare chhote facts ko 1 integer me likhne ka ek naya tareeka. Koi bhi idea sochne se pehle, shart dhyaan se padhte hain.

- **Stretch lagaatar dabbe hain.** Dabbe 3 se 8 ek stretch hain. Sirf dabba 3 aur dabba 8 nahi.
- **Stretch me kam se kam 1 dabba hai.** Khaali stretch kabhi nahi ginta.
- **"Har rang even baar aata hai."** Ye saare 26 rangon ki baat hai, par jo rang stretch me nahi hai wo 0 baar aata hai, aur 0 even hai. Isliye sirf un rangon ko check karna hai jo **sach me** aate hain, aur unme se har ek 2, 4, 6, ... baar aana chahiye.
- **Counts khud maayne nahi rakhte, sirf ye ki wo even hain ya nahi.** `aaaa` bhi `aa` ki tarah jodi banta hai. `aaa` nahi banta.
- **Jawab ek lambai hai.** Ye hamesha even hota hai, kyunki even counts ka jod even hota hai. Ye 2 aur `n` ke beech hai, ya 0 jab koi stretch jodi nahi banta.

> **Note:** Interview me pehle shart ko ek chhote example ke saath dohraao: "to `abba` theek hai, `aab` nahi kyunki `b` akela hai, aur `aaaa` theek hai kyunki 4 even hai?" Shabd "even" ko "equal" (har letter barabar baar) ya "lambai even hai" samajh lena aasaan hai. Har galat matlab ek alag problem hai: `aabbbb` jodi banta hai par uske letters ginti me barabar nahi, aur `ab` ki lambai even hai par wo jodi nahi banta.

Hal ka dhaancha, use jaanne se pehle:

```
read n and s -> find the longest stretch where every letter count is even -> print its length or 0
```

### Input ke baare me sawaal

- String kitni lambi hai? **1 se 2 · 10^5 tak.** To siron ke saare pairs try karna lagbhag `2 · 10^10` pairs hai: bahut slow. Hume lagbhag O(n) chahiye.
- Kaun se characters? **Sirf `a` se `z`, 26 letters.** Yahi chhoti ginti is problem ki trick ko possible banati hai. Ise yaad rakho.
- Kya string 1 hi letter baar baar ho sakti hai? **Haan.** Tab jawab `n` hai jab `n` even ho aur `n - 1` jab odd ho.
- Kya har letter alag ho sakta hai? **Haan,** jab `n ≤ 26`. Tab kuch bhi jodi nahi banta aur jawab 0 hai.

### Output ke baare me sawaal

- Kya print hota hai? **1 integer: ek lambai,** even, 2 aur `n` ke beech, ya 0.
- Kya stretch print karna hai? **Nahi,** sirf uski lambai. Agar 2 stretches barabar hon, to lambai waise bhi same hai.
- Kya lambi string ke liye bhi jawab 0 ho sakta hai? **Haan.** `abcd...` jaisi string jo saare 26 letters me ghoomti hai, usme koi stretch jodi nahi banta jab tak lambai 52 tak na pahunche.

Jawab zyada se zyada `2 · 10^5` hai, isliye `int` kaafi hai. Jo masks hum baad me banayenge wo 26 bits use karte hain, jo bhi `int` me fit hote hain. Ye problem idea ke baare me hai, overflow ke baare me nahi.

Ab hum kaam jaante hain. Chalo hal dhoondhte hain.

## Hal tak pahuncho

Kuch inputs haath se solve karte hain. Aage aane wale har idea ko inhi par test karenge.

**Example 1:** Sample 1, `s = abdacacdd` → `6`.

**Kyun ye example?** Sabse accha stretch beech me shuru hota hai (dabba 3) aur beech me khatam hota hai (dabba 8). Uske andar ek chhota accha stretch bhi hai, `acac`, aur same lambai 6 ka ek accha stretch jo baad me khatam hota hai, `acacdd`. To jawab string ke kisi bhi sire par nahi hai, aur ties ke baare me bhi sochna hai.

**Example 2:** Sample 2, `s = xyzxy` → `0`.

**Kyun ye example?** Poori string me `x` aur `y` dono do baar aate hain, par akela `z` unki copies ke beech baitha hai. Koi stretch jodi nahi banta, isliye 0 print karte hain. Ye dikhata hai ki poori string ke counts kaafi nahi; maayne stretch ke andar ka count rakhta hai.

**Example 3:** Sample 3, `s = aabcbcd` → `6`.

**Kyun ye example?** Sabse accha stretch, `aabcbc`, dabba 1 se shuru hota hai. Jo hal sirf "2 dekhi hui positions ke beech" stretch naap sakta hai, use dabba 1 se pehle wali position ke baare me bhi pata hona chahiye. Ye wo example hai jo missing starting entry pakadta hai.

**Example 4:** `s = abdg` → `0`.

**Kyun ye example?** Har letter ek baar aata hai, to jawab saaf 0 hai. Par agar letters ko unke codes ke XOR se jodo (`'a' ^ 'b' ^ 'd' ^ 'g'`), to result 0 aata hai, aur galat hal maan leta hai ki poori string jodi banti hai. Is jaal se hum neeche milenge.

**Example 5:** `s = abba` → `4`.

**Kyun ye example?** Poori string jodi banti hai, par `a`, `ab` aur `abb` nahi. Ek bura stretch badhne par phir accha ban sakta hai. Ye pichhle chapter ke sliding window ko bahar kar deta hai.

Dabba 1 se shuru karke Example 1 haath se solve karte hain. Dabba 1 se dabba `r` tak ka stretch likhte hain, aur uske saath wo letters jo usme odd baar aate hain:

- `a`: odd letters `{a}`.
- `ab`: odd `{a, b}`.
- `abd`: odd `{a, b, d}`.
- `abda`: `a` ab even hai. Odd `{b, d}`.
- `abdac`: odd `{b, d, c}`.
- `abdaca`: `a` phir odd hai. Odd `{a, b, c, d}`.
- `abdacac`: odd `{a, b, d}`.
- `abdacacd`: odd `{a, b}`.
- `abdacacdd`: odd `{a, b, d}`.

Inme se kisi ka odd set khaali nahi, isliye dabba 1 se shuru hone wala koi stretch jodi nahi banta. Ab is list ki 2 lines dhyaan se dekho. Dabba 2 ke baad odd set `{a, b}` hai, aur dabba 8 ke baad odd set phir `{a, b}` hai. Beech me, dabbe 3 se 8 me, kya hua? Jo letter odd tha wo odd raha, aur jo even tha wo even raha. To har letter dabbe 3 se 8 me **even** baar joda gaya. "Jodi banna" ka matlab theek yahi hai. Dabbe 3 se 8 `dacacd` hain, hamara jawab.

Poora idea yahi hai, haath se mila. Jo dekha use ikattha karte hain.

Observations:

- **Har count ki sirf parity (even ya odd) maayne rakhti hai.** Count khud kabhi nahi chahiye.
- **Stretch tabhi jodi banta hai jab uske 2 siron par odd sets barabar hon.** Stretch ke baad ka odd set uske pehle ke odd set ke barabar hai.
- **Odd set zyada se zyada 26 letters ka set hai.** To zyada se zyada `2^26` alag odd sets hain, aur hamari string me unme se zyada se zyada `n + 1` aate hain, har prefix ke baad ek aur khaali prefix ka ek.
- **Stretch badhane se wo bure se accha aur wapas bura ho sakta hai.** Isliye "bura ho to shrink karo" wale windows kaam nahi karenge.

### Galat mod: sliding window

Pichhle chapters ne "shart wala sabse lamba stretch" ke liye ek mazboot template sikhaya: right sira badhao, aur jab tak window bura hai, left sira shrink karo. Ise try karte hain. Yahan "bura" matlab window me koi letter odd hai.

Ise Example 5, `abba`, par chalao. `r = 0` par window `a` hai: `a` odd hai, bura, to shrink karte hain, aur window khaali ho jaata hai. `r = 1` par window `b` hai: bura, shrink. `r = 2` par phir `b`: bura, shrink. `r = 3` par `a`: bura, shrink. Window kabhi jodi nahi banta, aur template **0 print karta hai. Par ye galat jawab hai!** Poori string `abba` jodi banti hai.

Template ne pehla `a` phenk diya kyunki window `a` bura tha. Par wo `a` problem nahi tha; wo dabba 4 par apne saathi ka intezaar kar raha tha.

**Seekh: shrink hone wale window ko monotone shart chahiye.** Yahan bura window badhne se accha ban sakta hai, isliye shrink karna jawab ko barbaad kar sakta hai. Jab ek hi move se shart toot bhi sakti hai aur theek bhi ho sakti hai, to windows ki jagah prefixes socho.

### Doosra galat mod: letters ko hi XOR karna

Lesson ne XOR prefixes dikhaye: XOR apna hi inverse hai, to `x ^ x = 0`, aur jo value do baar aaye wo cancel ho jaati hai. To ek lalchane wala idea hai: `pre ^= s[i]` rakho (character code), aur jis stretch ka XOR 0 ho usme "har letter do baar hai".

Ise Example 4, `abdg`, par chalao. Codes 97, 98, 100 aur 103 hain. Binary me `97 ^ 98` 3 hai, aur `100 ^ 103` bhi 3 hai, to `97 ^ 98 ^ 100 ^ 103` 0 hai. Method kehta hai ki poori string jodi banti hai aur **4 print karta hai. Par ye galat jawab hai!** Har letter ek baar aata hai; jawab 0 hai.

Problem ye hai ki alag letters ke codes bits share karte hain. `a` aur `b` dono me 64 wala bit aur 32 wala bit hai, aur aise hi aage. Jab letters bits share karte hain, to 4 alag letters ek doosre ko cancel kar sakte hain.

**Seekh: XOR pairs ko tabhi cancel karta hai jab har letter ka apna bit ho.** Letter `c` ko value `1 << c` do (sirf bit `c`). Tab alag letters kabhi same bit ko nahi chhoote, aur ek bit tabhi 0 hai jab uska letter even baar aaya ho. Ye wahi mask hai jo humne haath se paaya, number ki shakal me.

### Brute force

Sabse seedha sahi idea: har stretch try karo. Start `l` fix karo, `r` ko `l` se badhao, aur har letter ki parity rakho. Stretch tab jodi banta hai jab har parity even ho.

26 parities ko 1 mask me rakh sakte hain: jab dabba `r` judta hai to bit `s[r]` flip karo. Stretch tab jodi banta hai jab mask 0 ho.

```
best = 0
for l = 0 .. n - 1:
    mask = 0
    for r = l .. n - 1:
        mask ^= 1 << s[r]
        if mask == 0:
            best = max(best, r - l + 1)
print best
```

Ye saaf sahi hai: har stretch check hota hai, aur mask theek `s[l..r]` ke odd letters ka set hai.

Kitna slow hai? `n = 2 · 10^5` ke liye lagbhag `n^2 / 2 = 2 · 10^10` stretches hain, har ek par 1 step. `10^9` simple steps per second par bhi ye 20 seconds hai; hamara C++ version large tests par 15 seconds se zyada chalta hai, jabki limit 1 second hai. Jo version 26 counts rakhta hai aur har stretch par sab check karta hai wo 26 guna aur slow hai.

To har stretch check karna sasta hai, par stretches bahut zyada hain. Hume pairs `(l, r)` dekhna band karke har `r` ko ek baar dekhna hai.

### Optimal

Haath wale run ko ek method me badalte hain.

**Step 1: prefix masks.** `mask[i]` un letters ka set hai jo pehle `i` dabbon me odd baar aate hain, 26-bit number ki tarah likha hua: bit `c` 1 hai jab letter `c` odd ho. To `mask[0] = 0` (khaali prefix, kuch odd nahi), aur

```
mask[i + 1] = mask[i] ^ (1 << s[i])
```

Dabba `i` jodne se uske letter ka bit flip hota hai: even odd ban jaata hai, odd even. Ye lesson wala prefix sum hi hai, `+` ki jagah `^` ke saath, 1 integer me ek saath 26 baar kiya hua.

**Step 2: stretch kaisa dikhta hai.** Stretch `s[l..r]` (dabbe `l + 1` se `r + 1`, 0-based indices `l` se `r`) lambai `l` ke prefix me dabbe `l, ..., r` jodta hai. Stretch ka har letter apni har copy par apna bit ek baar flip karta hai. To letter `c` usi bit par khatam hota hai jis par shuru hua tha theek tab jab wo stretch me even baar aaye. Isliye:

**`s[l..r]` tabhi jodi banta hai jab `mask[r + 1] == mask[l]`.**

Pakka karne ke liye ise 1 letter ke counts se check karte hain. Maan lo letter `c` pehle `l` dabbon me `P` baar aur pehle `r + 1` dabbon me `Q` baar aata hai. To stretch me wo `Q - P` baar aata hai. `Q - P` tabhi even hai jab `P` aur `Q` dono even ya dono odd hon, yaani jab `mask[l]` aur `mask[r + 1]` me bit `c` same ho. 4 cases ki ek chhoti table:

| `P` | `Q` | stretch me `Q - P` | pehle ka bit | baad ka bit | is letter ke liye jodi? |
|---|---|---|---|---|---|
| 2 | 4 | 2 | 0 | 0 | haan |
| 3 | 5 | 2 | 1 | 1 | haan |
| 2 | 3 | 1 | 0 | 1 | nahi |
| 3 | 6 | 3 | 1 | 0 | nahi |

Stretch tab jodi banta hai jab saare 26 letters ke liye ek saath "haan" ho, matlab saare 26 bits mile, matlab 2 masks numbers ki tarah barabar hon.

Ise dekhne ka ek aur tareeka: XOR apna hi inverse hai, to stretch ka mask `mask[r + 1] ^ mask[l]` hai, aur wo theek tab 0 hai jab 2 barabar hon. Kisi bhi tarah, problem ban jaati hai: **`n + 1` prefix masks me se 2 barabar masks dhoondho jo ek doosre se jitna ho sake door hon.**

**Step 3: sabse door ka barabar pair.** Ye lesson wala "longest" pattern hai. `r` ko left se right chalao. Current mask ke liye, `r` par khatam hone wala sabse lamba stretch usi mask wale **pehle** prefix ke theek baad shuru hota hai. To har mask ka **pehla** index store karo, aur use kabhi overwrite mat karo. Jab current mask pehle se index `j` par stored ho, to `j` ke baad se `i` tak ke stretch ki lambai `i - j` hai.

**Step 4: khaali prefix.** Lambai 0 ke prefix ka mask 0 hai. Code me hum masks ko us dabbe se index karte hain jis par prefix khatam hota hai, to khaali prefix index `-1` par baithta hai. Ye lesson wali starting entry `{0: -1}` hai. Iske bina, dabba 1 se shuru hone wala stretch kabhi naapa nahi ja sakta (Example 3).

Code me:

```
first = {0: -1}
mask = 0, best = 0
for i = 0 .. n - 1:
    mask ^= 1 << s[i]
    if mask in first:
        best = max(best, i - first[mask])
    else:
        first[mask] = i
print best
```

**Pehla index kaafi kyun hai?** Sabse accha stretch lo, index `l` se index `r` tak. Uske 2 masks barabar hain: `mask after r` `mask before l` ke barabar hai. Jab loop `i = r` par pahunchta hai, map me is mask ka pehla index `j` pehle se hai, aur `j` zyada se zyada `l - 1` hai, `l` se pehle wale prefix ka index. To loop lambai `r - j` ka stretch paata hai, jo sabse acche jitna lamba to hai hi. Aur loop jo bhi lambai record karta hai wo ek asli stretch ki hai jiske 2 masks barabar hain, jo jodi banta hai. To loop theek sabse acchi lambai record karta hai.

**Last index kyun nahi?** Agar har baar `first[mask] = i` overwrite karo, to map har mask ka **sabse naya** index rakhta hai. Tab har `r` par hum sabse paas wale barabar prefix se stretch naapte hain, jo `r` par khatam hone wala **sabse chhota** jodi stretch hai, sabse lamba nahi. Example 3 par ye `aa`, phir `bcbc` paata hai, aur 6 ki jagah 4 print karta hai.

Example 1, `abdacacdd`, par chalte hain. Letters `a, b, c, d` ke bits 1, 2, 4 aur 8 hain. Har mask ko number aur uske odd set dono tarah likhte hain.

| i | dabba | mask | odd set | map me hai? | stretch | best |
|---|---|---|---|---|---|---|
| start | - | 0 | {} | 0 → -1 store | - | 0 |
| 0 | a | 1 | {a} | naya, 1 → 0 store | - | 0 |
| 1 | b | 3 | {a, b} | naya, 3 → 1 store | - | 0 |
| 2 | d | 11 | {a, b, d} | naya, 11 → 2 store | - | 0 |
| 3 | a | 10 | {b, d} | naya, 10 → 3 store | - | 0 |
| 4 | c | 14 | {b, c, d} | naya, 14 → 4 store | - | 0 |
| 5 | a | 15 | {a, b, c, d} | naya, 15 → 5 store | - | 0 |
| 6 | c | 11 | {a, b, d} | haan, pehli baar 2 par | indices 3 se 6, `acac` | 4 |
| 7 | d | 3 | {a, b} | haan, pehli baar 1 par | indices 2 se 7, `dacacd` | 6 |
| 8 | d | 11 | {a, b, d} | haan, pehli baar 2 par | indices 3 se 8, `acacdd` | 6 |

`i = 8` par stretch `acacdd` bhi jodi banta hai, lambai 6 ke saath, par wo 6 ko nahi harata. Jawab 6 hai, indices 2 se 7 se, jo dabbe 3 se 8 hain.

Ab Example 2, `xyzxy`. Yahan bits bade hain (`x` bit 23 hai), to sirf odd sets follow karte hain: `{}`, `{x}`, `{x, y}`, `{x, y, z}`, `{y, z}`, `{z}`. Saare 6 alag hain. Koi mask repeat nahi hota, to koi stretch jodi nahi banta, aur jawab 0 rehta hai. Akela `z` dabba 3 ke baad har prefix ke odd set me hai aur usse pehle kisi me nahi, isliye dabba 3 se pehle ka koi prefix uske baad wale prefix se match nahi kar sakta.

Aur Example 3, `aabcbcd`, jahan `a, b, c, d` bits 1, 2, 4 aur 8 hain. Har dabbe ke baad masks 1, 0, 2, 6, 4, 0 aur 8 hain. Dabba 2 ke baad mask 0 hai, jo index `-1` par stored hai: dabba 1 se dabba 2 tak ka stretch, `aa`, lambai 2. Dabba 6 ke baad mask phir 0 hai: dabba 1 se dabba 6 tak ka stretch, lambai `5 - (-1) = 6`. Dono baar match khaali prefix se hai. Map me `{0: -1}` ke bina, pehla 0 index 1 par naya store hota, aur doosra sirf `5 - 1 = 4` deta, stretch `bcbc`.

Aakhir me Example 5, `abba`, wo input jisne window tod diya. Har dabbe ke baad masks 1, 3, 1 aur 0 hain. Dabba 3 ke baad mask 1 dabba 1 ke baad wale mask ko repeat karta hai: stretch `bb`, lambai 2. Dabba 4 ke baad mask 0 hai, index `-1` par stored: poori string, lambai `3 - (-1) = 4`. Window ne pehla `a` bahut jaldi phenk diya; prefix method kabhi kuch nahi phenkta. Wo har mask ke liye bas ye yaad rakhta hai ki wo pehli baar kahan dikha, aur baad ka dabba hamesha us par wapas aa sakta hai.

**Kitne masks ho sakte hain?** Saare 26 letters ke saath `2^26` masks possible hain, `n + 1` se bahut zyada, isliye bahut letters wali random strings par zyadatar masks naye hote hain aur jawab aksar chhota hota hai. Kam letters ke saath tasveer badal jaati hai. 2 letters ke saath sirf 4 masks hain, to kinhi bhi 5 prefixes me se 2 barabar hain, aur `n + 1` prefixes me same mask baar baar aata hai. Aam taur par, agar string sirf `A` alag letters use karti hai aur `n + 1 > 2^A`, to 2 prefixes ka mask same hona hi chahiye (pigeonhole idea), isliye jawab kam se kam 2 hai. Isi wajah se 4 ya 10 letters wale lambe random tests ke jawab lambe hain, jabki 26 letters wale tests ke chhote.

**C++.**

```cpp
unordered_map<int, int> first;
first.reserve(2 * n + 2);
first[0] = -1;
int mask = 0, best = 0;
for (int i = 0; i < n; i++) {
    mask ^= 1 << (s[i] - 'a');
    auto it = first.find(mask);
    if (it != first.end()) {
        best = max(best, i - it->second);
    } else {
        first[mask] = i;
    }
}
cout << best << '\n';
```

`1 << 25` sabse bada bit hai jo hum use karte hain, aur wo `int` me fit hota hai. `reserve` saare masks ke liye ek saath jagah bana deta hai, taaki map badhte hue rehash na kare. Hum `find` use karte hain, `first[mask]` nahi, kyunki missing key par `first[mask]` use value 0 ke saath bana deta, jo ek asli index hai, aur "pehla index" rule tod deta.

**Java.**

```java
HashMap<Integer, Integer> first = new HashMap<>(2 * n + 2);
first.put(0, -1);
int mask = 0, best = 0;
for (int i = 0; i < n; i++) {
    mask ^= 1 << (s.charAt(i) - 'a');
    Integer seen = first.get(mask);
    if (seen != null) {
        best = Math.max(best, i - seen);
    } else {
        first.put(mask, i);
    }
}
System.out.println(best);
```

Jo mask kabhi store nahi hua uske liye `first.get` `null` deta hai, isliye value use karne se pehle `null` check karte hain. `first.put(mask, i)` ko `else` ke bahar mat likho: wo pehle index ko sabse naye se overwrite kar deta hai, upar wala bug. `getOrDefault` aur `putIfAbsent` bhi theek hain, jab tak stored index kabhi replace na ho.

### Map ki jagah array kyun nahi?

Sirf `2^26` possible masks hain, to plain array `first[1 << 26]` lena lalchata hai. Wo 67108864 entries hai; 4-byte `int` values ke roop me ye 268435456 bytes hai, yaani 256 MB, poori memory limit, kuch aur shuru karne se pehle hi. Kabhi bhi sirf `n + 1` masks aate hain, zyada se zyada 200001, isliye lagbhag `2 · 10^5` entries wala hash map sahi size hai.

Agar hashing se bachna ho, to ek saaf doosra tareeka hai: `n + 1` prefix masks ikattha karo, ek copy sort karo, aur har mask ko sorted list me uski position se badal do. Tab masks 0 se `n` tak ke numbers hain, aur `n + 1` pehle indices ka plain array kaam karta hai. Isme sort ke liye O(n log n) lagta hai aur ye utna hi sahi hai. Chhote alphabet ke saath array bhi theek hai: 5 vowels ke liye mask me sirf 5 bits hain aur 32 entries ka array kaafi hai.

> **Note:** Is chapter ka pattern hamesha same hai: stretch ki shart ko "2 prefix values barabar hain" (ya `k` se alag hain) me badlo, phir hash map ko ab tak dekhi prefix values yaad rakhne do. Problem se problem jo badalta hai wo prefix value hai: ek sum, sum mod `k`, +1 aur -1 ka balance, ek XOR, ya, yahan, parities ka set jo 1 integer ke bits me pack hai.

**Complexity boxes.** Brute force O(n^2) hai, ya 26 counters ke saath O(26 · n^2). String sort karna dabbon ka order khatam kar deta hai, jo stretches ko define karta hai. Lambai par binary search fail hota hai, kyunki "lambai `L` ka stretch jodi banta hai" `L` me monotone nahi: `abba` lambai 4 par jodi banta hai par lambai 3 ka koi stretch nahi banta, aur odd lambai ka koi kabhi nahi banta. Sliding window fail hota hai, jaise dekha. Pehle index ke saath prefix masks hash map se O(n) dete hain, aur kyunki saare `n` dabbe padhne hi hain, O(n) se behtar nahi ho sakta.

## Code likho

Agar masks aur "pehla index" rule saaf hain, to code chhota hai. Pehle sanity checks:

- Kya map mask 0 ko index `-1` par rakh kar shuru hota hai?
- Kya har dabba theek 1 bit flip karta hai, `1 << (letter - 'a')` se, letter code khud se nahi?
- Jab mask pehle se map me ho, kya hum `i - first[mask]` naapte hain aur stored index ko chhod dete hain?
- Jab mask naya ho, kya hum current index `i` store karte hain?
- Kya jawab 0 se shuru hai, taaki "kuch jodi nahi banta" par 0 print ho?
- Kya 1 dabba aur 2 alag dabbe 0 dete hain, aur 2 same dabbe 2 dete hain?

**Loop ke andar order.** Pehle bit flip karo, phir lookup. Current mask dabba `i` ke **baad** ka mask hai, aur hum use pehle ke dabbon ke baad wale masks (ya khaali prefix) se compare karte hain. Agar flip se pehle lookup karo, to dabba `i` se pehle ke mask ko purane masks se compare karte ho, jo dabba `i - 1` par khatam hone wale stretches naapta hai, aur aakhri dabbe par kuch check nahi hota.

**C++ me `find` versus `[]`.** Missing key par `first[mask]` key ko value 0 ke saath daal deta hai. Agar phir "kya wo tha?" ko `first[mask] != 0` se test karo, to index 0 aur "missing" ek jaise dikhte hain. `find` ya `count` use karo, jaise reference karta hai.

**Input ke baare me.** Input 1 number aur `2 · 10^5` letters tak ka 1 word hai. C++ me `ios::sync_with_stdio(false)` ke saath `cin >> n >> s` ise ek baar me padh leta hai. Java me `In` class ka `next()` poora word 1 token ki tarah deta hai. Python me `sys.stdin.buffer.read().split()` number aur word deta hai.

**Ise brute force ke saath test karo.** 2 se 4 letters par 12 tak lambai ki random strings wala stress loop missing `{0: -1}`, latest-index bug aur codes ke XOR wala bug kuch hi koshishon me pakad leta hai. Jaan boojh kar kam letters use karo: saare 26 letters ke saath chhoti random strings lagbhag kabhi jodi nahi banti, aur har program 0 print karta hai.

Aisa stress loop bug pakadne par kaisa dikhta hai, ye dekho. Maan lo program latest index store karta hai. Random string `abab` par brute force 4 print karta hai (poori string: `a` do baar, `b` do baar). Masks 1, 3, 2, 0 hain, `{0: -1}` pehle stored. Dabba 4 par mask 0 hai, jo abhi bhi `-1` par stored hai, to ye run bhi sanyog se 4 print karta hai. `aabaab` par brute force 6 print karta hai, kyunki `a` 4 baar aur `b` 2 baar aata hai. Masks 1, 0, 2, 3, 2, 0 hain. Latest index ke saath, dabba 2 ke baad ka mask 0 `-1` ko 1 se overwrite kar deta hai, to dabba 6 ke baad program sirf `5 - 1 = 4` naapta hai. Loop input aur 2 outputs print karta hai, aur bug saaf dikh jaata hai. Aise input ko haath se chhota karo jab tak har dabba maayne na rakhe; wo chhota case sabse accha unit test hai.

**C version alag kya karta hai.** C ki standard library me hash map nahi hai, isliye C reference ek chhota sa khud banata hai. Wo 2 arrays allocate karta hai, `keys` aur `vals`, jinka size `cap` 2 ki power hai aur kam se kam `2 (n + 1)`, taaki table zyada se zyada aadhi bhari ho. Khaali slots `-1` rakhte hain, jo kabhi mask nahi ho sakta kyunki masks 0 ya positive hain. Mask dhoondhne ke liye wo use ek bade odd constant se multiply karta hai, neeche ke bits rakhta hai, aur slot dar slot aage chalta hai jab tak mask ya khaali slot na mil jaaye (ise linear probing kehte hain). Table ko aadhi khaali rakhne se ye walks chhoti rehti hain. Tumhe ye C++ ya Java me likhne ki zaroorat nahi, par ye jaanna accha hai ki hash map jaadu nahi: wo ek array, ek mixing function aur collisions ka ek rule hai.

**Python version kya karta hai.** Wo word ko bytes ki tarah padh kar decode karta hai, phir letter number ke liye `ord(s[i]) - 97` use karta hai. `dict` `{0: -1}` se shuru hota hai. Test `mask in first` aur read `first[mask]` dono average O(1) hain. Jab mask pehle se ho tab wo `first` me kabhi nahi likhta, aur poora "pehla index" rule 1 `else` me yahi hai.

[[code-tabs]]

C++ aur Java code upar wale loop ko line dar line follow karte hain, mask se pehle index tak ke hash map ke saath. C version me built-in map nahi, isliye wo ek chhoti open-addressing hash table use karta hai jiska size 2 ki power aur kam se kam `2 (n + 1)` hai; khaali slots `-1` rakhte hain, jo kabhi mask nahi hota. JavaScript version `Map` use karta hai. Python version `dict` use karta hai; `n = 2 · 10^5` par wo ek second se kaafi kam me chalta hai.

## Jaancho aur seekho

Sample 1 par code chalate hain. Har naya mask store hote dikhega, aur har baar jab repeat hua mask ab tak ke best se lamba stretch deta hai.

[[visual:bangle-mask-dry-run]]

Pehle 6 dabbe 6 naye masks dete hain. Dabba 7 dabba 3 wala mask repeat karta hai (stretch `acac`), aur dabba 8 dabba 2 wala mask repeat karta hai (stretch `dacacd`). Dabba 9 bhi ek mask repeat karta hai, par sirf best ke barabar aata hai. Jawab 6 print hota hai.

**Time complexity:** O(n). Har dabba 1 XOR, 1 hash lookup aur zyada se zyada 1 insert karta hai, sab average O(1). `n = 2 · 10^5` ke liye ye lagbhag `2 · 10^5` map operations hain, brute force ke lagbhag `2 · 10^10` steps ke muqable.

**Space complexity:** map ke liye O(n), jo zyada se zyada `n + 1` masks rakhta hai, aur string ke liye O(n).

Dilchasp observations:

- **Parity 1-bit ka count hai.** Jab sirf "even ya odd" maayne rakhe, to har letter ka 1 bit rakho, aur jodne ka tareeka XOR hai.
- **26 parities 1 integer me fit hoti hain.** Letters ka poora set 1 number ban jaata hai jo hash map me key ho sakta hai. 62 symbols ke saath (dono case ke letters aur digits) yahi trick 64-bit `long long` ya `long` maangti hai.
- **"Har letter even" yaani "2 masks barabar".** Ye chapter ke pehle wale "total 0" aur "jitne B utne G" jaisa hi hai, bas prefix value zyada amir hai.
- **Jawab hamesha even hota hai.** Har letter even baar aata hai, to unka jod even hai. 1 letter ke saath odd `n` `n - 1` deta hai.
- **Pehla index sabse lamba deta hai; sabse naya sabse chhota.** Wahi map dono sawaalon ka jawab deta hai, is par depend karke ki tum overwrite karte ho ya nahi.

Humne kaise test kiya:

- Brute force ne, har stretch try karke, har chhota test check kiya.
- `abba` aur `aabcbcd`, jahan jawab dabba 1 se shuru hota hai, missing `{0: -1}` pakadte hain.
- `abdg` aur saare 26 letters wali lambi random strings letter codes ka XOR pakadti hain.
- 2 se 10 letters wali random strings, jahan masks aksar aur door door repeat hote hain, latest index store karna pakadti hain.
- 1 letter `n` baar, `n` even aur odd ke saath, `n` aur `n - 1` deta hai.
- Alphabet ek baar (jawab 0), alphabet do baar (jawab 52), aur cycle me 26 letters extreme cases check karte hain.
- Random letters ke andar 150000 dabbon ka all-even block lamba jawab deta hai jo string ke andar shuru aur khatam hota hai.
- `2 · 10^5` dabbon ki strings O(n^2) brute force pakadti hain.

Aam galtiyan:

- Starting entry `{0: -1}` bhoolna, jisse dabba 1 se stretches kho jaate hain.
- Stored index overwrite karna, jo sabse chhote stretches dhoondhta hai.
- `1 << (letter - 'a')` ki jagah letter codes ka XOR karna.
- C++ me presence test ke liye `first[mask]` use karna, jo 0 daal deta hai.
- Size `1 << 26` ka `int` array banana: 256 MB, memory limit ke upar.
- Bit flip karne se pehle lookup karna, jo 1 dabba pehle khatam hone wale stretches check karta hai.

Is chapter ki related problems: `rearrange-to-palindrome-substrings` (wahi masks, par un stretches ko gino jinke mask me zyada se zyada 1 bit set ho), `longest-zero-total-stretch` (sums ke saath wahi "pehla index" rule), `longest-even-team-line` (jitne B utne G, mask ki jagah balance) aur `xor-target-stretches` (hash map ke saath XOR prefixes).

Interview follow-ups:

- **Agar sabse lamba nahi, jodi banne wale stretches ki ginti chahiye?** Pehle indices ki jagah masks gino: har dabbe par `count[mask]` jodo, phir use badhao. `count[0] = 1` se shuru karo. Ginti lagbhag `n^2 / 4` tak pahunch sakti hai, isliye 64-bit use karo.
- **Agar sirf vowels even hone chahiye?** Tab mask me 5 bits hain, baaki letters kuch flip nahi karte, aur 32 pehle indices ka plain array map ki jagah le leta hai.
- **Agar zyada se zyada 1 letter odd ho sakta hai?** Ye hai "kya stretch ko rearrange karke palindrome banaya ja sakta hai", agli problem. Har prefix ke liye same mask aur 1 bit me alag 26 masks dekho.
- **Agar stretch khud bhi chahiye?** Record karte waqt `best` ke saath pair `(first[mask] + 1, i)` store karo. Koi bhi sabse lamba stretch theek hai jab tak interviewer sabse left wala na maange.
- **Agar string me 10^6 alag symbols hon?** Mask ab machine word me fit nahi hota. Har symbol ko ek random 64-bit number do aur unka XOR lo (odd set ka hash). Barabar odd sets barabar hashes dete hain, aur alag wale bahut chhoti probability se hi takraate hain. Saaf bolo ki ye randomized method hai.

**Revision card:** sirf parity maayne rakhti hai, to 26-bit mask rakho aur har letter `c` par bit `c` flip karo; stretch tabhi jodi banta hai jab uske 2 siron ke masks barabar hon; har mask ka pehla index store karo, `{0: -1}` se shuru karo, kabhi overwrite nahi; best sabse bada `i - first[mask]` hai; hash map ke saath O(n).

**Jab shart bahut saare chhote haan/naa facts ke baare me ho, to unhe 1 number ke bits me pack karo: tab "stretch theek hai" ban jaata hai "2 prefix numbers barabar hain", aur pehle indices ka hash map 1 pass me sabse lamba stretch dhoondh leta hai.**
