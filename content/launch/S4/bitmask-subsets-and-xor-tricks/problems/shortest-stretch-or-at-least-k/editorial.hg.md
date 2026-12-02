## Samasya

**`t` bachchon me se har ek ke liye, `n` din ke codes `a[1..n]` aur ek target `k` diye hain; lagaataar dinon ke us sabse chhote stretch ki lambaai print karo jiska OR `a[l] | ... | a[r]` kam se kam `k` ho, ya -1 agar aisa koi nahi. Badge `b` `2^b` points ka hai, to ek stretch ka OR uske certificate ki keemat hai.**

```
Input:
1
8 11
6 1 8 2 4 9 0 3

Output:
2
```

Bachche ko 11 points chahiye. Koi akela din itne ka nahi: sabse achha din, din 6, ka code 9 hai. Din 5 aur 6 milkar `4 | 9 = 13` dete hain, jo kam se kam 11 hai. To sabse chhote stretch me 2 din hain.

## Samasya samjho

Turant code par mat koodo. Is statement ki 3 chhoti baatein tay karti hain ki hal sahi hai ya nahi, to chalo har ek dekhte hain.

**1. "Kam se kam `k`" numbers ki tulna hai.** Certificate `a[l] | ... | a[r]` points ka hai, aur hum us number ko `k` se milaate hain. Sample 1 me `13 = 1101` aur `11 = 1011`. 13 me bit 1 nahi, jo 11 me hai, aur phir bhi `13 ≥ 11`, to stretch ginta hai. Ek ooncha bit neeche ke saare bits se mila kar bhaari hai: `2^3 = 8` `2^0 + 2^1 + 2^2 = 7` se zyada hai. To kaafi oonche badge wala stretch paas ho jaata hai chahe wo `k` ke kuch chhote badges chook jaaye.

Ye rahi wo tulna bit-ba-bit, upar se, jaise hum ek jaisi ginti ke digits me likhe 2 numbers milaate hain:

| bit | 3 | 2 | 1 | 0 |
|---|---|---|---|---|
| 13 | 1 | 1 | 0 | 1 |
| 11 | 1 | 0 | 1 | 1 |

Bit 3 barabar hai. Bit 2 par 13 me 1 hai aur 11 me 0, to 13 bada hai, aur neeche ke bits ab maayne nahi rakhte. Neeche ke bits tabhi tay karte hain jab saare oonche bits barabar hon. Ye wahi niyam hai jo 2 dates ya dictionary ke 2 shabdon ko milaane me hai: pehli jagah jahan wo alag hain wahi tay karti hai.

**2. Lamba stretch kabhi kam keemat ka nahi.** Stretch me din jodne se badges jud sakte hain, kabhi hat nahi sakte. Zyada bits kabhi number ko chhota nahi karte. To:

- **Baat 1:** agar `a[l..r]` `k` tak pahunchta hai, to use rakhne wala har stretch, jaise `a[l - 1..r]` ya `a[l..r + 1]`, bhi `k` tak pahunchta hai.
- **Baat 2:** tay end `r` ke liye, start `l` baayein jaane par OR badhta hai (ya wahi rehta hai).

**3. Bahut se bachche hain.** Har bachche ke apne din aur apna `k` hai. Ek bachche se agle tak kuch nahi jaata: achhi diary wala bachcha apne baad wale ki madad nahi karta, aur pichhle bachche ki bachi window agle ke liye nahi ginni chahiye. Saare bachchon ke din milkar zyada se zyada `2 · 10^5` hain, to kul kaam us jod me lagbhag linear hona chahiye, `t` guna kuch bada nahi.

> **Note:** Interview me poochho: "Kya 'kam se kam `k`' ka matlab number kam se kam `k` hai, ya ye ki `k` ka har bit maujood ho?" Yahan number hai. `k = 0` ke baare me bhi poochho: stretch me kam se kam 1 din hota hai, to `k = 0` ke saath har akela din chalta hai aur jawab 1 hai, 0 nahi.

Hal ka dhaancha, hal jaane se pehle:

```
for each child: read n, k and a[1..n] -> find the shortest good stretch in about O(30 · n) -> print its length or -1
```

### Input ke sawaal

- Kitne bachche? **1 se 10^4 tak.**
- Har bachche ke kitne din? **Kam se kam 1,** aur saare bachchon ke milkar zyada se zyada 2 · 10^5 din.
- `k` aur codes kitne bade? **0 se 2^30 - 1 tak, yaani 1073741823.** 30 bits, bit 0 se 29.
- Kya code 0 ho sakta hai? **Haan:** bina badge wala din.
- Kya `k` 0 ho sakta hai? **Haan.** Tab koi bhi 1 din kaafi hai.
- Kya `k` har OR se bada ho sakta hai? **Haan.** Tab jawab -1 hai.

### Output ke sawaal

- Kitni lines? **Har bachche ki 1, `t` lines.**
- Kaunsi range? **1 se `n` tak, ya -1.** Lambaai kabhi 0 nahi, kyunki stretch me kam se kam 1 din hai.
- -1 kab? **Theek tab jab saare `n` dinon ka OR `k` se neeche ho,** Baat 1 se: poori diary har stretch ko rakhti hai, to agar poori diary fail ho to har stretch fail hai.
- Type? Lambaai aur codes 32-bit `int` me aate hain.

Ab task pata hai. Chalo hal dhoondhte hain.

## Hal tak pahuncho

Chalo kuch examples haath se karte hain.

**Example 1:** Sample 1, `k = 11`, codes `6 1 8 2 4 9 0 3` → `2`.

**Kyun ye example?** Isme koi akela din `k` tak nahi pahunchta, lambaai 3 ke kai stretches pahunchte hain, aur lambaai 2 ka 1 stretch `k` ka har bit rakhe bina `k` tak pahunchta hai. Isme ant ke paas ek shaant din (code 0) bhi hai. Dhyaan maangne laayak bada, table ke laayak chhota.

**Example 2:** 3 bachche: `k = 0` ke saath `0 0 0` → `1`; `k = 16` ke saath `1 2 4 8` → `-1`; `k = 7` ke saath `4 0 2 0 1` → `5`.

**Kyun ye example?** Ye 3 kinaare wale jawab 1 input me rakhta hai. `k = 0` 1 deta hai jabki har code 0 hai. `1 | 2 | 4 | 8 = 15` 16 se neeche hai, to koi jawab nahi. Aur aakhri bachche ko bits 2, 1 aur 0 chahiye, jo din 1, 3 aur 5 par hain, to poori diary hi akela achha stretch hai. 1 input me kai bachche hona ye bhi check karta hai ki ek bachche ka kuch agle tak na pahunche.

**Example 3:** `k = 12` ke saath `4 4 8` → `2`.

**Kyun ye example?** Badge 2 lagaataar 2 din kamaaya gaya. Jab din 1 stretch `4 4 8` se jaata hai, OR 12 rehta hai, kyunki din 2 ke paas bhi badge 2 hai. Jo hal din 1 ko uske bits clear karke "hataata" hai wo galti se sochta hai ki OR 8 ho gaya.

**Example 4:** `k = 100` ke saath `3 120 5 96` → `1`.

**Kyun ye example?** `120 = 1111000` aur `100 = 1100100`. 120 me bit 2 nahi, jo 100 me hai, phir bhi `120 ≥ 100`, to akela din 2 kaafi hai. Ye 1 din ke saath "numbers milaao, bits nahi" wali baat hai.

Chalo index 0 se shuru karke Example 1 seedhe tareeke se hal karte hain. Codes ko 0-based likhte hain, `a[0..7] = 6 1 8 2 4 9 0 3`. Binary me ye `0110 0001 1000 0010 0100 1001 0000 0011` hain. Har start ke liye stretch ko running OR ke saath tab tak badhao jab tak wo 11 tak na pahunche, aur wahin ruk jao, kyunki Baat 1 se usi start se lamba stretch bas lamba hai.

- `l = 0`: `6`, `6 | 1 = 7`, `7 | 8 = 15 ≥ 11`. Lambaai 3. Ab tak sabse achha: 3.
- `l = 1`: `1`, `1 | 8 = 9`, `9 | 2 = 11 ≥ 11`. Lambaai 3.
- `l = 2`: `8`, `8 | 2 = 10`, `10 | 4 = 14 ≥ 11`. Lambaai 3.
- `l = 3`: `2`, `2 | 4 = 6`, `6 | 9 = 15 ≥ 11`. Lambaai 3.
- `l = 4`: `4`, `4 | 9 = 13 ≥ 11`. Lambaai 2. Ab tak sabse achha: 2.
- `l = 5`: `9`, `9 | 0 = 9`, `9 | 3 = 11 ≥ 11`. Lambaai 3.
- `l = 6`: `0`, `0 | 3 = 3`, aur din khatam. Yahan se koi achha stretch nahi.
- `l = 7`: `3`, aur din khatam. Koi nahi.

Jawab 2 hai. Yahi hamara brute force hai.

Observations:

- **Har start ke liye sirf pehla achha end maayne rakhta hai.** Aage jaane se stretch bas lamba hota hai.
- **Ulta karo: har end `r` ke liye sirf sabse baad wala achha start maayne rakhta hai.** Ise `L(r)` kaho: sabse bada `l` jiske liye `a[l..r]` ka OR kam se kam `k` ho. Baat 2 se `L(r)` ke baayein har start bhi achha hai, aur daayein wala koi nahi. `r` par khatam hone wale sabse achhe stretch ki lambaai `r - L(r) + 1` hai.
- **`r` badhne par `L(r)` kabhi baayein nahi jaata.** Agar `a[L(r)..r]` achha hai, to Baat 1 se `a[L(r)..r + 1]` bhi achha hai. To `L(r + 1) ≥ L(r)`. Example 1 me: `L(2) = 0`, `L(3) = 1`, `L(4) = 2`, `L(5) = 4`, `L(6) = 4`, `L(7) = 5`, aur `L(0)`, `L(1)` maujood nahi.
- **To achhi window sirf daayein khisakti hai.** Ye two-pointer, sliding-window hal ka dhaancha hai: daayan sira ek baar me 1 kadam chalta hai, aur baayan sira jab ho sake daayein chalta hai.
- **Jawab theek tab -1 hai jab poori diary fail ho.** Tab koi `L(r)` nahi hota.

Example 1 par 2 pointers ki tasveer socho. Daayan pointer `r` 0, 1, 2, ..., 7 chalta hai, har round 1 kadam. Baayan pointer jab tak window achhi nahi 0 par baitha rehta hai, phir `L(r)` ke peeche chalta hai: 0, 1, 2, 4, 4, 5. Wo kabhi khada rehta hai (`r = 6` par, shaant din) aur kabhi 2 kadam koodta hai (`r = 5` par, jab din 5 ek saath bits 0 aur 3 laata hai), par kabhi peeche nahi jaata. Isiliye kul kaam dinon par lagbhag 2 chakkar hai, `n` chakkar nahi.

**Pehle ek galat raasta.** "Kam se kam `k` points" sunne me "`k` ke maange saare badges hain" jaisa lagta hai. To ek seedha plan `(OR & k) == k` test karna hai: `k` ka har bit OR me hai. Example 1 par stretch `4 9` deta hai `13 & 11 = 9`, 11 nahi, to plan use thukra deta hai, aur jo sabse chhota stretch wo maanta hai uski lambaai 3 hai. **Lekin ye galat jawab hai!** 13 11 se zyada hai, to 2 din ka stretch ginta hai, aur jawab 2 hai. `k` ka har bit hona kam se kam `k` hone ke liye kaafi hai, par zaroori nahi: 1 ooncha bit saare neeche walon ko hara deta hai. **Seekh: "kam se kam" numbers ki tulna hai. "Saare bits rakhta hai" sets ki tulna hai. Padho ki statement kaunsi maangta hai, aur aise number se test karo jisme ooncha bit ho par neeche ka koi chhoota ho.**

**Ek doosra galat raasta.** Hamare paas sliding window hai. Daayan sira chalana aasan hai: `cur = cur | a[r]`. Baayan sira chalane ke liye ulta chahiye: din `l` ko OR se nikaalo. Pehli koshish hai `cur = cur & ~a[l]`, ya `cur = cur ^ a[l]` bhi, jaise OR ko jod ki tarah undo kiya ja sake. Example 3, `4 4 8` `k = 12` ke saath, aazmao. `r = 2` par window saare 3 din hai aur `cur = 12`. Ye test karne ke liye ki din 0 ja sakta hai, plan `12 & ~4 = 8 < 12` nikaalta hai aur din 0 rakh leta hai. **Lekin ye galat jawab hai!** Din 1 ke paas bhi badge 2 hai, to `4 8` ka OR abhi bhi 12 hai, aur jawab 2 hai, 3 nahi. `^` wala version aur bura hai: yahan bhi `12 ^ 4 = 8`, aur jis code ke bits `cur` me hain hi nahi uske liye wo bits jod bhi deta. **Seekh: OR bhool jaata hai ki har bit kitne dinon ne diya. Ek din nikaalne ke liye hume har bit ke liye yaad rakhna hoga ki window ke kitne dinon ke paas wo hai.**

### Brute force

Har start se, achha hone tak badhao:

```
best = -1
for l = 0 .. n - 1:
    acc = 0
    for r = l .. n - 1:
        acc = acc | a[r]
        if acc >= k:
            best = min(best, r - l + 1)   (or r - l + 1 if best is -1)
            break
print best
```

Ye sahi hai: Baat 1 se har start ke liye ye us start se sabse chhota achha stretch dhoondhta hai, aur kul sabse chhota unme sabse chhota hai.

Ye kitna dheema hai? Jab achhe stretches chhote hon to tez hai, kyunki har start jaldi rukta hai. Par jab koi stretch achha na ho, ya sirf bahut lambe hon, to har start ant tak chalta hai. `n = 2 · 10^5` ke liye ye lagbhag `n^2 / 2 = 2 · 10^10` steps hain. Hamare tests me 512 se neeche ke 2 · 10^5 codes wali diary jiska `k` unke OR se upar hai, aur zeros ki diary jisme pehle din bit 0 aur aakhri din bit 9 hai, dono par C++ version lagbhag 8 second leta hai, 1 second ki limit ke saamne. Chhote tests par ye achha checker hai.

Barbaadi kahan hai? Jab start `l` din `r` tak chalta hai aur start `l + 1` phir shuru se shuru karta hai, to wo lagbhag wahi OR dobara nikaalta hai. `L(r)` sirf daayein chalta hai wali observation kehti hai ki hume kabhi peeche nahi jaana: dono sire sirf aage chal sakte hain.

### Optimal

**Idea: ek sliding window `a[l..r]` jo hamesha `r` par khatam hone wala sabse chhota achha stretch hai (jab aisa ho).** Har `r` ke liye:

1. Din `r` window me jodo.
2. Jab tak window me 1 se zyada din hon aur din `l` ke bina window abhi bhi achhi ho, din `l` hatao aur `l` daayein le jao.
3. Agar window achhi hai, to `r - l + 1` jawab ka ummeedwaar hai.

Kadam 2 `l` ko `L(r)` ke barabar bana deta hai jab bhi `r` par koi achha stretch khatam ho: wo theek pehle us start par rukta hai jiske hatne se window buri ho jaati. Aur kyunki `L(r)` sirf daayein chalta hai, baayein sire ko kabhi peeche nahi jaana padta.

**Auzaar: har bit ki ginti.** `cnt[b]` rakho = window ke un dinon ki ginti jinke code me bit `b` hai. Tab:

- **Din `r` jodna:** `a[r]` ke har bit `b` ke liye `cnt[b]++`. OR `cur | a[r]` hai.
- **Din `l` ke bina OR:** koi bit din `l` ke saath window se sirf tab jaata hai jab din `l` hi akela din ho jiske paas wo hai, yaani jab bit `b` `a[l]` me ho aur `cnt[b] == 1`. Un bits ko `lost` me ikattha karo. Din `l` ke bina OR `cur ^ lost` hai. (`lost` ka har bit `cur` me hai, to `^` bas unhe clear karta hai.)
- **Din `l` hatana:** `a[l]` ke har bit `b` ke liye `cnt[b]--`, phir `cur = cur ^ lost`.

Ginti batati hai ki ek bit kitne dinon ke paas hai, jo theek wahi hai jo OR bhool jaata hai.

**"1 se zyada din" kyun?** Loop tab tak chalta hai jab tak `l < r`. Agar aakhri din hataane dete, to window OR 0 ke saath khaali ho jaati, aur `k = 0` ke saath code khushi se lambaai 0 bata deta. Stretch me kam se kam 1 din hai, to window hamesha din `r` rakhti hai. `k = 0` ke saath window `[r, r]` tak sikudti hai aur har `r` lambaai 1 deta hai, jo sahi hai.

**Jab `cur < k` ho tab bhi window sahi kyun rehti hai?** Agar `r` par koi achha stretch khatam nahi hota, to poori window bhi buri hai, to din `l` ke bina OR bhi bura hai (wo chhota ya barabar hai), aur Kadam 2 kuch nahi karta. Window bas badhti hai. Baad me, jab koi din chhoote bits laata hai, window phir sikud sakti hai. Koi achha stretch chhoot-ta nahi, kyunki `r` par khatam hone wala achha stretch `L(r)` par ya usse pehle shuru hona chahiye, aur hamara `l` kabhi `L(r)` ko paar nahi karta.

**Window ke andar ek galat raasta.** Ginti ke saath bhi koi Kadam 2 ko `while` ki jagah `if` se likhta hai: "din `r` jodne ke baad baayein se 1 din hataane ki koshish karo". Example 1 me `r = 5` par window din 2..5 hai, OR 15. Din 2 ja sakta hai (OR 15 rehta hai), aur `if` version wahin rukta hai, din 3..5 aur lambaai 3 ke saath. **Lekin ye galat jawab hai!** Din 3 bhi ja sakta hai, jisse din 4..5, OR 13, lambaai 2 milti hai, aur koi baad ka din itna chhota stretch phir nahi deta. `if` version 3 print karta hai. Ek naya din ek saath kai bits la sakta hai, to kai purane din ek saath bekaar ho sakte hain. **Seekh: jab daayan sira 1 kadam chalta hai, baayein sire ko kai kadam chalna pad sakta hai. Condition fail hone tak sikodo, 1 kadam nahi.**

Chalo Example 1, `k = 11`, chalaate hain. Har `r` ke liye Kadam 1 aur 2 ke baad window dikhate hain.

| r | a[r] | sikudne ke baad window | OR | achhi? | best |
|---|---|---|---|---|---|
| 0 | 6 | din 0..0 | 6 | nahi | -1 |
| 1 | 1 | din 0..1 | 7 | nahi | -1 |
| 2 | 8 | din 0..2 | 15 | haan, lambaai 3 | 3 |
| 3 | 2 | din 0 jaata hai (OR 11 rehta hai): din 1..3 | 11 | haan, lambaai 3 | 3 |
| 4 | 4 | din 1 jaata hai (14): din 2..4 | 14 | haan, lambaai 3 | 3 |
| 5 | 9 | din 2 jaata hai (15), din 3 jaata hai (13): din 4..5 | 13 | haan, lambaai 2 | 2 |
| 6 | 0 | din 4 nahi ja sakta (9 < 11): din 4..6 | 13 | haan, lambaai 3 | 2 |
| 7 | 3 | din 4 jaata hai (11), din 5 nahi ja sakta (3 < 11): din 5..7 | 11 | haan, lambaai 3 | 2 |

Chalo 2 rows ginti ke saath check karte hain. `r = 3` par window din 0..3 hai, codes `6 1 8 2`, to `cnt[0] = 1` (din 1), `cnt[1] = 2` (din 0 aur 3), `cnt[2] = 1` (din 0), `cnt[3] = 1` (din 2), aur `cur = 15`. Kya din 0 ja sakta hai? Uske code 6 me bits 1 aur 2 hain. Bit 1 ka `cnt[1] = 2`, to wo rehta hai; bit 2 ka `cnt[2] = 1`, to wo jaata hai: `lost = 4`. Din 0 ke bina OR `15 ^ 4 = 11 ≥ 11` hai: din 0 jaata hai. Kya agla din 1 ja sakta hai? Uske code 1 me bit 0 hai `cnt[0] = 1` ke saath, to `lost = 1` aur OR `11 ^ 1 = 10 < 11` hota: din 1 rehta hai. Window din 1..3 hai.

`r = 6` par window din 4..6 hai, codes `4 9 0`, aur `cur = 13`. Din 4 me bit 2 hai `cnt[2] = 1` ke saath, to `lost = 4`, aur `13 ^ 4 = 9 < 11`: din 4 rehta hai. Shaant din 6 ne kuch nahi badla, aur window bas 1 din lambi hai, lambaai 3. Best 2 rehta hai.

Jawab 2 hai, brute force jaisa. Dekho `l` kaise chalta hai: 0, 0, 0, 1, 2, 4, 4, 5. Wo kabhi peeche nahi jaata.

> **Note:** Har bachche ke liye window saaf karni hai: `cnt` phir saare zero, `cur = 0`, `l = 0`, `best = -1`. Agar `cnt` pichhle bachche ki aakhri window ke din rakhta hai, to koi bit saajha dikh sakta hai jabki hai nahi. Tab `lost` bahut chhota hai, ek din hata diya jaata hai jabki uske paas kisi bit ki akeli copy thi, aur jawab bahut chhota nikalta hai. Example 2 me isi wajah se 1 input me 3 bachche hain.

**C++.**

```cpp
int cnt[30] = {0};   // cnt[b] = how many days of the window a[l..r] have bit b
int cur = 0;         // the OR of the window a[l..r]
int l = 0;
int best = -1;       // the shortest length found so far; -1 = none yet
for (int r = 0; r < n; r++) {
    for (int b = 0; b < 30; b++)   // add day r: count each of its bits
        if (a[r] >> b & 1) cnt[b]++;
    cur |= a[r];
    while (l < r) {
        int lost = 0;   // the bits only day l has: they leave with it
        for (int b = 0; b < 30; b++)
            if ((a[l] >> b & 1) && cnt[b] == 1) lost |= 1 << b;
        if ((cur ^ lost) < k) break;   // without day l the OR drops below k: keep day l
        for (int b = 0; b < 30; b++)   // remove day l
            if (a[l] >> b & 1) cnt[b]--;
        cur ^= lost;
        l++;
    }
    if (cur >= k) {   // a[l..r] is the shortest stretch ending at day r with OR >= k
        int length = r - l + 1;
        best = (best == -1) ? length : min(best, length);
    }
}
```

`int cnt[30] = {0};` bachchon wale loop ke andar hai, to har bachche ke liye zero se shuru hota hai. `(cur ^ lost) < k` me parentheses dekho: C++ me tulna `<` `^` se zyada kas kar bandhti hai, to unke bina code `cur ^ (lost < k)` nikaalta.

**Java.**

```java
int[] cnt = new int[30];   // cnt[b] = how many days of the window a[l..r] have bit b
int cur = 0;               // the OR of the window a[l..r]
int l = 0;
int best = -1;             // the shortest length found so far; -1 = none yet
for (int r = 0; r < n; r++) {
    for (int b = 0; b < 30; b++)   // add day r: count each of its bits
        if ((a[r] >> b & 1) == 1) cnt[b]++;
    cur |= a[r];
    while (l < r) {
        int lost = 0;   // the bits only day l has: they leave with it
        for (int b = 0; b < 30; b++)
            if ((a[l] >> b & 1) == 1 && cnt[b] == 1) lost |= 1 << b;
        if ((cur ^ lost) < k) break;   // without day l the OR drops below k: keep day l
        for (int b = 0; b < 30; b++)   // remove day l
            if ((a[l] >> b & 1) == 1) cnt[b]--;
        cur ^= lost;
        l++;
    }
    if (cur >= k) {   // a[l..r] is the shortest stretch ending at day r with OR >= k
        int length = r - l + 1;
        best = (best == -1) ? length : Math.min(best, length);
    }
}
```

Java me test `(a[r] >> b & 1) == 1` poora likhna padta hai, kyunki `int` `boolean` nahi hai. Bachchon wale loop ke andar `new int[30]` har bachche ke liye taaze zero deta hai.

**Ye sahi kyun hai?** Hum dikhate hain ki end `r` ke liye Kadam 2 ke baad, agar `r` par koi achha stretch khatam hota hai, to `l = L(r)`. Kadam 2 se pehle `l ≤ L(r)`: pichhle kadam ke baad wo zyada se zyada `L(r - 1)` tha, aur `L(r - 1) ≤ L(r)`. Kadam 2 `l` ko theek tab tak daayein chalata hai jab tak din `l` ke bina window achhi ho, yaani jab tak `l + 1 ≤ L(r)`. To wo `l = L(r)` par rukta hai. Window `a[L(r)..r]` `r` par khatam hone wala sabse chhota achha stretch hai, aur jawab saare `r` par unme sabse chhota hai. Agar `r` par koi achha stretch khatam nahi hota, to kuch record nahi hota, jo sahi hai. Ginti har OR ko exact banati hai, to Kadam 2 ka har test exact hai.

**Kitna kaam?** Har din window me ek baar aata hai aur zyada se zyada ek baar jaata hai. Kadam 2 ka har test ya to ek din hataata hai ya loop khatam karta hai, to kul zyada se zyada `n` hataane wale tests aur `n` fail hone wale tests hain. Har kadam 30 bits dekhta hai. To kul lagbhag `30 · 4 · n` simple steps hain, O(30 · n), `2 · 10^5` dinon ke liye lagbhag `2.4 · 10^7`. Example 1 me baayan sira kul 5 baar chalta hai (din 0 se din 5 tak), aur sikodne ka loop 7 baar fail hota hai, `r` 1 se 7 tak har ek ke liye ek baar, to 8 dinon ke liye 12 tests. Ek akela `r` zyada le sakta hai, jaise 3 tests wala `r = 5`, par saare `r` par kul linear rehta hai, kyunki gaya hua din kabhi wapas nahi aata.

**Doosra tareeka: `r` par khatam hone wale OR unke sabse baad ke starts ke saath.** Chapter ka doosra auzaar yahan bhi chalta hai. Har end `r` ke liye `r` par khatam hone wale stretches ke alag OR ek chhoti list banate hain, zyada se zyada 31 values, jaise is chapter ki distinct-OR problem me. Har value ke saath wo sabse baad wala start rakho jo use deta hai. Nayi list `(a[r], r)` hai, phir har purane `(x, s)` ke liye `(x | a[r], s)`, aur jab 2 padosiyon ki value ek ho to baad wale start wala rakho. Tab `L(r)` list ki us pehli value ka start hai jo kam se kam `k` ho, kyunki start baayein jaane par values badhti hain. Example 1 me `r = 5` par wahan khatam hone wale stretches ke OR hain 9 (start 5), 13 (start 4), aur 15 (starts 3, 2, 1 aur 0). Sabse baad ke starts wali list `(9, 5)`, `(13, 4)`, `(15, 3)` hai. Kam se kam 11 wali pehli value 13 hai, start 4 ke saath, to `L(5) = 4` aur lambaai 2, wahi jo window ne paayi. Ye bhi O(31 · n) hai. Hum yahan window sikhaate hain kyunki ginti wali trick, "yaad rakho ki har bit kitne dinon ke paas hai", OR se ek din nikaalne ka aam tareeka hai, aur wo un windows tak jaati hai jinhe fixed size rakhna hota hai.

**Complexity ke dabbe.** Brute force O(n^2) hai. Lambaai par binary search bhi chalta hai: "kya lambaai `m` ka achha stretch hai?" Baat 1 se `m` me monotone hai, aur har check usi bit ginti ke saath fixed size `m` ki window O(30 · n) me khisaka sakta hai, kul O(30 · n log n). Sliding window `log n` hata deti hai: O(30 · n), aur input padhne se behtar hum nahi kar sakte.

## Code likho

Agar ginti saaf hai, to loop chhota hai. Pehle sanity checks:

- Kya har bachche ke liye sab reset hota hai: `cnt`, `cur`, `l` aur `best`?
- Kya sikodne ka loop sirf `l < r` tak chalta hai, taaki window me kam se kam 1 din rahe?
- Kya `lost` sirf `a[l]` ke un bits se banta hai jinka `cnt[b] == 1`?
- Kya tulna `(cur ^ lost) < k` parentheses me hai (C++, Java, JavaScript)?
- Kya test `cur >= k` hai, numbers ki tulna, aur `(cur & k) == k` nahi?
- Kya jawab sikodne ke loop ke baad record hota hai, aur sirf jab `cur >= k`?
- Kya kuch record na hone par -1 print hota hai?

**Input ke size ke baare me.** Sabse bade tests me kul 2 · 10^5 chhote codes hain, 900 KB input ke kareeb, aur ek test me 20 din wale 10^4 bachche hain. C++ `ios::sync_with_stdio(false)` aur `cin.tie(nullptr)` use karta hai, Java chhoti `In` class, aur dono `t` jawab print karne se pehle 1 string me ikattha karte hain.

**Bahut se bachchon ke baare me.** 10^4 tak bachchon ke saath reset ki keemat maayne rakhti hai. Har bachche par 30 counts saaf karna kul 3 · 10^5 steps hai, kuch nahi. Par jo hal har bachche ke liye 2 · 10^5 size ka array banata aur saaf karta hai, "safe rehne ke liye", wo 10^4 bachchon ke liye 2 · 10^9 steps karta hai, aur akela wahi bahut dheema hai. Har bachche wala structure us bachche ke `n` se, ya 30 bits se, naapo, kabhi sabse bade mumkin `n` se nahi. C reference saare bachchon ke liye 200001 codes ka 1 array rakhta hai aur bas uske pehle `n` ko overwrite karta hai.

**Brute force ke saamne test karo.** 4 tak bachche, har ek 9 tak din, 31 tak codes aur 40 tak `k` wale random inputs banao, har ek par window aur brute force chalao, aur pehle fark par ruk jao. Chhote codes bahut saajhe bits aur bahut shaant din dete hain. `(OR & k) == k` test kuch hi koshishon me fail hota hai, `& ~a[l]` se hataana tab fail hota hai jaise hi 2 din ek bit share karein, aur chhoota reset tab fail hota hai jaise hi koi bachcha aise bachche ke baad aaye jiski window me kuch din bache the.

[[code-tabs]]

5 references ek hi window hain. Python sirf code ke set bits dekhta hai: `low = x & -x` sabse neeche ka set bit hai, `low.bit_length() - 1` uska index, aur `x ^= low` use hataata hai, to 3 bits wala code 30 ki jagah 3 steps leta hai. C++, Java aur C saare 30 bits par loop karte hain, jo aasan hai aur wahan kaafi tez hai. Python me ye fark maayne rakhta hai: 1024 se neeche ke 2 · 10^5 codes par set-bits loop har code par 30 ki jagah lagbhag 5 steps karta hai, aur poora test lagbhag aadhe second me chalta hai, 3 second ki limit se kaafi neeche. C numbers ek chhote `getchar` loop se padhta hai. JavaScript me `|`, `^`, `>>` aur `&` 32-bit integers par chalte hain, jo `2^30` se neeche ke codes ke liye exact hai, aur `cnt` ek `Int32Array` hai jo har bachche ke liye `fill(0)` se saaf hota hai.

## Jaancho aur seekho

Chalo code ko Sample 1 par chalaate hain. Hum window dekhte hain: har baar jab koi din baayein se jaata hai, aur har baar jab sikudne ke baad window achhi hai, ab tak ki sabse chhoti lambaai ke saath.

[[visual:badge-window-dry-run]]

Window pehli baar din 1 se 3 par achhi hoti hai (lambaai 3), din 2 se 4 aur 3 se 5 par khisakti hai, phir din 6 aane par ek saath 2 din chhodti hai aur din 5 se 6 banti hai, OR 13, lambaai 2. Uske baad wo 3 din tak badhti hai aur phir khisakti hai, aur sabse chhoti lambaai 2 rehti hai. Code 2 print karta hai.

**Time complexity:** har bachche par O(30 · n), kyunki har din window me zyada se zyada ek baar aata aur jaata hai aur har kadam 30 bits dekhta hai. Saare bachchon par ye O(30 · 2 · 10^5) hai, lagbhag `2.4 · 10^7` simple steps, brute force ke `2 · 10^10` tak ke saamne.

**Space complexity:** ek bachche ke codes ke liye O(n) aur counts ke liye O(30).

Dilchasp observations:

- **Window isliye chalti hai kyunki condition monotone hai.** Stretch badhne par "OR ≥ k" sirf sach ban sakti hai, kabhi jhooth nahi. Yahi 1 baat sabse baad wale achhe start ko sirf daayein chalati hai.
- **OR ka koi ulta nahi.** Jod subtraction se undo hota hai, XOR XOR se, par OR aur AND bhool jaate hain ki kitni cheezon ne ek bit diya. Har bit ki ginti wo lautaati hai jo OR bhool jaata hai.
- **Numbers, sets nahi.** `≥ k` "`k` ka har bit rakhta hai" se kamzor hai, kyunki 1 ooncha bit saare neeche walon se bhaari hai.
- **Window kabhi khaali nahi hoti.** `l ≤ r` rakhne se `k = 0` bina khaas case ke sambhal jaata hai.
- **Two-pointer tareeke ko ek wajah chahiye.** Yahan wajah ye hai ki `L(r)` kabhi baayein nahi jaata. Koi bhi window likhne se pehle wo baat dhoondho jo baayein sire ko 1 disha me chalati hai; uske bina window chupchaap jawab chhod sakti hai.
- **Jawab theek tab -1 hai jab poori diary ka OR `k` se neeche ho.** Chaho to ek jaldi wala pehla check, par window use waise bhi dhoondh leti hai.
- **Jod wali window jaisa hi dhaancha.** Non-negative numbers ke saath "kam se kam `k` jod wala sabse chhota stretch" ke liye window code bilkul wahi hai, bas jodna `+=` aur hataana `-=` hai. Yahan jodna `|=` hai aur hataane ko ginti chahiye. Window ka tark, aur ye proof ki `l` sirf daayein chalta hai, nahi badalte.

Humne kaise test kiya:

- Brute force, har start se badha kar, ne har chhota test check kiya.
- Sample 1 aur wo tests jahan `k` ek ooncha bit plus 1 hai `(OR & k) == k` wali samajh pakadte hain.
- Example 3, barabar codes ke jodon se bane tests, aur wo codes jahan 1 bit bahut dinon par hai `& ~a[l]` se hataana pakadte hain.
- Sample 2, 2 bachchon wala ek edge test, aur 10^4 tak bachchon wale tests bachchon ke beech chhoota reset pakadte hain.
- `k = 0` wale tests jawab 1 check karte hain, saare-zero codes ke saath bhi; poore OR se upar `k` wale tests -1 check karte hain.
- Zeros ki diary jisme pehle din bit 0 aur aakhri din bit 9 hai poori diary maangti hai: jawab `n` hai, 2 · 10^5 tak.
- Pahunch se bahar `k` wale 2 · 10^5 codes, wahi lambe jawab wali diary, aur sparse codes O(n^2) brute force pakadte hain.

Aam galtiyan:

- `cur >= k` ki jagah `(cur & k) == k` test karna.
- Din ko `cur & ~a[l]` ya `cur ^ a[l]` se hataana.
- Har test case ke liye counts reset na karna.
- Window ko khaali hone dena, jo `k = 0` ke liye 0 print karta hai.
- C++, Java ya JavaScript me `cur ^ lost < k` bina parentheses ke likhna.
- Lambaai sikodne ke loop se pehle record karna, jo bahut lamba stretch deta hai.
- `while` ki jagah `if` se sikodna, to har naye din par sirf 1 din jaata hai.
- Har bachche ke liye poore size ka array banana, jo 10^4 bachchon ke saath dheema hai.

Is chapter ki judi problems: `distinct-or-of-stretches` (har din par khatam hone wale zyada se zyada 31 alag OR, upar wala doosra tareeka), `or-sum-of-stretches` (saare stretches ke OR ka jod, har bit ki ginti se) aur `best-and-of-k-picks` (AND ke liye oonche bit se greedy).

Interview follow-ups:

- **Agar OR kam se kam `k` wale stretches ginne hon?** Har `r` ke liye har start `l ≤ L(r)` achha hai, to jab bhi `r` par achha stretch khatam ho `L(r) + 1` (0-based) jodo. 64 bits use karo: ginti lagbhag `2 · 10^10` tak jaati hai.
- **`k` se neeche OR wale sabse lambe stretch ka kya?** Stretch badhne par "OR < k" sirf jhooth ban sakti hai, to wahi window ulti tarah chalti hai: jab tak window buri hai baayein se sikodo, aur jab achhi ho lambaai record karo.
- **AND zyada se zyada `k` wale sabse chhote stretch ka kya?** Stretch badhne par AND sirf bits khota hai, to "AND ≤ k" bhi monotone hai. Wahi ginti use karo: window ke AND me bit tab hai jab `cnt[b]` window ki lambaai ke barabar ho.
- **Agar stretch ka OR theek `k` hona chahiye?** Tab condition monotone nahi rehti. Har `r` par khatam hone wale zyada se zyada 31 OR ki list use karo, har ek apni starts ki range ke saath, aur usme value `k` dhoondho.
- **Agar codes 64-bit hon?** 64 counts aur `long long` / `long` use karo. Window aur proof nahi badalte.
- **Agar stretch me theek `m` din hone chahiye, aur unme sabse bada OR chahiye?** Fixed size `m` ki window khisakao: din `r` jodo, din `r - m` hatao, dono ginti ke saath, aur OR ginti se padho (bit `b` OR me hai jab `cnt[b] > 0`). Yahan ginti wali trick hi akela aasan raasta hai, kyunki chunne ke liye koi sikodna nahi.
- **Agar alag `k` wale sawaalon ke beech din update ho sakein?** Tab fixed window kaafi nahi. ORs ka segment tree "range ka OR" O(log n) me deta hai, aur us par `L(r)` ke liye binary search O(n log^2 n) deta hai, ya tree me neeche chalne se behtar.

**Revision card:** stretch badhne par OR sirf badhta hai, to sabse baad wala achha start sirf daayein chalta hai; `cnt[b]` ke saath window khisakao; din `l` apne `cnt[b] = 1` wale bits le jaata hai; jab tak `l < r` aur `(cur ^ lost) >= k` sikodo; `cur >= k` hone par `r - l + 1` record karo; har test par reset; O(30 · n).

**Jab window ki condition monotone ho par operation undo na ho sake, to har bit ki ginti rakho: ginti wo yaad rakhti hai jo OR bhool jaata hai, aur window khisak sakti hai.**
