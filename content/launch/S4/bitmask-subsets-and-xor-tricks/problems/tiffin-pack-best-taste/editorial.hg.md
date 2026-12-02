## Samasya

**`n ≤ 20` dishes di gayi hain, har ek ka wazan `w[i]` aur taste `t[i]`. `q` sawaalon ke jawab do: ek dabba jo zyada se zyada `C` gram le ja sakta hai, uske liye dishes ke us set ka sabse bada kul taste print karo jiska kul wazan zyada se zyada `C` hai.**

```
Input:
3 4
4 6
3 4
2 5
8
3
1
20

Output:
11
5
0
15
```

Dish 0 ka wazan 4 aur taste 6 hai, dish 1 ka wazan 3 aur taste 4, dish 2 ka wazan 2 aur taste 5. 8 gram me dishes 0 aur 2 ka wazan 6 hai aur taste 11. 3 gram me akeli dish 2 ka taste 5 hai. 1 gram me kuch fit nahi hota, to jawab 0 hai. 20 gram me saari 3 dishes fit hoti hain, taste 15.

## Samasya samjho

Ye textbook wala knapsack problem lagta hai, aur hai bhi. Par constraints ke 2 numbers sab badal dete hain: **`n` zyada se zyada 20 hai**, aur wazan **`10^9`** tak jaate hain. Pehla ek tohfa hai, aur doosra aam darwaza band kar deta hai.

Aam knapsack table me har mumkin wazan ka 1 column hota hai. Yahan ek wazan ek arab gram ho sakta hai, aur capacity `2 · 10^10` ho sakti hai. Itne columns wali table kisi memory me nahi samaati. To textbook table bahar. Kya bacha? Sirf 20 dishes ke saath alag-alag packs ki ginti `2^20 = 1048576` hai, lagbhag das lakh. **Das lakh packs itne kam hain ki unhe list kiya ja sake, har ek ko.** Yahi darwaza ye chapter kholta hai.

Chalo hisson ke naam rakhte hain.

- **Pack** dishes ka ek set hai. Hum use **mask** ki tarah likhte hain: bit `i` 1 hai jab dish `i` pack me hai. Bits 0 se gine jaate hain, sabse neecha bit pehle. Dish 0 bit 0 hai, jiski keemat 1 hai; dish 2 bit 2 hai, jiski keemat 4 hai.
- **Pack ka wazan** uski dishes ke `w[i]` ka jod hai, aur **uska taste** `t[i]` ka jod.
- **Sawaal** ek capacity `C` deta hai. Pack fit hota hai jab uska wazan `≤ C` ho. Jawab fit hone wale packs me best taste hai.

Ye rahe Sample 1 ke saare 8 packs:

| mask | binary | dishes | wazan | taste |
|---|---|---|---|---|
| 0 | 000 | koi nahi | 0 | 0 |
| 1 | 001 | 0 | 4 | 6 |
| 2 | 010 | 1 | 3 | 4 |
| 3 | 011 | 0, 1 | 7 | 10 |
| 4 | 100 | 2 | 2 | 5 |
| 5 | 101 | 0, 2 | 6 | 11 |
| 6 | 110 | 1, 2 | 5 | 9 |
| 7 | 111 | 0, 1, 2 | 9 | 15 |

`C = 8` ke liye mask 7 (wazan 9) ko chhodkar saare packs fit hote hain. Unme best taste 11 hai, mask 5. Dhyan do ki mask 3 bhaari hai (7 gram) par uska taste kam hai (10). **Bhaari pack hamesha behtar pack nahi hota.** Ye yaad rakhna; yahi is problem ka jaal hai.

> **Note:** Khaali pack, mask 0, ek asli pack hai. Uska wazan 0 hai, to wo har capacity me fit hota hai, `C = 0` me bhi. Isiliye har sawaal ka jawab hai, aur isiliye jab koi dish fit na ho to jawab 0 hai.

Hal ka dhaancha, hal jaane se pehle:

```
read n, q and the dishes -> prepare something from all 2^n packs -> answer each C fast -> print q lines
```

### Input ke sawaal

- Kitni dishes? **1 se 20 tak.**
- Kitne sawaal? **1 se 5 · 10^4 tak.**
- Wazan aur taste kitne bade? **1 se 10^9 tak.** Kabhi 0 nahi, to har dish kuch jodti hai.
- Capacity kitni badi? **0 se 2 · 10^10 tak.** Ye `int` ki had se zyada hai, to use padhne ke liye bhi 64-bit type chahiye.
- Kya 2 dishes same ho sakti hain? **Haan.** Same wazan aur taste wali 2 dishes bhi 2 alag dishes hain, aur pack dono le sakta hai.

### Output ke sawaal

- Kitni lines? **Har sawaal ki 1, `q` lines.**
- Kya jawab 0 ho sakta hai? **Haan,** jab har dish `C` se bhaari ho.
- Jawab kitna bada ho sakta hai? Zyada se zyada `20 · 10^9 = 2 · 10^10`, saari 20 dishes sabse bade taste par. **Iske liye 64 bits chahiye:** C++ me `long long`, Java me `long`. Wazan bhi isi tarah judte hain, to pack ke wazan ko bhi 64 bits chahiye.

Ab task pata hai. Chalo hal dhoondhte hain.

## Hal tak pahuncho

Chalo kuch sawaal haath se hal karte hain.

**Example 1:** Sample 1, dishes `(4, 6)`, `(3, 4)`, `(2, 5)` aur capacities 8, 3, 1, 20 → `11`, `5`, `0`, `15`.

**Kyun ye example?** Isme jaal pehle se bana hai: 8 gram me fit hone wala sabse bhaari pack (mask 3, 7 gram, taste 10) sabse swaadisht nahi hai (mask 5, 6 gram, taste 11). Isme ek capacity aisi bhi hai jisme kuch fit nahi hota (1 gram) aur ek jisme sab fit hota hai (20 gram).

**Example 2:** 1 dish `(5, 7)`, capacities 4 aur 5 → `0`, `7`.

**Kyun ye example?** Capacity 5 theek dish ka wazan hai. Statement kehta hai ki capacity ke barabar wazan fit hota hai, to jawab 7 hai, 0 nahi. Yahi wo jagah hai jahan `<` aur `≤` alag ho jaate hain.

**Example 3:** 3 dishes, har ek `(10^9, 10^9)`, capacities 3000000000 aur 2999999999 → `3000000000`, `2000000000`.

**Kyun ye example?** Saari 3 dishes milkar 3 arab gram ki hain. Ye `2^31 − 1 = 2147483647` se zyada hai, to jo hal wazan 32-bit `int` me rakhta hai use negative wazan dikhta hai aur wo ise galat karta hai.

**Example 4:** 3 dishes `(1, 10)`, `(5, 1)`, `(5, 1)`, capacity 10 → `11`.

**Kyun ye example?** Dishes 1 aur 2 ka pack theek 10 ka hai aur uska taste sirf 2 hai. Dishes 0 aur 1 ka pack 6 ka hai aur taste 11. Phir se best pack fit hone wala sabse bhaari pack nahi hai, aur yahan farak bada hai.

Chalo mask 0 se shuru karte hain aur Example 1 haath se banate hain, 1 pack ek baar me.

- Mask 0 khaali hai: wazan 0, taste 0.
- Mask 1 akeli dish 0 hai: wazan 4, taste 6.
- Mask 2 akeli dish 1 hai: wazan 3, taste 4.
- Mask 3 dishes 0 aur 1 hai. Dono ko dobara jodne ki zaroorat nahi: mask 3 mask 2 plus dish 0 hai. To uska wazan `3 + 4 = 7` aur taste `4 + 6 = 10` hai.
- Mask 4 akeli dish 2 hai: wazan 2, taste 5.
- Mask 5 mask 4 plus dish 0 hai: wazan `2 + 4 = 6`, taste `5 + 6 = 11`.
- Mask 6 mask 4 plus dish 1 hai: wazan `2 + 3 = 5`, taste `5 + 4 = 9`.
- Mask 7 mask 6 plus dish 0 hai: wazan `5 + 4 = 9`, taste `9 + 6 = 15`.

Phir sawaal. `C = 8` ke liye wazan `≤ 8` wali har row dekho aur sabse bada taste lo: 11. `C = 3` ke liye: masks 0, 2 aur 4 fit hote hain, taste 0, 4 aur 5, to 5. `C = 1` ke liye: sirf mask 0, to 0. `C = 20` ke liye: sab, to 15.

Observations:

- **Har pack ek chhota pack plus 1 dish hai.** Haath wale run me har mask "bina sabse neechi dish wala mask" plus wo dish tha. Chhota mask ek chhota number hai, to wo pehle hi ban chuka tha.
- **Sawaal ko sirf wazan `≤ C` se matlab hai.** Agar packs ko wazan se sort karein, to fit hone wale packs theek sorted list ka ek prefix hain.
- **Jawab us prefix ka best taste hai.** Prefix ke aakhri pack ka taste nahi: usme kahin bhi best wala.
- **Packs sawaal par tike nahi hain.** Saare 4 sawaalon ne same table use ki. Sirf kaatne ki jagah khiski.

**Pehle ek galat mod.** Packs ko wazan se sort karne ke baad lagta hai ki fit hone wala aakhri pack lo aur uska taste print karo: "jo sabse bhaari pack le ja sakti hoon wahi sabse bhara hai, to wahi best hoga". Example 1 me `C = 8` par sorted wazan `0, 2, 3, 4, 5, 6, 7, 9` hain, aur fit hone wala aakhri 1 hai 7, mask 3, taste 10. **Par ye galat jawab deta hai!** Jawab 11 hai, mask 5 se, jiska wazan 6 hai. Wazan aur taste bandhe hue nahi hain: ek bhaari dish ka taste bahut kam ho sakta hai. **Seekh: jab sawaal kisi range me best value maange, to kisi aur key ka sorted order range ke ant me best value nahi deta. Ab tak ki best value rakho, ek prefix maximum.**

**Ek doosra galat mod.** Binary search me koi `weight < C` likh deta hai kyunki "dabba chhalakna nahi chahiye". Example 2 me `C = 5` par dish ka wazan theek 5 hai aur wo bahar ho jaati hai, to jawab 0 aata hai. **Par ye galat jawab deta hai!** Statement kehta hai ki capacity ke barabar wazan fit hota hai. **Seekh: "zyada se zyada" ko `≤` padho aur exact boundary ko ek sample se test karo, har baar.**

### Brute force

Seedha tareeka: har sawaal ke liye saare `2^n` masks par chalo, har mask ki dishes bit by bit jodo, aur fit hone walon me best taste rakho.

```
for each capacity C:
    best = 0
    for mask = 0 .. 2^n - 1:
        weight = taste = 0
        for i = 0 .. n - 1:
            if bit i of mask is 1: weight += w[i], taste += t[i]
        if weight <= C: best = max(best, taste)
    print best
```

Ye saaf taur par sahi hai: har pack try hota hai, aur fit hone wala best rakha jaata hai. Ye 64-bit sums use karta hai.

Ye kitna dheema hai? Har sawaal `2^n · n` steps leta hai: `1048576 · 20`, lagbhag `2 · 10^7`. Akele 1 sawaal ke liye ye theek hai. Par sawaal `5 · 10^4` tak hain, to kul lagbhag `10^12` steps. Tez machine bhi ek second me lagbhag `10^9` simple steps karti hai, to isme kai minute lagenge jabki limit 1 second hai. Ye chhote tests ka accha checker hai, isse zyada kuch nahi.

Barbaadi kahan hai? 2 jagah. Pehli, 1 sawaal ke andar, har mask ka jod shuru se dobara banta hai, har ek ke `n` steps, jabki zyadatar kaam ek chhote mask ke liye ho chuka tha. Doosri, sawaalon ke beech, wahi `2^n` packs baar baar list hote hain, jabki wo kabhi badalte nahi. Dono barbaadiyan hat sakti hain.

### Optimal

**Step 1: har pack O(1) me, sabse neeche set bit se.** Koi bhi non-empty mask lo. Uska sabse neecha set bit `low = mask & -mask` hai. Two's complement me `-mask` sabse neeche 1 ke upar ke har bit ko palat deta hai aur us 1 ko rakhta hai, to AND theek sabse neecha 1 chhodta hai. Us bit ki dish `i` hai, `low` ke trailing zeros ki ginti. Use hatao: `rest = mask ^ low`. Ab `rest` `mask` se chhota number hai, to agar masks badhte order me bharein, to `rest` pehle se ban chuka hai:

```
wsum[mask] = wsum[rest] + w[i]
tsum[mask] = tsum[rest] + t[i]
```

Ye har mask par `n` ki jagah 1 jod hai, to saare `2^n` packs lagbhag `10^6` steps lete hain.

Chalo ise mask 6 = `110` par check karte hain. Binary me `-6` `...010` par khatam hota hai, to `6 & -6 = 010 = 2`, sabse neecha set bit. `i = 1`, dish 1. `rest = 6 ^ 2 = 4 = 100`, jo akeli dish 2 hai, pehle se bani hui: wazan 2, taste 5. To mask 6 ka wazan `2 + 3 = 5` aur taste `5 + 4 = 9` hai. Haath wale run jaisa hi.

**Step 2: packs ko wazan se sort karo.** Sort ke baad capacity `C` me fit hone wale packs list ka ek prefix hain: wazan `≤ C` wale aakhri 1 tak ke saare packs.

**Step 3: prefix maximum rakho.** Sorted packs par halke se bhaari ki taraf chalo aur ab tak ka best taste rakho. `C` ka jawab prefix ke ant par wahi running best hai. Hum ise chhote roop me rakhte hain: pack tabhi rakhte hain jab uska taste har halke pack se behtar ho, aur uska wazan `ws` me aur taste `bs` me likhte hain. Shuruaat khaali pack se: `ws[0] = 0` aur `bs[0] = 0`. Jis pack ka taste ab tak ke best se behtar nahi wo kabhi jawab nahi ban sakta, kyunki ek halka pack kam se kam utna hi swaadisht hai, to use chhod dete hain.

Example 1 me sorted packs ye hain:

| wazan | 0 | 2 | 3 | 4 | 5 | 6 | 7 | 9 |
|---|---|---|---|---|---|---|---|---|
| taste | 0 | 5 | 4 | 6 | 9 | 11 | 10 | 15 |
| rakha? | haan | haan | nahi | haan | haan | haan | nahi | haan |

To `ws = 0, 2, 4, 5, 6, 9` aur `bs = 0, 5, 6, 9, 11, 15`. Wazan 3 wala pack (taste 4) chhoot jaata hai kyunki wazan 2 wala pack pehle se 5 taste deta hai. Wazan 7 wala pack (taste 10) chhoot jaata hai kyunki wazan 6 wala pack pehle se 11 deta hai. Har `bs[k]` zyada se zyada `ws[k]` wazan wale kisi bhi pack ka best taste hai, aur `bs` sirf badhta hai.

**Step 4: har sawaal ek closed binary search se.** Aakhri `k` dhoondho jiske liye `ws[k] ≤ C`. `ws` sorted hai, to ye binary search hai. Hum is module ka closed template use karte hain: `lo = 0`, `hi = len - 1`, ek answer variable `k`, aur loop `while (lo <= hi)`. Jab `ws[mid] ≤ C`, to `mid` ek candidate hai, to `k = mid` aur `lo = mid + 1` se right dekhte hain; warna `hi = mid - 1` se left. Kyunki hamesha `ws[0] = 0 ≤ C`, `k` 0 se shuru hota hai aur hamesha valid hai. Jawab `bs[k]` hai.

Chalo Example 1 ke sawaal chalaate hain:

- `C = 8`: aakhri `ws[k] ≤ 8` hai `ws[4] = 6`, to jawab `bs[4] = 11`.
- `C = 3`: aakhri `ws[k] ≤ 3` hai `ws[1] = 2`, to `bs[1] = 5`.
- `C = 1`: sirf `ws[0] = 0` fit hota hai, to `bs[0] = 0`.
- `C = 20`: sab fit, `ws[5] = 9`, to `bs[5] = 15`.

Saare 4 haath wale run se milte hain.

> **Note:** 2 packs ka wazan same ho sakta hai. Tab sort kisi ko bhi pehle rakh sakta hai. Agar zyada swaadisht 1 pehle aaye, to doosra chhoot jaata hai. Agar kam swaadisht 1 pehle aaye, to dono same wazan ke saath rakhe jaate hain, aur binary search, jo aakhri `ws[k] ≤ C` leta hai, zyada swaadisht 1 par pahunchta hai. Dono tarah jawab sahi hai, to sort ko tie ka koi niyam nahi chahiye.

**C++.**

```cpp
for (int mask = 1; mask < full; mask++) {
    int low = mask & -mask;
    int i = __builtin_ctz(low);
    int rest = mask ^ low;
    wsum[mask] = wsum[rest] + w[i];
    tsum[mask] = tsum[rest] + t[i];
}
// sort the masks by wsum, then keep a pack only if tsum beats bs.back()
int lo = 0, hi = (int)ws.size() - 1, k = 0;
while (lo <= hi) {
    int mid = lo + (hi - lo) / 2;
    if (ws[mid] <= cap) { k = mid; lo = mid + 1; }
    else hi = mid - 1;
}
long long ans = bs[k];
```

`__builtin_ctz` trailing zeros ginta hai, jo sabse neeche set bit ka index hai. `wsum` aur `tsum` `vector<long long>` hain, to `wsum[rest] + w[i]` ek 64-bit jod hai.

**Java.**

```java
for (int mask = 1; mask < full; mask++) {
    int low = mask & -mask;
    int i = Integer.numberOfTrailingZeros(low);
    int rest = mask ^ low;
    wsum[mask] = wsum[rest] + w[i];
    tsum[mask] = tsum[rest] + t[i];
}
// key = (weight << 20) | mask sorts the packs by weight with a plain long sort
int lo = 0, hi = len - 1, k = 0;
while (lo <= hi) {
    int mid = lo + (hi - lo) / 2;
    if (ws[mid] <= cap) { k = mid; lo = mid + 1; }
    else hi = mid - 1;
}
long ans = bs[k];
```

Java me das lakh `Integer` objects ko comparator ke saath sort karna dheema hai. Ek trick ise tez rakhti hai: wazan `2^35` se neeche hai (zyada se zyada `2 · 10^10`), aur mask `2^20` se neeche. To `(weight << 20) | mask` `2^55` se neeche hai aur `long` me aata hai. In longs ko `Arrays.sort` se sort karna wazan se sort karta hai, aur neeche ke 20 bits mask wapas dete hain.

**Ye sahi kyun hai?** Har pack theek ek baar banta hai, ek aise pack se jo pehle se sahi tha, to har `wsum` aur `tsum` sahi hai. `C` me fit hone wale packs theek wazan `≤ C` wale sorted packs hain, ek prefix. Rakhi hui list har rakhe gaye wazan ke liye us wazan tak ke saare packs ka best taste rakhti hai, aur chhoota hua pack kabhi kisi rakhe gaye halke pack se behtar nahi hota. Binary search prefix ka ant dhoondhta hai, to `bs[k]` fit hone wale saare packs ka best taste hai.

**Complexity boxes.** Brute force `O(q · 2^n · n)` hai. Packs banana `O(2^n)` hai, sort `O(2^n · n)` hai (kyunki `log 2^n = n`), aur har sawaal `O(log 2^n) = O(n)`. To kul `O(2^n · n + q · n)`, limits par lagbhag `2 · 10^7 + 10^6` steps. Kya sort se bach sakte hain? Aam taur par nahi: wazan kuch bhi ho sakte hain, aur sort hi "wazan `≤ C`" ko prefix banata hai. Agle stage ka meet-in-the-middle idea dishes ko 2 hisson me baantkar `n = 40` tak pahunchta hai; `n ≤ 20` ke saath iski zaroorat nahi.

## Code likho

Agar 4 steps saaf hain, to code chhota hai. Pehle sanity checks:

- Kya masks 1 se `2^n − 1` tak jaate hain, aur mask 0 wazan 0 aur taste 0 par chhoda gaya hai?
- Kya `rest = mask ^ low` (ya `mask & (mask − 1)`) hai, taaki wo `mask` se chhota ho aur pehle se bhara ho?
- Kya `wsum`, `tsum`, `ws`, `bs` aur capacity sab 64-bit hain?
- Kya rakhi hui list khaali pack se shuru hoti hai, taaki `k = 0` hamesha valid ho?
- Kya test `ws[mid] <= cap` hai, `≤` ke saath, `<` nahi?
- Kya jawab `bs[k]` hai, prefix maximum, na ki 1 sorted pack ka taste?
- Kya input tez padha jaata hai, aur output 1 string me banta hai?

**Memory ke baare me.** `2^20` 64-bit numbers ke 4 arrays 32 MB hain, 256 MB ke kaafi andar. Rakhi hui list zyada se zyada `2^20 + 1` entries ki hai, aur aam taur par bahut chhoti.

**Java aur C++ me `mask & -mask` ke baare me.** `2^20` se neeche ke `int` mask ke liye `-mask` theek hai: koi overflow nahi, kyunki `mask` sabse chhote `int` se bahut door hai. Python me integers 32-bit nahi hote, par `mask & -mask` phir bhi kisi bhi positive `mask` ka sabse neecha set bit deta hai, kyunki Python negative numbers ko aise maanta hai jaise unke aage anant 1 bits hon.

**Packs banane ka ek aur tareeka.** Sabse neeche bit ki jagah kuch log packs doubling se banate hain: list `[0]` se shuru karo; har dish ke liye list ki ek copy jodo jisme wo dish judi ho. `n` dishes ke baad list me `2^n` entries hain, aur entry `mask` theek pack `mask` hai, kyunki round `i` me judi dish list ke upar wale aadhe me baithti hai, jahan bit `i` 1 hai. Dono tareeke `O(2^n)` lete hain. Sabse neeche bit wala tareeka mask by mask chalta hai, jise dobara use karna aasaan hai jab har mask ke liye koi aur value bharni ho, jaise is chapter ki ek aage wali problem me sabse kam switches.

**Brute force ke khilaaf test karo.** 8 dishes tak aur chhote wazan wale random inputs ka stress test heaviest-fit bug turant pakadta hai, kyunki lagbhag har random input me ek bhaari par pheeka pack hota hai. 1 se 20 tak ke wazan lo, taaki kai packs ka wazan same ho aur ties test hon. `int` overflow ke liye jaan boojhkar bade values chahiye, jo Sample 3 karta hai.

[[code-tabs]]

C++ aur Java code step by step milte hain: dishes padho, `wsum` aur `tsum` sabse neeche bit se banao, sort karo, prefix maximum rakho, aur har sawaal closed binary search se do. C version Java ki tarah packed keys ko `qsort` se sort karta hai. JavaScript numbers ko 64-bit floats me rakhta hai, jo lagbhag `9 · 10^15` tak ke poore numbers theek rakhte hain, aur hamare totals `2 · 10^10` se neeche rehte hain, to wahan saade numbers safe hain.

## Jaancho aur seekho

Chalo code ko Sample 1 par chalaate hain. Hum dekhte hain ki har pack bina sabse neechi dish wale pack se kaise banta hai, aur phir har capacity ka jawab rakhe hue packs par binary search se kaise milta hai.

[[visual:tiffin-pack-dry-run]]

7 non-empty packs ke wazan 4, 3, 7, 2, 6, 5 aur 9 hain. Sort ke baad rakhe hue wazan 0, 2, 4, 5, 6, 9 hain aur best taste 0, 5, 6, 9, 11, 15, aur 4 sawaal 11, 5, 0 aur 15 print karte hain.

**Time complexity:** packs banane me `O(2^n)`, unhe sort karne me `O(2^n · n)`, aur binary search ke liye har sawaal par `O(n)`, to kul `O(2^n · n + q · n)`. `n = 20` aur `q = 5 · 10^4` par ye lagbhag `2 · 10^7` steps hain, jabki brute force ke lagbhag `10^12`.

**Space complexity:** pack arrays aur rakhi hui list ke liye `O(2^n)`.

Dilchasp observations:

- **Chhota `n` ek ishaara hai.** `n ≤ 20` ka matlab lagbhag hamesha "saare `2^n` subsets list karo" hai. `n ≤ 40` ka matlab "2 hisson me baanto". Chhote `n` ke saath bade wazan classic knapsack ki wazan table ko bahar kar dete hain.
- **Sabse neecha set bit har mask ko ek chhote 1 se jodta hai.** `mask & -mask` aur `mask ^ low` ek parent dete hain jo masks ke badhte order me pehle se bana hota hai. Zyadatar mask loops ki neev yahi hai.
- **Sort ek shart ko prefix bana deta hai.** "Wazan `≤ C`" ban jaata hai "pehle `k + 1` packs", aur prefix ka best ek prefix maximum hai.
- **Packs chhodna safe hai.** Jo pack kisi doosre pack se bhaari hai aur zyada swaadisht nahi, wo kabhi jawab nahi hota. Rakhi hui list ek seedhi hai: wazan upar jaate hain aur taste upar jaate hain.
- **Khaali pack ek sentinel hai.** Index 0 par uske hone se binary search kabhi fail nahi hota aur kisi special case ki zaroorat nahi.

Humne kaise test kiya:

- Brute force ne 10 dishes tak ke har chhote test ko check kiya.
- Random pack ke wazan ke barabar capacities `≤` ki jagah `<` ko pakadti hain.
- Aisi dishes jinka taste wazan badhne par girta hai, heaviest fit ko lagbhag har baar galat karti hain.
- `10^9` gram aur taste wali dishes, `2 · 10^10` tak ki capacities ke saath, 32-bit totals tod deti hain.
- Sirf 3 alag wazan wali dishes bahut saare ties banati hain.
- Wazan `2^i · 1000` har pack ko apna alag wazan dete hain.
- `5 · 10^4` sawaalon ke saath 20 dishes har sawaal par saare packs ke scan ka time khatam kar deti hain.

Aam galtiyan:

- Us tak ke best taste ki jagah fit hone wale sabse bhaari pack ka taste print karna.
- Capacity ke saath `≤` ki jagah `<` use karna.
- Pack totals ya capacity ko 32-bit `int` me rakhna.
- Khaali pack bhool jaana, to `C = 0` ya chhoti capacity ka koi jawab nahi aur binary search `-1` lautata hai.
- Har pack ko saare sawaalon ke loop ke andar saare `n` bits ke loop se banana.
- Bade `n` ke saath `1 << n` bahut chhote type me likhna; yahan `n ≤ 20` hai, to `int` theek hai.

Is chapter ki related problems: `menu-mask-decoder` (1 mask se dishes padho), `submask-listing` (sirf ek mask ke submasks par chalo) aur `panel-switch-fewest-presses` (har mask ke liye ek value sabse neeche bit se bharo, phir table se kai queries ke jawab do).

Interview follow-ups:

- **Agar har dish kai baar li ja sake to?** Tab masks packs ko nahi batate, aur ye unbounded knapsack ban jaata hai. Bade wazan ke saath ye ek alag, mushkil problem hai.
- **Agar `n` 40 ho to?** `2^40` bahut zyada hain. Dishes ko 20 ke 2 hisson me baanto, har hisse ke packs list karo, aur 1 hisse ke har pack ke liye doosre hisse me best saathi binary search se dhoondho. Ye meet-in-the-middle hai, agle stage me.
- **Agar wazan chhote hon, maan lo kul milakar zyada se zyada 1000?** Tab wazan par classic knapsack table, `O(n · W)`, zyada aasaan hai aur kisi bhi `n` ke liye chalti hai.
- **Agar sawaal ye bhi kahe "theek `k` dishes"?** Packs ko set bits ki ginti se group karo, aur har ginti ke liye alag sorted list aur prefix maximum rakho.
- **Agar sawaal minimum taste ke saath aayein aur sabse halka pack maangein?** Taste se ulti taraf sort karo aur wazan ka suffix minimum rakho; wahi seedhi, doosri taraf se padhi hui.

**Revision card:** `n ≤ 20` → saare `2^n` masks list karo; `sum[mask] = sum[mask ^ low] + item[ctz(low)]`; wazan se sort; taste ka prefix maximum; aakhri wazan `≤ C` ke liye closed binary search; 64-bit sums; kabhi heaviest fit nahi, kabhi `<` nahi.

**Jab sawaal kisi limit ke neeche wale items me best value maange, to limit se sort karo aur ab tak ki best value rakho; limit ke neeche ka aakhri item best wala nahi hota.**
