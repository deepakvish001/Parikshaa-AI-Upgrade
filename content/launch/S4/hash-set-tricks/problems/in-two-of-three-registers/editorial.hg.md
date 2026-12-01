## Samasya

**Member ids ke 3 registers diye hain (ek register ke andar id dohraai ja sakti hai). Wo alag-alag ids badhte kram me print karo jo 3 me se kam se kam 2 registers me aati hain. Pehle unki ginti print karo.**

```
Input:
4
5 3 9 3
3
9 7 5
2
7 1

Output:
3
5 7 9
```

5 aur 9 register 1 aur 2 me hain, aur 7 register 2 aur 3 me. Id 3 do baar likhi hai, par dono baar register 1 me, to wo sirf 1 register me hai. Id 1 sirf register 3 me hai.

## Samasya samjho

Turant code par mat koodo. Ye problem 2 tarah ke "kitne" ko milaata hai, aur poori mushkil inhe alag rakhne me hai. To dheere padhte hain.

- **Id registers se ginti hai, entries se nahi.** Sawaal hai "ye id kitne registers me aati hai?", jo 0, 1, 2 ya 3 hai. Register ke andar ye kitni baar likhi hai, isse fark nahi padta.
- **"3 me se kam se kam 2" ka matlab 2 ya 3.** Saare 3 registers wali id bhi jawab me hai.
- **Har id ek baar print hoti hai.** Saare 3 registers wali id bhi 1 hi item hai, 3 nahi.
- **Output sorted hai.** Badhta kram, registers ka kram chahe jo ho.
- **Jawab khaali ho sakta hai.** Tab sirf `0` print karo.

> **Note:** Interview me jab problem kahe "list me aata hai", to poochho ki kya ek list ke andar ke dohraav ginte hain. Yahan nahi ginte, aur yahi ek jawab counting map aur set ke beech faisla karta hai.

Hal ka dhaancha, hal jaane se pehle:

```
read 3 registers -> for each id, in how many registers is it? -> keep 2 or 3 -> sort -> print count and ids
```

### Input ke sawaal

- Har register me kitni entries? **1 se 10^5 tak.** Koi register khaali nahi.
- Id kitni badi? **1 se 10^9 tak.** Ye `int` me aati hai, aur ids par koi hisaab nahi hota, to overflow ka khatra nahi.
- Kya register ke andar id dohraai ja sakti hai? **Haan,** kitni bhi baar.
- Kya registers sorted hain? **Nahi.** Wo usi kram me hain jisme kitaabein li gayin.
- Kya registers ke size alag ho sakte hain? **Haan.**

Input kaise bichha hai, ye padhne ke liye zaroori hai. Har register 2 lines ka hai: uska size `k`, phir `k` ids. To input hamesha 6 lines ka hai. Saare numbers ko tokens ki 1 dhaara ki tarah padhna sabse aasaan hai: `k` padho, phir `k` ids, 3 baar. Poore input ka koi `n` nahi; har register apna size khud laata hai.

### Output ke sawaal

- Kya print hota hai? **Ginti `m` 1 line par, phir agli line par `m` ids, badhte kram me.**
- Agar koi id layak na ho? **Sirf `0` print karo,** doosri line ke bina.
- Kitni ids ho sakti hain? Jawab ki har id kam se kam 2 entries use karti hai, to `m` zyada se zyada `(k1 + k2 + k3) / 2` hai, lagbhag `1.5 · 10^5`. Output line lambi ho sakti hai, to use 1 string me banao.

Task saaf hai. Chalo tareeka dhoondhte hain.

## Hal tak pahuncho

Chalo kuch chhote cases haath se karte hain.

**Example 1:** Sample 1: `5 3 9 3`, `9 7 5`, `7 1` → `5 7 9`.

**Kyun ye example?** Isme har tarah ki id hai: register 1 aur 2 me (5 aur 9), register 2 aur 3 me (7), sirf 1 register ke andar dohraai hui (3), aur 1 register me akeli (1). Dohraaya 3 hi jaal hai.

**Example 2:** Sample 2: `2 4 6`, `1 3 5`, `8 10` → `0`.

**Kyun ye example?** Koi id share nahi hoti. Jawab khaali hai, aur program ko sirf `0` print karna hai, uske baad khaali line nahi.

**Example 3:** Sample 3: `1000000000 1 1`, `1 1000000000`, `1000000000 1 1 1` → `1 1000000000`.

**Kyun ye example?** Dono ids saare 3 registers me hain. Har ek ek baar print honi chahiye. Isme sabse badi id bhi hai, aur ids kisi kaam ke kram me nahi di gayin.

**Example 4:** `30 10 20`, `99`, `20 30 10` → `10 20 30`.

**Kyun ye example?** Register 1 aur 3 sab kuch share karte hain, aur register 2 kuch nahi. Jo hal sirf register 2 ko baakiyon se milaata hai use kuch nahi milta.

Chalo register 1, entry 0 se shuru karte hain aur Example 1 waise karte hain jaise koi insaan karega: har id ki 1 row wali tally sheet banao, aur har register ke liye ek row me zyada se zyada 1 tick lagao.

- Register 1 `5 3 9 3` hai. Iski alag ids 5, 3, 9 hain. 5, 3 aur 9 ko ek-ek tick. Doosra 3 kuch nahi jodta: 3 ko is register se tick pehle hi mil chuka hai.
- Register 2 `9 7 5` hai. 9 ko tick (ab 2 ticks), 7 ko (1 tick) aur 5 ko (ab 2 ticks).
- Register 3 `7 1` hai. 7 ko tick (ab 2 ticks) aur 1 ko (1 tick).

Tally sheet: `1: 1`, `3: 1`, `5: 2`, `7: 2`, `9: 2`. 2 ya zyada ticks wali rows 5, 7 aur 9 hain. Yahan pehle se kram me hain, par aam taur par hume sort karna padega.

Observations:

- **Pehle har register ke andar ke dohraav hatao.** Har register ka set theek "is register ke paas kaunsi ids hain" deta hai.
- **Phir sets gino, entries nahi.** Id se "kitne registers" ka map hi tally sheet hai.
- **Registers ke 3 pairs hain: (1, 2), (2, 3) aur (1, 3).** Jo tareeka pairs me sochta hai use koi pair bhoolna nahi chahiye, aur saare 3 registers wali id ko 3 baar print nahi karna chahiye.
- **Sorting to chahiye hi.** Output badhte kram me hai. Isse sorting wala tareeka yahan hashing ka asli muqaabla ban jaata hai, jise hum neeche tolenge.

**Pehle ek galat raasta.** "Saare 3 registers ko saath rakho, har id gino, aur kam se kam 2 ginti wali ids rakho." Example 1 me id 3 do baar likhi hai, to use ginti 2 milti hai aur wo print hoti hai. **Lekin ye galat jawab hai!** 3 sirf 1 register me hai. **Seekh: jab sawaal jagahein (registers) ginta hai, to ginne se pehle har jagah ke andar ke dohraav hatao. Entries ki ginti jagahon ki ginti nahi.**

**Doosra galat raasta.** "Wo ids dhoondho jo register 1 aur 2 dono me hain, aur wo jo register 2 aur 3 dono me hain; unka union print karo." Example 4 par ye kuch nahi paata, kyunki register 2 kuch share nahi karta. **Lekin ye galat jawab hai!** 10, 20 aur 30 register 1 aur 3 me hain. **Seekh: 3 registers ke 3 pairs hote hain, 2 nahi. Jab cases haath se list karo, to unhe gino: "3 me se 2 chuno" 3 hai.**

**Teesra galat raasta.** "3 pairs me se har ek ki common ids dhoondho, 3 lists saath rakho aur sort karo." Example 3 par id 1 saare 3 pairs me common hai, to judi list me 3 baar aati hai, aur ginti 2 ki jagah 6 kehti hai. **Lekin ye galat jawab hai!** **Seekh: lists ka union sets ka union nahi. Ya to result ke liye set use karo, ya har id ek baar gino.**

### Brute force

Seedha tareeka sawaal ko shabd-ba-shabd follow karta hai: har alag id ke liye, har register me use shuru se ant tak saada search karke dhoondho.

```
ids = every different id in the 3 registers
answer = empty list
for each id x in ids:
    c = 0
    for each register r:
        if x is somewhere in r (scan r from the start): c += 1
    if c >= 2: add x to answer
sort answer and print it
```

Ye saaf taur par sahi hai: `c` theek un registers ki ginti hai jinme `x` hai, aur register ke andar ke dohraav har register par `c` ko 1 se upar nahi le ja sakte.

Dhyaan do ki pehli line, "har alag id", bhi brute force me saavdhaani maangti hai: bina set ke, unhe har entry ko ab tak mili ids ki list se milaakar dhoondhte ho, jo phir ek scan hai. Brute force ko bhi dohraav hataane padte hain, bas wo dheere karta hai.

Ye kitna dheema hai? Kul `N` entries aur `U` alag ids ke saath, har id `N` entries tak scan karti hai, to ye lagbhag `U · N` steps hai. 5 · 10^4 entries ke 3 registers aur lagbhag 10^5 alag ids ke saath ye lagbhag `10^5 · 1.5 · 10^5 = 1.5 · 10^10` hai. Alag ids ko list scan karke dhoondhne me bhi itna hi lagta hai. Iska hamara C++ version 1 second ki limit ke saamne 3 second se zyada leta hai. Kuch sau entries ke registers ke liye ye theek hai.

Barbaadi kahan hai? Har "kya `x` register `r` me hai?" poore register ko dobara scan karta hai. Register `r` ka hash set ise average O(1) me jawab deta hai. Ya, agar dono sorted hon, to dono par 1 walk saari ids ke liye ek saath jawab de deti hai.

### Optimal

Tally sheet hashing se banao.

1. Har register ke liye uski ids ka set banao. Ye uske andar ke dohraav hata deta hai.
2. Har set ki har id ke liye hash map me `cnt[id]` me 1 jodo. Ab `cnt[id]` un registers ki ginti hai jinme `id` hai.
3. `cnt[id] ≥ 2` wali ids ikattha karo, sort karo, aur ginti aur ids print karo.

Chalo Example 3 chalate hain, `1000000000 1 1`, `1 1000000000`, `1000000000 1 1 1`:

| register | uska set | baad me cnt |
|---|---|---|
| 1 | {1000000000, 1} | 1000000000: 1, 1: 1 |
| 2 | {1, 1000000000} | 1000000000: 2, 1: 2 |
| 3 | {1000000000, 1} | 1000000000: 3, 1: 3 |

Dono ginti 3 hain, jo kam se kam 2 hai, to dono ids rakhi jaati hain, har ek ek baar. Sorted: `1 1000000000`. Ginti 2 hai. Register 3 aur register 1 ki 7 entries ne kuch nahi phulaaya, kyunki har set me har id ek baar thi.

Aur Example 4: register 1 `cnt[30] = cnt[10] = cnt[20] = 1` deta hai, register 2 `cnt[99] = 1` deta hai, register 3 30, 10 aur 20 ko 2 tak le jaata hai. Rakhi gayin: 10, 20, 30. Pair (1, 3) kabhi "bhoola" nahi gaya, kyunki humne pairs me socha hi nahi: har register bas apne ticks jodta hai.

**Ye sahi kyun hai?** Kadam 2 ke baad `cnt[x]` un sets ki ginti hai jinme `x` hai, aur register `r` ke set me `x` theek tab hai jab register `r` me `x` kam se kam ek baar ho. To `cnt[x] ≥ 2` ka matlab theek "kam se kam 2 registers me". Har id map ki ek hi key hai, to wo ek baar print hoti hai, aur aakhri sort output ko badhte kram me rakhta hai.

**Ek saaf variant: sets ki jagah bitmask.** Har register ka set banane ki jagah `mask[id]` rakho aur register `r` ki har entry ke liye `mask[id] |= 1 << r` karo. Dohraav maayne nahi rakhte, kyunki ek hi bit do baar OR karna kuch nahi badalta. Ant me id tab layak hai jab uske mask me 2 ya zyada bits set hon: masks 3, 5, 6 aur 7. Isme 1 map chahiye aur koi set nahi, aur ye ye bhi batata hai ki id kin registers me thi, jo "wo ids print karo jo register 1 aur 3 me hain par 2 me nahi" (mask 5) jaise follow-up me kaam aata hai.

Chalo bitmask ko Example 1 par chalate hain. Register 1 (bit value 1) `mask[5] = 1`, `mask[3] = 1` (do baar, koi badlaav nahi), `mask[9] = 1` set karta hai. Register 2 (bit value 2) `mask[9] = 3`, `mask[7] = 2`, `mask[5] = 3` banata hai. Register 3 (bit value 4) `mask[7] = 6` aur `mask[1] = 4` banata hai. 2 bits set wale masks 3 (5 aur 9 ke liye) aur 6 (7 ke liye) hain. Masks 1 (3 ke liye) aur 4 (1 ke liye) me 1 bit hai. Jawab phir 5 7 9 hai, aur masks ye bhi batate hain ki 7 register 2 aur 3 me hai.

**Ek tasveer jo madad karti hai.** 3 ek doosre par chadhe circles banao, har register ka 1, Venn diagram ki tarah. Har alag id 7 regions me se theek 1 me baithti hai. Jawab un 4 regions ka union hai jo kam se kam 2 circles se dhake hain: "sirf 1 aur 2", "sirf 2 aur 3", "sirf 1 aur 3", aur beech wala, "saare 3". Count map bas har id ke liye batata hai ki uske region ko kitne circles dhakte hain. Tasveer teesre galat raaste ko bhi samjhaati hai: 3 pairwise common lists "1 aur 2", "2 aur 3" aur "1 aur 3" hain, aur har ek me beech wala region shaamil hai. To beech wala 3 baar ginta hai. Numbers me, `m = |1∩2| + |2∩3| + |1∩3| - 2 · |1∩2∩3|`, aur `- 2 · |1∩2∩3|` bhoolna hi theek wo bug hai.

> **Note:** Hash map apni keys kisi kaam ke kram me nahi deta. C++ `unordered_map` me, Java `HashMap` me, aur Python sets me bhi, jo kram dikhta hai wo chhote test par sorted lag sakta hai aur bade par fail ho sakta hai. Jab output sorted chahiye, to sort karo.

**C++.**

```cpp
unordered_map<int, int> cnt;
for (int r = 0; r < 3; r++) {
    unordered_set<int> once(regs[r].begin(), regs[r].end());
    for (int x : once) cnt[x]++;
}
vector<int> ans;
for (auto &kv : cnt)
    if (kv.second >= 2) ans.push_back(kv.first);
sort(ans.begin(), ans.end());
```

Vector ke 2 iterators se `once` banana har entry daalta hai, aur set dohraav gira deta hai. `cnt[x]++` pehli baar key ko value 0 ke saath banata hai, to alag check nahi chahiye.

**Java.**

```java
HashMap<Integer, Integer> cnt = new HashMap<>();
for (int r = 0; r < 3; r++) {
    HashSet<Integer> once = new HashSet<>();
    for (int v : regs[r]) once.add(v);
    for (int x : once) cnt.merge(x, 1, Integer::sum);
}
int[] ans = cnt.entrySet().stream().filter(e -> e.getValue() >= 2).mapToInt(Map.Entry::getKey).toArray();
Arrays.sort(ans);
```

`merge(x, 1, Integer::sum)` ka matlab "agar `x` naya hai to 1 rakho, warna 1 jodo". `Arrays.sort` se `int[]` sort karna tez hai; boxed `Integer` keys sort se pehle saade `int` values me wapas badal di jaati hain.

**Sorting kab behtar auzaar hai?** Ye raha doosra tareeka, bilkul bina hashing ke.

1. Har register sort karo aur uske dohraav (barabar padosi) gira do.
2. 3 saaf registers ko saath rakho aur phir sort karo. Ab alag registers ki barabar ids ek doosre ke paas baithti hain.
3. Sorted list par chalo. 2 ya 3 barabar ids ki kataar 2 ya 3 registers wali id hai: use rakho.

Example 1 par: saaf registers `3 5 9`, `5 7 9`, `1 7` hain. Saath me aur sorted: `1 3 5 5 7 7 9 9`. Lambaai 2 ki kataarein 5, 7 aur 9 hain. Output muft me sorted aata hai.

Jab har register sorted aur saaf ho jaaye to ek aur halka version hai: doosra sort nahi, bas 3 pointers, har register ka 1. Har kadam par 3 pointers ke neeche ki sabse chhoti id dekho, gino kitne pointers use dikhate hain, ginti 2 ya 3 ho to rakho, aur un pointers ko aage badhao. Example 1 par saaf registers `3 5 9`, `5 7 9` aur `1 7` hain:

- Pointers 3, 5, 1 dikhate hain. Sabse chhoti 1 hai, 1 pointer dikhata hai: chhodo, pointer 3 badhao.
- Wo 3, 5, 7 dikhate hain. Sabse chhoti 3 hai, 1 pointer: chhodo, pointer 1 badhao.
- Wo 5, 5, 7 dikhate hain. Sabse chhoti 5 hai, 2 pointers: 5 rakho, pointers 1 aur 2 badhao.
- Wo 9, 7, 7 dikhate hain. Sabse chhoti 7 hai, 2 pointers: 7 rakho, pointers 2 aur 3 badhao.
- Wo 9, 9 dikhate hain, aur register 3 khatam hai. Sabse chhoti 9 hai, 2 pointers: 9 rakho.

Rakhi ids 5, 7, 9 nikalti hain, pehle se sorted. Ye 3-way merge wahi idea hai jo merge sort me milaane ka hai, aur ye tab use karne wala tareeka hai jab registers sorted diye gaye hon, ya hash karne ke liye bahut bade hon.

Trade-off:

- **Samay.** Hashing average O(N) hai, plus jawab sort karne ka O(m log m). Sorting O(N log N) hai. `N = 1.5 · 10^5` par dono limit se bahut neeche hain.
- **Kram.** Output sorted chahiye, to hashing bhi ant me sort karti hai. Sorting wala tareeka kram ko apne kaam ke hisse ki tarah deta hai.
- **Memory aur constants.** Sorting bina hash tables ke saade arrays me chalti hai; Java me iska matlab boxing bhi nahi. Hash tables har id par zyada memory lete hain.
- **Bure cases.** Hash table ko keys ka bura set dheema kar sakta hai; sorting ka koi bura input nahi.
- **Streams.** Agar registers ek-ek entry karke aate aur tumhe turant "kya ye id ab tak 2 registers me hai?" jawab dena hota, to hashing jeetti: sorting ko pehle saara data chahiye.

To is problem ke liye dono achhe hain, aur C me, jahan built-in hash set nahi, sorting wala tareeka swabhavik hai. Hamara C solution wahi use karta hai. Is chapter ki seekh hai dono jaano aur output aur input ki zaroorat dekh kar chuno.

**Complexity ke dabbe.** Brute force O(U · N) hai. O(N log N) sorting hai, jo chalti hai. O(N) ke liye har entry par O(1) kaam chahiye, jo hashing average me deti hai, plus jawab ka sort. O(N) se neeche nahi ja sakte, kyunki har entry padhni padti hai.

## Code likho

Code se pehle sanity checks:

- Kya register ke andar ke dohraav ginne se pehle hataaye gaye (ya bematlab kiye gaye)?
- Kya har register apne ticks jodta hai, taaki registers ka koi pair na chhoote?
- Kya har rakhi id ek baar print hoti hai, saare 3 registers me ho tab bhi?
- Kya print se pehle jawab sorted hai?
- Jab `m = 0`, kya sirf `0` print hota hai?
- Kya lambi output line 1 string me bani hai, aur kya input tez padha ja raha hai?

**Brute force ke saath test karo.** 1 se 8 ids ke 3 random registers banao, ids 1 se 6 tak taaki dohraav aur sharing aam hon, aur tez jawab ko brute force se milao. Chhoti ids ke saath "sirf 1 register me dohraai", "saare 3 me" aur "sirf register 1 aur 3 me" lagbhag har run me aate hain, to saare 3 galat raaste jaldi fail hote hain.

[[code-tabs]]

C++, Java, Python aur JavaScript versions har register ka set aur count map use karte hain, phir jawab sort karte hain. C version sorting wala tareeka use karta hai: har register sort karo, har id ki 1 copy rakho, 3 saaf registers ko saath sort karo, aur 2 ya 3 ki kataarein rakho. JavaScript ko compare function `(p, q) => p - q` ke saath sort karna padta hai, kyunki uska default sort numbers ko text ki tarah milaata hai, jo 10 ko 9 se pehle rakh dega.

## Jaancho aur seekho

Chalo code ko Sample 1 par chalate hain. Har frame 1 tick hai: 1 register ke set ki ek id, aur tick ke baad uski ginti.

[[visual:in-two-of-three-registers-dry-run]]

Count map ant me ids 1 aur 3 ke liye 1, aur 5, 7 aur 9 ke liye 2 hai. Register 1 ka dohraaya 3 ek baar tick hua. Rakhi ids, sorted, 5 7 9 hain.

**Time complexity:** 3 sets aur count map banane me average O(N), plus `m` rakhi ids sort karne me O(m log m). `N = 1.5 · 10^5` ke liye ye kuch laakh hash operations hain, brute force ke lagbhag `1.5 · 10^10` steps ke saamne. Sorting wala tareeka O(N log N) hai.

**Space complexity:** sets aur map ke liye O(N).

Dilchasp observations:

- **Jagahein gino, entries nahi.** Har jagah ka set (ya har jagah ka bit) "entries" ko "jagahon" me badal deta hai.
- **Ticks me sochna pairs me sochne se behtar hai.** Har register par 1 jodna saare 3 pairs, aur "saare 3" bhi, bina kisi khaas case ke sambhaal leta hai.
- **Bitmask batata hai kaunsi jagahein, sirf kitni nahi.** `mask |= 1 << r` dohraav muft me sambhaal leta hai.
- **Hashing kram kho deti hai.** Jab output sorted chahiye, to sort hal ka hissa hai.
- **Sorting akele poora hal hai.** Sort, saaf, merge, aur kataarein gino: bina hashing, sorted output.

Humne ise kaise test kiya:

- Linear searches wale brute force ne har chhota test check kiya.
- Sirf 1 register me kai baar likhi id entries ginna pakadti hai.
- Aise registers jahan sirf register 1 aur 3 ids share karte hain, bhoola hua pair pakadte hain.
- Saare 3 registers wali ids id ko 3 baar print karna pakadti hain.
- Ghatte kram me likhe registers check karte hain ki output sorted hai.
- Wahi 5 · 10^4 ids wale 3 registers sabse lamba output dete hain, aur bina kuch common wale 3 registers khaali jawab.
- Lagbhag 10^5 alag ids wale bade registers linear search pakadte hain.

Aam galtiyan:

- Registers ki jagah entries ginna.
- Registers ke 3 me se sirf 2 pairs milaana.
- Id ko har us pair ke liye ek baar print karna jisme wo hai.
- Sorted kram ki jagah hash kram me print karna.
- `m = 0` par khaali doosri line print karna, ya kuch bhi print na karna.
- Pehle saare 3 registers ka 1 set banana: ye dohraav hata deta hai, par ye bhi bhool jaata hai ki har id kis register se aayi, to ab kuch gina nahi ja sakta.
- JavaScript me numbers ko text ki tarah sort karna, jo 10 ko 9 se pehle rakhta hai.

Is chapter ke jude problems: `distinct-value-pairs-target` (alag pairs ginna, jahan sorting bhi asli vikalp hai), `longest-consecutive-roll-numbers` (values ka set, phir ek walk) aur `next-number-present-count` (set har element ke liye "kya wo hai?" ka jawab deta hai).

Interview ke follow-ups:

- **Agar `R` registers hon aur sawaal "unme se kam se kam `t` me" ho?** Wahi count map chalta hai: har register ka 1 set, `cnt ≥ t` rakho. Bitmask ke saath bits popcount se gino (`long long` mask me 64 registers tak).
- **Agar registers pehle se sorted hon?** Sets chhodo: 3 pointers ek saath chalao, hamesha sabse chhoti current id par, aur gino kitne registers me wo hai. O(N), O(1) extra memory ke saath.
- **Agar ids chhoti hon, maan lo zyada se zyada 10^6?** Hash map ki jagah id se index hone wala counts (ya masks) ka saada array lo, aur array par chalkar jawab kram se padho: na hashing, na sort.
- **Agar sirf 1 register wali ids chahiye?** `cnt == 1` rakho, ya masks 1, 2 aur 4, jo ye bhi batate hain ki kaunsa register.
- **Agar registers memory ke liye bahut bade hon?** Har ek ko disk par sort karo, phir 3 sorted files ko 3 pointers se merge karo, sorted wale follow-up ki tarah.

**Revision card:** har register ka set (ya `mask |= 1 << r`); `cnt[id]` = registers ki ginti; 2 ya 3 rakho; sort; `m` print karo, phir ids. O(N + m log m), ya sort-saaf-merge O(N log N) me. Jaal: entries ginna, pair (1, 3) bhoolna, 3 baar print karna, bina sort ka output.

**Jab sawaal jagahein ginta hai, to pehle har jagah ko ek baar ginwaao, phir jagahein jodo; aur jab jawab sorted chahiye, to poochho ki kya akele sorting poora kaam kar deti.**
