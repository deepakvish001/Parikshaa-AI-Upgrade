## Samasya

**Alag-alag wazanon ki ek sorted list di hai jo 1 anjaan jagah se ghuma di gayi hai (ya bilkul nahi ghumi). `q` sawaalon ke jawab do: wazan `x` ke liye `≤ x` sabse bada wazan (floor) aur `≥ x` sabse chhota wazan (ceil) print karo, aur jis taraf koi chain nahi uske liye `-1`.**

```
Input:
7 4
52 61 70 85 12 23 37
37
50
8
90

Output:
37 37
37 52
-1 12
85 -1
```

Stand 85 wali chain ke baad ruka, to list 52 se shuru hoti hai, 85 tak chadhti hai, 12 par girti hai aur phir 37 tak chadhti hai. Ek chain theek 37 ki hai, to dono jawab 37 hain. 50 ke liye usse neeche sabse bhaari chain 37 hai aur usse upar sabse halki 52. 8 ke liye koi chain itni halki nahi, aur 90 ke liye koi chain itni bhaari nahi.

## Samasya samjho

Turant code par mat koodo. Ghumi hui list gadbad lagti hai, par draw karte hi uski shakal bahut saaf dikhti hai, aur poora hal usi shakal se nikalta hai.

Statement dobara padho aur zaroori hisse mark karo:

- Wazan **sab alag hain**. To "zyada se zyada `x` wali sabse bhaari chain" 1 hi chain hai, kabhi tie nahi.
- List **sorted hai, phir ek baar ghumi**. Aage se padho to wo badhti hai, **ek baar girti hai**, aur phir badhti hai. Ho sakta hai wo bilkul na ghumi ho.
- Har `x` ke liye hum **2 numbers** print karte hain: floor (`≤ x` sabse bada) aur ceil (`≥ x` sabse chhota). **Ye zaroori hai:** hum wazan print karte hain, position nahi.
- Jis taraf koi chain nahi, wahan **`-1`** print hota hai. Jab koi chain theek `x` ki ho, to floor aur ceil dono `x` hain.

Ye raha Sample 1 apne indexes ke saath (0-based, jaise code me):

| index | 0 | 1 | 2 | 3 | 4 | 5 | 6 |
|---|---|---|---|---|---|---|---|
| a[i] | 52 | 61 | 70 | 85 | 12 | 23 | 37 |

Ise 2 tukdon me dekho. Index 0 se 3 par `52 61 70 85` hain: sorted, aur ye **bhaari** chains hain. Index 4 se 6 par `12 23 37` hain: sorted, aur ye **halki** chains hain. Har bhaari wazan har halke wazan se bada hai, kyunki light run sorted kram ki shuruaat hai aur heavy run uska ant. Inhe hum **heavy run** aur **light run** kahenge.

> **Note:** Interview me kuch bhi design karne se pehle poochho "kya list bilkul na ghumi ho sakti hai?" aur "kya values alag hain?". Na ghumi list ka heavy run khaali hota hai, aur dohraaye values neeche wali turn search ko tod dete. Dono jawab code badal dete hain.

Hal ki shakal, hal jaanne se pehle:

```
read n, q and the list -> find where the list drops, once -> for each x: 1 floor search + 1 ceil search -> print q lines
```

### Input ke baare me sawaal

- Kitni chains? **1 se 10^5 tak.**
- Kitne customers? **1 se 10^5 tak.**
- Ek wazan kitna bada? **1 se 10^9 tak.** Ye `int` me aa jaata hai, par aadat ke liye hum `long long` / `long` rakhte hain; comparisons wahi rehte hain.
- Kya wazan alag hain? **Haan.**
- Kya list na ghumi ho sakti hai? **Haan.** Tab wo bas sorted hai.
- Kya `x` har wazan se chhota, ya har wazan se bada ho sakta hai? **Haan.** `-1` yahin se aata hai.

### Output ke baare me sawaal

- Kitni lines? **Har customer ki 1, `q` lines, har line me 2 numbers.**
- Kya dono numbers `-1` ho sakte hain? **Nahi.** Kam se kam 1 chain hai, aur wo ya to `≤ x` hai ya `≥ x`.
- Agar `x` list par hai, to kya print karein? **`x x`.**

Ab task samajh aa gaya. Chalo hal dhundhte hain.

## Hal tak pahuncho

Kuch customers ke jawab haath se nikaalte hain.

**Example 1:** Sample 1, `52 61 70 85 12 23 37` aur `x = 37, 50, 8, 90` → `37 37`, `37 52`, `-1 12`, `85 -1`.

**Kyun ye example?** Isme 1 hi test me 4 tarah ke jawab hain: `x` list par, `x` 2 runs ke beech ke gap me, `x` sabse neeche aur `x` sabse upar. Gap wala case dilchasp hai: floor light run se aata hai aur ceil heavy run se.

**Example 2:** `5 10 15 20` (na ghumi) aur `x = 15, 1, 12, 25` → `15 15`, `-1 5`, `10 15`, `20 -1`.

**Kyun ye example?** Ye wo case hai jo log bhool jaate hain. Koi girawat nahi, to heavy run hai hi nahi. Jo hal list ko hamesha 2 non-empty runs me baantta hai, wo yahan toot jaata hai.

**Example 3:** `90 15 30 45` (1 se ghumi) aur `x = 60, 90, 15` → `45 90`, `90 90`, `15 15`.

**Kyun ye example?** Heavy run sirf 1 chain hai, `90`, index 0 par. Maange gaye wazan girawat ke dono siron par baithe hain: 90 pehla element hai, 15 sabse halka. Run ke kinaare par koi bhi chook yahan dikh jaati hai.

**Example 4:** `30 50 70 90 10` (sabse halki chain aakhir me) aur `x = 10, 20` → `10 10`, `10 30`.

**Kyun ye example?** Ab light run bilkul aakhir me 1 akeli chain hai. `x = 20` ke liye floor wahi aakhri chain hai, 10, aur ceil list ki pehli chain, 30.

Chalo index 0 se shuru karke Example 1 haath se, dheemi tarah, hal karte hain. `x = 50` ke liye list par chalo aur har taraf ka best rakho:

- `a[0] = 52`: `52 > 50`, ceil ka ummeedwar. Ab tak best ceil 52.
- `a[1] = 61`: 50 se upar, par 52 se halka nahi.
- `a[2] = 70`, `a[3] = 85`: 50 se upar, behtar nahi.
- `a[4] = 12`: `12 ≤ 50`, floor ka ummeedwar. Ab tak best floor 12.
- `a[5] = 23`: `23 ≤ 50` aur 12 se bhaari. Best floor 23.
- `a[6] = 37`: `37 ≤ 50` aur 23 se bhaari. Best floor 37.

To `37 52`. Dekho jawab kahan se aaye: floor light run ka **aakhri** element tha, aur ceil heavy run ka **pehla** element. Turn ne unhe list me door kar diya, jabki sorted kram me wo padosi hain.

Observations:

- **List 2 sorted runs hai.** Girawat se pehle heavy run, girawat ke baad light run, aur har bhaari wazan har halke wazan se bada.
- **1 sorted run ke andar floor "last true" hai aur ceil "first true".** Sorted run par test `a[i] ≤ x` true, true, ..., false, false padhta hai, to floor last true hai. Test `a[i] ≥ x` false, ..., true, true hai, to ceil first true hai. Ye theek is chapter ke 2 templates hain.
- **Girawat bhi binary search se mil sakti hai.** Har element ko aakhri element `a[n - 1]` se milao: heavy run poora `> a[n - 1]` hai, light run poora `≤ a[n - 1]`. To `a[i] ≤ a[n - 1]` false, ..., false, true, ..., true hai: phir se first true.
- **1 comparison run chun leta hai.** Agar heavy run khaali nahi aur `a[0] ≤ x`, to floor heavy run me hai (uska sabse chhota wazan bhi fit hai). Warna floor, agar hai, light run me hai. Ceil ke liye: agar `x ≤ a[n - 1]`, to light run me ek wazan `≥ x` hai aur wo har bhaari wazan se halka hai, to ceil wahin hai. Warna sirf heavy run me ho sakta hai.

**Pehle ek galat raasta.** List "sorted hai, bas ghumi hai", to haath poori list par plain templates ki taraf jaata hai: floor ke liye `a[i] ≤ x` par last true, ceil ke liye `a[i] ≥ x` par first true, `lo = 0, hi = n - 1`. Example 1 par `x = 37` ke saath: floor search `mid = 3` dekhti hai, `a[3] = 85 > 37`, to left jaati hai, `hi = 2`. Phir `mid = 1`, `61 > 37`, phir left; phir `mid = 0`, `52 > 37`, aur search kuch nahi deti: floor `-1`. **Lekin ye galat jawab hai!** 37 list par hai, index 6 par. Is list par test `a[i] ≤ 37` false, false, false, false, true, true, true padhta hai: pehle false phir true, last true jo chahta hai uska ulta, to search galat disha me chalti hai. **Seekh: binary search ko us range par monotone test chahiye jise wo dhundhti hai. Ghumi list par `x` wala test sirf har run ke andar monotone hai, to pehle list ko uske runs me baanto.**

**Ek doosra galat raasta.** Koi list ko sahi baant-ta hai, girawat ko "pehla index jiska wazan `a[0]` se chhota hai" se dhundhta hai, aur aisa index na ho to 0 leta hai. Phir floor ke liye likhta hai "agar `a[0] ≤ x`, to heavy run `a[0..piv - 1]` me dhundho". Example 2 (`5 10 15 20`, na ghumi) par `piv = 0`, to heavy run `a[0..-1]` hai, khaali. `x = 15` ke liye `a[0] = 5 ≤ 15`, code khaali heavy run me dhundhta hai aur floor `-1` print karta hai. **Lekin ye galat jawab hai!** Floor 15 hai. **Seekh: jab koi bantwara ek tukda khaali chhod sakta hai, to search ko us tukde me bhejne wala har niyam check kare ki wo khaali nahi. "Na ghumi" ek asli input hai, koi kona nahi jise chhod do.**

### Brute force

Seedha tareeka upar wala haath ka hisaab hai: har customer ke liye har chain dekho.

```
for each x:
    fl = -1, ce = -1
    for each weight w in the list:
        if w <= x and w > fl: fl = w
        if w >= x and (ce == -1 or w < ce): ce = w
    print fl, ce
```

Ye saaf sahi hai: ye har chain dekhta hai aur har taraf ka best rakhta hai. Ise ye bhi fark nahi padta ki list ghumi hai.

Kitna dheema? Har customer `n` baar dekhne ka kharcha hai. `n = 10^5` aur `q = 10^5` ke saath ye `10^10` baar dekhna hai. Hamare sabse bade tests me `8.5 · 10^4` chains aur `5 · 10^4` customers hain, lagbhag `4 · 10^9` baar dekhna, aur C++ version 1 second ki limit ke saamne lagbhag 4 second leta hai. Chhote tests ke liye ye achha checker hai.

Barbaadi kahan hai? Har customer wahi list dobara chalta hai, aur ye bhool jaata hai ki list lagbhag sorted hai. Sorted data hi to binary search ka auzaar hai.

### Optimal

Kaam 2 phases me karo.

**Phase 1, ek baar: turn dhundho.** `piv` sabse halki chain ka index ho. Test `a[i] ≤ a[n - 1]` heavy run par false aur light run par true hai, aur `i = n - 1` par pakka true hai. To `piv` first true hai, default `n - 1` ke saath:

```
lo = 0, hi = n - 1, ans = n - 1
while lo <= hi:
    mid = lo + (hi - lo) / 2
    if a[mid] <= a[n - 1]: ans = mid, hi = mid - 1
    else: lo = mid + 1
piv = ans
```

`a[0]` ki jagah `a[n - 1]` se kyun milayein? Kyunki `a[n - 1]` hamesha light run me hai, to test wahan true hai aur first true hamesha maujood hai. Jab list na ghumi ho, har element `≤ a[n - 1]` hai, first true index 0 hai, aur `piv = 0` bina kisi special case ke nikalta hai. `a[0]` ke saath na ghumi list me koi true hai hi nahi, aur default dhyaan se chunna padta hai; doosra galat raasta theek yahin se aaya tha.

Ab heavy run `a[0..piv - 1]` hai (`piv = 0` par khaali) aur light run `a[piv..n - 1]` (kabhi khaali nahi).

**Phase 2, har customer: run chuno, phir usme dhundho.**

Floor (`≤ x` sabse bada):

- Agar `piv > 0` aur `a[0] ≤ x`: sabse chhota bhaari wazan fit hai, to floor heavy run me hai aur light run ki har cheez se bada hai. `lo = 0, hi = piv - 1` me dhundho.
- Warna: koi bhaari wazan fit nahi (ya hai hi nahi), to light run `lo = piv, hi = n - 1` me dhundho. Ho sakta hai kuch na mile; tab floor `-1` hai.

Run ke andar `a[mid] ≤ x` par last true chalao: true par `f = mid; lo = mid + 1`, warna `hi = mid - 1`, shuru me `f = -1`.

Ceil (`≥ x` sabse chhota):

- Agar `x ≤ a[n - 1]`: sabse bhaari halka wazan kaafi hai, to light run me ceil hai, aur har halka wazan har bhaari wazan se halka hai. `lo = piv, hi = n - 1` me dhundho.
- Warna: koi halka wazan kaafi nahi. Heavy run `lo = 0, hi = piv - 1` me dhundho. Na ghumi list me ye khaali hai, tab search kuch nahi deti aur ceil `-1` hai, jo sahi hai: `x` har wazan se upar hai.

Run ke andar `a[mid] ≥ x` par first true chalao: true par `c = mid; hi = mid - 1`, warna `lo = mid + 1`, shuru me `c = -1`.

Chalo Example 1 chalaate hain. Phase 1: `a[n - 1] = 37`.

- `lo = 0, hi = 6`, `mid = 3`, `a[3] = 85 ≤ 37`? Nahi, `lo = 4`.
- `mid = 5`, `a[5] = 23 ≤ 37`? Haan, `ans = 5`, `hi = 4`.
- `mid = 4`, `a[4] = 12 ≤ 37`? Haan, `ans = 4`, `hi = 3`. Loop khatam: `piv = 4`.

Heavy run: index 0 se 3 (`52 61 70 85`). Light run: index 4 se 6 (`12 23 37`).

- `x = 37`. Floor: `a[0] = 52 ≤ 37`? Nahi, to light run. 4..6 par `a[mid] ≤ 37` ka last true: `mid = 5` (23, haan, `f = 5`, `lo = 6`), `mid = 6` (37, haan, `f = 6`, `lo = 7`). Floor 37. Ceil: `37 ≤ a[6] = 37`, to light run. `a[mid] ≥ 37` ka first true: `mid = 5` (23, nahi, `lo = 6`), `mid = 6` (37, haan, `c = 6`). Ceil 37. Line `37 37`.
- `x = 50`. Floor: `52 ≤ 50`? Nahi, light run; har halka wazan `≤ 50` hai, last true index 6 par rukta hai: 37. Ceil: `50 ≤ 37`? Nahi, heavy run 0..3; `a[mid] ≥ 50` ka first true: `mid = 1` (61, haan, `c = 1`, `hi = 0`), `mid = 0` (52, haan, `c = 0`). Ceil 52. Line `37 52`.
- `x = 8`. Floor: light run, `12 ≤ 8` har jagah false, `f` `-1` hi rehta hai. Ceil: `8 ≤ 37`, light run, first true index 4 hai: 12. Line `-1 12`.
- `x = 90`. Floor: `52 ≤ 90`, heavy run 0..3; sab `≤ 90` hain, last true index 3 hai: 85. Ceil: `90 ≤ 37`? Nahi, heavy run; kuch bhi `≥ 90` nahi, `c` `-1` hi rehta hai. Line `85 -1`.

Saari 4 lines haath ke hisaab se milti hain. Aur Example 2, `5 10 15 20`: phase 1 `piv = 0` deta hai, to heavy run khaali hai aur `piv > 0` false hai; har floor search light run me jaati hai, jo poori list hai. `x = 25` ke liye ceil ka test `25 ≤ a[3] = 20` false hai, to ceil khaali heavy run `0..-1` me dhundhta hai: loop chalta hi nahi, aur ceil `-1` hai. Sahi.

> **Note:** 2 run choices symmetric nahi hain. Floor heavy run ke sabse chhote wazan `a[0]` ke baare me poochhta hai; ceil light run ke sabse bade wazan `a[n - 1]` ke baare me. Har sawaal hai "kya behtar run me `x` ki meri taraf ek wazan hai?" Ise isi tarah, `x` ke sabse paas wale run ke sire ke saath, likhne se zyaadatar gadbad bach jaati hai.

**C++.**

```cpp
int lo = 0, hi = n - 1, ans = n - 1;
while (lo <= hi) {
    int mid = lo + (hi - lo) / 2;
    if (a[mid] <= a[n - 1]) { ans = mid; hi = mid - 1; }
    else lo = mid + 1;
}
int piv = ans;
// for each x:
if (piv > 0 && a[0] <= x) { lo = 0; hi = piv - 1; }
else { lo = piv; hi = n - 1; }
int f = -1;
while (lo <= hi) {
    int mid = lo + (hi - lo) / 2;
    if (a[mid] <= x) { f = mid; lo = mid + 1; }
    else hi = mid - 1;
}
if (x <= a[n - 1]) { lo = piv; hi = n - 1; }
else { lo = 0; hi = piv - 1; }
int c = -1;
while (lo <= hi) {
    int mid = lo + (hi - lo) / 2;
    if (a[mid] >= x) { c = mid; hi = mid - 1; }
    else lo = mid + 1;
}
// print (f >= 0 ? a[f] : -1) and (c >= 0 ? a[c] : -1)
```

`hi = piv - 1` `-1` ho sakta hai. Koi baat nahi: `lo = 0 > hi = -1`, loop kabhi nahi chalta, aur `c` `-1` rehta hai. Hum kabhi `a[-1]` nahi padhte.

**Java.**

```java
int lo = 0, hi = n - 1, ans = n - 1;
while (lo <= hi) {
    int mid = lo + (hi - lo) / 2;
    if (a[mid] <= a[n - 1]) { ans = mid; hi = mid - 1; }
    else lo = mid + 1;
}
int piv = ans;
// for each x:
if (piv > 0 && a[0] <= x) { lo = 0; hi = piv - 1; }
else { lo = piv; hi = n - 1; }
int f = -1;
while (lo <= hi) {
    int mid = lo + (hi - lo) / 2;
    if (a[mid] <= x) { f = mid; lo = mid + 1; }
    else hi = mid - 1;
}
if (x <= a[n - 1]) { lo = piv; hi = n - 1; }
else { lo = 0; hi = piv - 1; }
int c = -1;
while (lo <= hi) {
    int mid = lo + (hi - lo) / 2;
    if (a[mid] >= x) { c = mid; hi = mid - 1; }
    else lo = mid + 1;
}
// print (f >= 0 ? a[f] : -1) and (c >= 0 ? a[c] : -1)
```

Java me arrays par custom range aur "last true" flavour wala `lower_bound` nahi hai, to template hum khud likhte hain. `Arrays.binarySearch(a, from, to, key)` hai, par wo "koi index ya negative insertion point" lautata hai aur maanta hai ki range sorted hai; thodi decoding ke saath wo bhi 1 run ke andar chal jaata, par template sahi likhna zyada chhota hai.

**Ye sahi kyun hai?** Phase 1: test `a[i] ≤ a[n - 1]` har heavy index par false hai (bhaari wazan har halke wazan se bade hain, `a[n - 1]` samet) aur har light index par true (`a[n - 1]` sabse bada halka wazan hai). To ye false-phir-true hai, aur first true pehla light index deta hai. Phase 2, floor: agar heavy run me koi wazan `≤ x` hai, to uska sabse chhota wazan `a[0]` bhi `≤ x` hai, aur aisa koi bhi bhaari wazan har halke wazan ko harata hai, to floor `≤ x` wala aakhri bhaari wazan hai. Agar nahi, to sirf halke wazan `≤ x` ho sakte hain, aur floor unme aakhri hai, ya koi nahi. Ceil ka tark `a[n - 1]` ke saath iska aaina hai. Sorted run ke andar 2 templates last true aur first true dete hain, jo us run ke floor aur ceil hain.

**Ek aur tareeka, wahi idea sorted kram me.** Sorted kram light run ke baad heavy run hai, to floor aur ceil sorted kram me padosi hain. Ceil ke liye 1 first-true search karo, aur phir floor ya to wahi chain hai (jab wo `x` ki ho) ya sorted kram me usse theek pehle wali chain. Isse 1 search bachti hai, par "theek pehle wali chain" runs ke jod par dhyaan maangti hai (sorted kram me `a[0]` se pehle `a[n - 1]` aata hai, aur `a[piv]` se pehle kuch nahi). 2 alag searches sahi likhna aasan hai aur sirf `2 log n` lagti hain.

**C++ library note.** 1 sorted run ke andar C++ library me ye searches pehle se hain: `upper_bound(a.begin() + lo, a.begin() + hi + 1, x)` minus 1 floor index hai, aur usi range par `lower_bound` ceil index. Ye bhi yahan pass hote hain. Hum closed template likhte hain taaki C++, Java aur Python ek hi code baantein.

**Complexity ke dabbe.** Brute force O(n · q) hai. Behtar kya ho sakta hai? Ek copy ek baar sort karna O(n log n + q log n) deta, jo bhi pass hota; par list pehle se 2 sorted runs hai, to hume sirf turn chahiye, O(log n) me. Phir har customer 2 binary searches hai, O(log n). Input padhna to padega hi, to yahan O(n + q log n) sabse achha hai.

## Code likho

Agar 2 runs aur 2 run choices saaf hain, to code chhota hai. Pehle sanity checks:

- Kya turn customers se pehle ek baar mila, test `a[mid] ≤ a[n - 1]` aur default `n - 1` ke saath?
- Kya floor ka niyam search ko heavy run me bhejne se pehle `piv > 0` check karta hai?
- Kya dono test non-strict hain: floor ke liye `a[mid] ≤ x`, ceil ke liye `a[mid] ≥ x`?
- Kya `f` aur `c` `-1` se shuru hote hain, aur sirf true branch me set hote hain?
- Kya har search ke liye `lo` aur `hi` reset hote hain, taaki 1 search wahan se shuru na ho jahan pichhli ruki?
- Kya input tez padha jaata hai, aur `q` lines 1 output string me jama hoti hain?

**Input ke size ke baare me.** Sabse bade tests me lagbhag `8.5 · 10^4` wazan aur `5 · 10^4` customers hain, 900 KB input ke paas aur lagbhag utna hi output. Isliye C++ `ios::sync_with_stdio(false)` aur `cin.tie(nullptr)` use karta hai, Java chhoti `In` class (`StringTokenizer` ke saath `BufferedReader`), aur dono jawab print karne se pehle 1 string me jama karte hain.

**Brute force ke saath test karo.** Is tarah ke code par bharosa karne ka sabse tez tareeka stress test hai: random chhoti lists (sorted, alag, random maatra se ghumi, kabhi 0 se), wazanon ke aas-paas random `x`, aur har ek par brute force se milaan. 0 se ghumana jaan-boojh kar mix me hona chahiye; random turns ke saath wo `n` me 1 baar hi aata hai, aur "na ghumi" wala bug aise hi chhupta hai.

[[code-tabs]]

C++, Java aur Python code kadam-kadam milte hain: list padho, first true se `piv` dhundho, phir har customer ke liye floor ka run chuno, last true chalao, ceil ka run chuno, first true chalao, aur 2 numbers print karo. C version wahi program hai, `scanf` aur 1 buffer me `sprintf` ke saath. JavaScript saare numbers ek saath padhta hai; `10^9` tak ke wazan plain number me exact hain.

## Jaancho aur seekho

Chalo code ko Sample 1 par chalaate hain. Hum dekhte hain turn search sabse halki chain par rukti hai, aur phir har customer ki floor aur ceil searches ek run chunti hain aur rukti hain.

[[visual:turning-stand-dry-run]]

Turn index 4 par hai. 37 ke liye dono searches index 6 par rukti hain. 50 ke liye floor index 6 (light run) par aur ceil index 0 (heavy run) par rukti hai. 8 ke liye floor ko kuch nahi milta aur ceil index 4 par rukti hai. 90 ke liye floor index 3 par rukti hai aur ceil ko kuch nahi milta.

**Time complexity:** turn ke liye O(log n), ek baar, aur har customer ke liye O(log n), `n = 10^5` ke liye lagbhag 17 steps tak ki 2 searches. Input padhne ke saath ye O(n + q log n) hai, `q = 10^5` ke liye lagbhag `3.4 · 10^6` search steps, jabki brute force ke `10^10` baar dekhna.

**Space complexity:** list rakhne ke liye O(n). Input ke saath aur kuch nahi badhta.

Dilchasp observations:

- **Ghumi sorted list 2 sorted lists hai, agal-bagal.** Jod mil gaya, to har sorted-list auzaar har tukde ke andar phir kaam karta hai.
- **Turn dhundhne ke liye aakhri element se milao.** `a[n - 1]` hamesha light run me hai, to first true hamesha maujood hai, aur na ghumi list ko koi special case nahi chahiye.
- **Floor aur ceil alag runs se aa sakte hain.** Jab `x` gap me girta hai, floor light run ka ant hai aur ceil heavy run ki shuruaat, list me door-door.
- **Run ke kis sire se milaate ho, ye maayne rakhta hai.** Floor heavy run ka sabse chhota wazan check karta hai, ceil light run ka sabse bada.
- **Khaali range template ke liye theek input hai.** `lo = 0, hi = -1` 0 baar chalta hai aur jawab `-1` par chhod deta hai.

Humne kaise test kiya:

- Brute force ne, har chain dekh kar, har chhota test check kiya.
- Na ghumi lists, 1 se ghumi (sabse bhaari chain pehle) aur `n - 1` se ghumi (sabse halki chain aakhir) lists size 0 aur 1 ke runs check karti hain.
- Runs ke beech ke gap wale wazan check karte hain ki floor aur ceil alag runs se aate hain.
- `a[1]` ke, sabse bhaari aur sabse halki chain ke barabar maange gaye wazan `≤` ki jagah `<` ko pakadte hain.
- Sabse halki se neeche aur sabse bhaari se upar wale wazan har taraf ka `-1` check karte hain.
- Poori ghumi list par plain search lagbhag har ghumi test par fail hoti hai.
- `8.5 · 10^4` chains aur `5 · 10^4` customers har customer par scan ko pakadte hain.

Aam galtiyan:

- Poori ghumi list par plain templates chalana.
- Turn `a[mid] < a[0]` se dhundhna aur phir bhool jaana ki na ghumi list me heavy run khaali hai.
- Strict tests (`<`, `>`), jo theek `x` ki chain ko chhod dete hain.
- Kahan dhundhna hai chunte waqt `x` ko run ke galat sire se milana.
- Wazan ki jagah index print karna, ya 2 ki jagah 1 number.

Is chapter ke related problems: `rotation-count-of-roster` (wahi turn search, turn ki maatra ke roop me print), `rotated-repeats-exist` (dohraaye values wali ghumi list, jahan worst case me turn search binary search nahi reh sakti) aur `last-affordable-day` (sorted list par last true, bina turn ke).

Interview follow-ups:

- **Agar wazan dohra sakte hon to?** Jab dohraaye values jod ke aar-paar lipat jaate hain (jaise `5 5 1 5 5`), to test `a[i] ≤ a[n - 1]` false-phir-true nahi rehta. Turn ek baar linear pass se dhundho, O(n) me, phir 2 runs phir sorted hain aur har sawaal ki searches O(log n) rehti hain.
- **Agar customer sabse paas wala wazan chahe to?** `x - floor` aur `ceil - x` milao aur chhota lo, ties ke ek niyam ke saath.
- **Agar customer `x` se bhaari k-th chain maange to?** Sorted place `s` ko index `(s + piv) % n` par map karo; phir "ceil ki sorted place plus `k - 1`" use deti hai, agar wo `n` se kam ho.
- **Agar din bhar chains judti aur hatti rahein to?** Ghumi array madad nahi karti. Wazan balanced search tree me rakho (`lower_bound` ke saath `std::set`, `floor` aur `ceiling` ke saath Java `TreeSet`).
- **Agar pehle turn dhundhna mana ho to?** 1 combined search kar sakte ho jo har `mid` par tay kare kaunsa half sorted hai, par wo lambi hai aur galti aasan; turn ek baar dhundhna saaf aadat hai.

**Revision card:** turn `piv` = `a[i] ≤ a[n - 1]` par first true; heavy run `a[0..piv - 1]`, light run `a[piv..n - 1]`; floor = `a[i] ≤ x` par last true, heavy run me agar `piv > 0` aur `a[0] ≤ x`, warna light run me; ceil = `a[i] ≥ x` par first true, light run me agar `x ≤ a[n - 1]`, warna heavy run me; kuch na mile to `-1`; har sawaal O(log n).

**Jab sorted list ghuma di gayi ho, to har search me turn se mat lado: use ek baar dhundho, aur tum phir 2 sorted lists par wapas ho.**
