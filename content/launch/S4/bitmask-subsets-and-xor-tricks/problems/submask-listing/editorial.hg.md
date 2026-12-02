## Samasya

**`q` masks `m` diye hain. Har mask ke liye print karo ki uske kitne submasks hain, phir sab ko ghatte order me, 0 par khatam karke. `m` ka submask aisa number `s` hai jiske saare set bits `m` me bhi set hon.**

```
Input:
2
5
6

Output:
4
5 4 1 0
4
6 4 2 0
```

5 base 2 me `101` hai, bits 0 aur 2 set. Uske submasks un 2 bits me se kuch rakhte hain: `101 = 5`, `100 = 4`, `001 = 1` aur `000 = 0`. Ye `2^2 = 4` submasks hain. 6 `110` hai, bits 1 aur 2 ke saath, aur uske submasks 6, 4, 2 aur 0 hain.

## Samasya samjho

`menu-mask-decoder` me humne dekha ki mask ek set hai: bit `i` 1 hai jab item `i` andar ho. Bits right se 0 se number hote hain. Tab **submask** bas ek **subset** hai: `s` `m` ka submask hai jab `s` ka har item `m` me bhi ho. Bit ki bhasha me, `s` me aisa koi bit nahi jo `m` me na ho, aur ise 1 step me test kar sakte hain: **`(s & m) == s`**. AND `s` ke wo bits rakhta hai jo `m` me bhi hain; agar kuch nahi khoya, to `s` `m` ke andar tha.

Kahani me `m` items ka combo pack hai, aur submask kuch items nikaal kar bana chhota pack hai. Kuch na nikaalo to khud `m` milta hai, aur sab nikaal do to khaali pack 0. Dono gine jaate hain.

Kitne submasks hain? Agar `m` me `k` set bits hain, to un `k` bits me se har ek alag se reh sakta hai ya ja sakta hai, aur har doosra bit 0 hi rehna chahiye. To **theek `2^k`** submasks hain, jahan `k` `m` ka **popcount** hai, uske set bits ki ginti. `m = 0` ke liye `k = 0` aur `2^0 = 1` submask hai, khud 0.

Wo details jin par output tika hai:

- **Dono sire shaamil hain:** khud `m` (pehla print hone wala) aur 0 (aakhri).
- **Ghatta order.** Sabse bada submask `m` hai, aur sabse chhota 0.
- **Har mask ki 2 lines:** pehli par ginti `2^k`, doosri par list.
- **Kul output ki seema hai.** Saare masks par `2^k` ka jod zyada se zyada `8 · 10^4` hai, to output limit me aata hai. Phir bhi ek akele mask ke `2^16 = 65536` tak submasks ho sakte hain.

Solution ka dhaancha:

```
for each mask m: print 2^popcount(m) -> walk s = m, then the next smaller submask, ... down to 0 -> print them
```

> **Note:** "Submask" ka matlab hai "mask ki tarah likha subset". Test `(s & m) == s` kehta hai "s me m ke bahar koi bit nahi", aur `k` set bits wale mask ke theek `2^k` submasks hote hain, `m` se 0 tak.

### Input ke baare me sawaal

- Kitne masks? **1 se 2 · 10^4 tak.**
- Mask kitna bada? **`2^20` se neeche,** to usme zyada se zyada 20 bits hain aur wo `int` me aata hai.
- Kya mask 0 ho sakta hai? **Haan.** Uska akela submask 0 hai.
- Kya kisi mask ke bahut submasks ho sakte hain? **Haan, `2^16` tak,** kyunki saare masks par kul zyada se zyada `8 · 10^4` hai.

### Output ke baare me sawaal

- Har mask ke liye pehle kya aata hai? **Ginti,** apni line par.
- Submasks kis order me? **Strictly ghatte,** `m` se shuru aur 0 par khatam.
- Kya kai output sahi ho sakte hain? **Nahi.** Order tay hai.

Ab task pata hai. Chalo solution dhoondhte hain.

## Hal tak pahuncho

Pehle kuch haath se list karte hain.

**Example 1:** masks 5 aur 6 → `4` / `5 4 1 0` aur `4` / `6 4 2 0`.

**Kyun ye example?** 2 masks, har ek me 2 set bits, to har ek ke 4 submasks. 5 me bit 0 set hai aur 6 me nahi, to lists alag dikhti hain jabki size same hai. Jo program 0 bhool jaaye wo har list me sirf 3 numbers print karta hai.

**Example 2:** masks 0 aur 8 → `1` / `0` aur `2` / `8 0`.

**Kyun ye example?** Khaali mask ka theek 1 submask hai, khud. 1 set bit wale mask ke 2: khud aur 0. Ye sabse chhote cases hain, aur `s > 0` par rukne wala loop 0 ke liye kuch bhi print nahi karta.

**Example 3:** mask 13 → `8` / `13 12 9 8 5 4 1 0`.

**Kyun ye example?** 13 `1101` hai, 3 set bits ke saath jo ek doosre ke bagal me nahi (bit 1 ek gap hai). Uske 8 submasks dikhate hain ki walk gap ke upar se kaise koodta hai: 12 (`1100`) ke baad agla 9 (`1001`) hai, 11 (`1011`) nahi, kyunki bit 1 mask me nahi.

Chalo Example 3 par index 0 se shuru karte hain aur 13 ke submasks simple test se dhoondhte hain, 13 se 0 tak har `s` try karke:

```
s:     13   12   11   10    9    8    7    6    5    4    3    2    1    0
s&13:  13   12    9    8    9    8    5    4    5    4    1    0    1    0
keep:  yes  yes  no   no   yes  yes  no   no   yes  yes  no   no   yes  yes
```

Rakhe gaye hain 13, 12, 9, 8, 5, 4, 1, 0: 8, jaise `2^3` ne kaha tha. Dhyaan do ki aadhi koshishein bekaar gayi: 11, 10, 7, 6, 3 aur 2 sab me bit 1 hai, jo 13 me nahi.

Observations:

- **Jawab theek wo numbers hain jinme `m` ke bahar koi bit nahi.** Wo `2^popcount(m)` hain.
- **`m` se neeche har `s` try karna kaam barbaad karta hai** jab bhi `m` me gaps hon, aur bahut barbaad karta hai jab `m` bada ho par bits kam: `m = 2^19` ke sirf 2 submasks hain par `2^19 + 1` candidates.
- **Humein 1 submask se seedhe agle chhote par koodne ka tareeka chahiye,** taaki kaam jawab ke size ke barabar ho.

### Brute force

Seedha tareeka upar wali table hi hai, code ki shakal me:

```
for s = m down to 0:
    if (s & m) == s: print s
```

Ye sahi hai: ye har candidate try karta hai aur theek submasks rakhta hai, aur loop neeche jaata hai, to wo ghatte order me aate hain.

Kitna slow hai? Ek mask `m + 1` koshishein leta hai, uske submasks kitne bhi hon. `2^19 + 1` jaisa mask 4 submasks dhoondhne ke liye lagbhag `5 · 10^5` koshishein leta hai. Aise `2 · 10^4` masks ke saath ye lagbhag `10^10` koshishein hain, aur `2^20` ke paas wale masks ke saath lagbhag `2 · 10^10`. Ye C++ me bhi kai seconds hain. Barbaadi un candidates me hai jinme `m` ke bahar ka bit hai. Chhote tests check karne ke liye yahi brute force use hota hai, `brute.py`.

### Optimal

Ye raha is lesson ka trick. Maano `s` `m` ka ek submask hai. **Agla chhota submask `(s - 1) & m` hai.**

Kyun? Dekho `s - 1` binary me kya karta hai. 1 ghataana `s` ka **sabse neeche wala set bit** dhoondhta hai, use 0 karta hai, aur **uske neeche ke har bit** ko 1 kar deta hai. Uske upar ke bits nahi badalte. Jaise `12 - 1`: `1100` ban jaata hai `1011`.

Phir `& m` har wo bit phenk deta hai jo `m` me nahi. Purane neeche wale bit ke upar ke bits ek submask ke bits the, to wo `m` me hain aur rehte hain. Purana neeche wala bit ab 0 hai. Aur uske neeche ke bits, jo sab 1 kar diye gaye the, us range me theek `m` ke bits tak kaat diye jaate hain, jo un neeche ke bits ki sabse badi value hai jab tak wo `m` ke andar rahein.

To `(s - 1) & m` `s` ka upar wala hissa rakhta hai, uska sabse neeche wala bit giraata hai, aur neeche sab kuch jitna ho sake bhar deta hai. Yahi theek **`m` ka sabse bada submask hai jo `s` se chhota ho**. Ise dohraao, aur tum har submask ko ghatte order me visit karte ho, bina koi step barbaad kiye.

Chalo Example 3 chalaate hain, `m = 13 = 1101`.

- `s = 13 = 1101`. 13 print karo. `s - 1 = 1100`, `& 1101 = 1100 = 12`.
- `s = 12 = 1100`. 12 print karo. `s - 1 = 1011`, `& 1101 = 1001 = 9`. `1011` ka bit 1 phenk diya gaya: yahi gap ke upar ki chhalaang hai.
- `s = 9 = 1001`. 9 print karo. `s - 1 = 1000`, `& 1101 = 1000 = 8`.
- `s = 8 = 1000`. 8 print karo. `s - 1 = 0111`, `& 1101 = 0101 = 5`.
- `s = 5 = 0101`. 5 print karo. `s - 1 = 0100`, `& 1101 = 4`.
- `s = 4 = 0100`. 4 print karo. `s - 1 = 0011`, `& 1101 = 0001 = 1`.
- `s = 1`. 1 print karo. `s - 1 = 0`, `& 1101 = 0`.
- `s = 0`. 0 print karo, aur **ruko**.

Ye `13 12 9 8 5 4 1 0` hai, slow table wali list bilkul, 14 ki jagah 8 steps me.

Ab sabse zaroori detail: **kahan rukna hai**. Ye loop likhne ka aam tareeka hai

```cpp
for (int s = m; s > 0; s = (s - 1) & m) { ... }
```

aur ye sahi loop hai jab tumhe **non-empty** submasks chahiye. Par ye 0 ko sambhalne se *pehle* ruk jaata hai. Yahan 0 print hona chahiye. Aur agar loop ko 0 ke aage chalne do, to `(0 - 1) & m = -1 & m = m`, to wo phir upar se shuru ho jaayega, hamesha ke liye. Saaf tareeka ye hai ki pehle `s` print karo, aur sirf uske baad check karo ki wo 0 tha ya nahi:

```cpp
int s = m;
while (true) {
    print(s);
    if (s == 0) break;
    s = (s - 1) & m;
}
```

Ye `m = 0` bhi sambhalta hai: 0 ek baar print karta hai aur rukta hai. Jo ginti hum pehle print karte hain wo `1 << popcount(m)` hai.

**Ye sahi kyun hai?** Humne dikhaya ki `(s - 1) & m` `s` se neeche ka sabse bada submask hai. `m` se shuru karke, jo sabse bada submask hai, har step agle neeche wale par jaata hai, to walk har submask ko theek ek baar, ghatte order me visit karta hai, aur 0 tak pahunchta hai, sabse chhota. Hum 0 test karne se pehle `s` print karte hain, to 0 bhi print hota hai, aur phir hum rukte hain.

Kitna fast hai? Har submask 1 step leta hai, to `k` set bits wala mask `2^k` steps leta hai. Saare masks par ye zyada se zyada kul seema hai, `8 · 10^4`. Kaam theek output ke size jitna hai.

Ab lalchaane wale galat mod.

**Galat mod 1: `s > 0` par rukna.** Ye loop ka mashhoor roop hai, aur bahut log 0 ke baare me soche bina ise copy kar lete hain. Example 1 par ye `5 4 1` aur `6 4 2` print karta hai, ginti 3 aur 3 ke saath. **Par ye galat jawab deta hai!** Aur mask 0 ke liye ye khaali list print karta hai. Seekh: `s > 0` wala loop non-empty submasks list karta hai. Jab khaali set ginta ho, to pehle print karo, phir 0 test karo.

**Galat mod 2: sahi submasks galat order me.** Saare subsets banane ka ek aur sahi tareeka: set bits ki positions ek list me rakho, aur `t` ko 0 se `2^k - 1` tak chalate hue `t` ke bits un positions par phailao. 13 ke liye positions 0, 2, 3 hain, aur `t = 0, 1, 2, ...` deta hai `0, 1, 4, 5, 8, 9, 12, 13`. Har submask hai, par **badhte** order me. Statement ghatta order maangta hai. Seekh: jab order output ka hissa ho, to use check karo, sirf set nahi. (List ulti karne se ye tareeka theek ho jaayega.)

**Galat mod 3: `m` se neeche ka har number scan karna.** Ye sahi hai, to chhote tests pass karta hai. Par `2^19 + 1` jaise `2 · 10^4` masks wala test ise `8 · 10^4` submasks print karne ke liye lagbhag `10^10` numbers try karwata hai. Seekh: kaam ko try kiye candidates me gino, mile jawabon me nahi.

> **Note:** `(s - 1) & m` agla chhota submask hai kyunki `s - 1` sabse neeche wala set bit saaf karta hai aur uske neeche ke bits 1s se bhar deta hai, aur `& m` un 1s ko `m` ke bits tak kaat deta hai. Rukne ka niyam yaad rakho: `s > 0` se non-empty submasks milte hain; 0 shaamil karne ke liye test se pehle print karo.

**C++: pehle print, phir step.**

```cpp
out += to_string(1 << __builtin_popcount(m)) + "\n";
int s = m;
while (true) {
    out += to_string(s);
    if (s == 0) break;
    out += ' ';
    s = (s - 1) & m;
}
out += '\n';
```

`__builtin_popcount` ek `int` ke set bits ginta hai. Space tabhi joda jaata hai jab aur number aane wala ho, to line ke end me space nahi.

**Java: wahi.**

```java
out.append(1 << Integer.bitCount(m)).append('\n');
int s = m;
while (true) {
    out.append(s);
    if (s == 0) break;
    out.append(' ');
    s = (s - 1) & m;
}
out.append('\n');
```

`Integer.bitCount` Java ka popcount hai. `(s - 1) & m` ke brackets C++ ya Java me zaroori nahi, kyunki `-` `&` se zyada kas ke bandhta hai, par wo iraada saaf karte hain.

## Code likho

Pehle sanity checks:

- Kya ginti `1 << popcount(m)` hai, taaki `m = 0` 1 de?
- Kya walk `s = m` se shuru hota hai?
- Kya step `(s - 1) & m` hai?
- Kya `s` test `s == 0` se **pehle** print hota hai, taaki 0 print ho aur loop ruke?
- Kya numbers ke beech theek 1 space hai, aur end me koi nahi?
- Kya saara output ek buffer me ikattha hota hai?

[[code-tabs]]

Saare 5 programs ginti print karte hain, phir `s = m` se walk karte hain, print karte hain, 0 ke baad rukte hain, warna `(s - 1) & m` par step lete hain. Python set bits `bin(m).count("1")` se ginta hai. C aur JavaScript unhe loop `t &= t - 1` se ginte hain, jo har baar sabse neeche wala set bit saaf karta hai, wahi fact jis par walk bana hai. JavaScript ka `&` 32-bit integers par chalta hai, jo `2^20` se neeche ke masks ke liye exact hai.

## Jaancho aur seekho

Chalo code ko Example 1 par chalaate hain aur har step ko agle submask par koodte dekhte hain.

[[visual:submask-walk-dry-run]]

5 ke liye walk 5, 4, 1, 0 jaata hai, aur 6 ke liye 6, 4, 2, 0. Har step 1 ghataav aur 1 AND hai, aur aakhri step 0 par girta hai, jo loop rukne se pehle print hota hai.

**Time complexity:** `k` set bits wale mask ke liye O(2^k), to kul O(total submasks + q), yahan zyada se zyada lagbhag `9 · 10^4` steps. `m` se neeche har `s` wala scan har mask par `m + 1` leta hai, kul `2 · 10^10` tak.

**Space complexity:** output buffer ke alawa O(1).

Dilchasp observations:

- **`s - 1` sabse neeche wala set bit saaf karta hai aur uske neeche ka har bit set karta hai.** `& m` ke saath milkar ye agla chhota submask deta hai.
- **Walk har jawab par theek 1 step leta hai.** Koi candidate barbaad nahi hota.
- **`k` set bits wale mask ke `2^k` submasks hote hain,** chahe bits kahin bhi hon aur `m` kitna bhi bada ho.
- **Loop ka roop tay karta hai ki 0 shaamil hai ya nahi.** `s > 0` use chhodta hai; print-phir-test use shaamil karta hai.
- **Bina ruke walk ek cycle hai:** 0 ke baad wo `m` par wapas aata hai, kyunki `-1 & m = m`.

Humne kaise test kiya:

- Brute force, jo `m` se neeche har `s` try karta hai, ne har chhota test check kiya.
- 0 wale masks, single-bit masks aur samples 0 se pehle rukne wala loop pakadte hain.
- Bahut bits wale masks, jaise 16 bits wala ek akela mask, badhta order pakadte hain.
- `2 · 10^4` masks wale tests jinme ek upar wala bit hai par set bits kam, poore scan se arabon steps karwaate hain.
- Sabse bade output me `2^16` submasks wala 1 mask hai.

Aam galtiyan:

- `for (s = m; s > 0; ...)` use karna aur 0 kho dena.
- Loop ko 0 ke baad chalne dena, jo kabhi nahi rukta.
- Ginti `2^popcount(m)` ki jagah `popcount(m)` print karna.
- Submasks badhte order me print karna.
- `m` se 0 tak har number scan karna.

Is chapter ki related problems: `menu-mask-decoder` (1 mask ko set ki tarah padhna), `tiffin-pack-best-taste` (items ke saare `2^n` subsets ek saath, unke sums ke saath), aur `panel-switch-fewest-presses` (switches ke saare subsets, sabse neeche wale set bit se chhoton se banaye).

Interview follow-ups:

- **Agar submasks badhte order me chahiye to?** 0 se shuru karke `s = (s - m) & m` se walk karo, jab tak wapas 0 na aao: ye usi trick ka aaina roop hai. Ya unhe ikattha karke ulta karo.
- **Agar sirf theek `j` set bits wale submasks chahiye to?** Sab par walk karo aur popcount se chhaanto; kharcha phir bhi `2^k` hai.
- **0 se `2^n - 1` tak har mask ke submasks par walk karne me kitna kaam hai?** `n` bits me se har ek ya to mask ke bahar hai, ya mask me hai par submask me nahi, ya dono me: 3 choices, to kul `3^n` jode. `n = 20` ke liye ye lagbhag `3.5 · 10^9` hai, isi liye aage ke chapters tez tools laate hain.
- **`n` bits ke andar `m` ke supermasks, yaani `m` ko rakhne wale masks, kaise list karoge?** `m` se `2^n - 1` tak `t = (t + 1) | m` se walk karo, jo 1 jodta hai aur phir `m` ke bits wapas on kar deta hai.

**Revision card:** submask: `(s & m) == s`; `k` set bits wale mask ke `2^k`; walk `s = m`, phir `s = (s - 1) & m` (agla chhota submask: sabse neeche wala bit saaf, neeche bharo, `m` tak kaato); 0 shaamil karne ke liye `s == 0` test se pehle print; O(2^k).

**Kaam jawab ke barabar hona chahiye: `(s - 1) & m` seedhe agle submask par koodta hai, aur loop ka aakhri test tay karta hai ki khaali set andar hai ya nahi.**
