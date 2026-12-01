## Samasya

**`n` alag numbers ki ek list increasing order me thi, aur phir uska aakhri element `k` baar aage le jaaya gaya, `0 ≤ k < n` ke saath. List jaisi abhi hai wo di hai, `k` dhoondho.**

```
Input:
2
7
34 40 47 12 15 21 30
3
5 8 13

Output:
3
0
```

Pehla chart `12 15 21 30 34 40 47` tha. Raat 1 ne 47 ko upar pahunchaaya, raat 2 ne 40, raat 3 ne 34. To wo 3 baar ghooma. Doosra chart abhi bhi increasing order me hai: wo 0 baar ghooma.

## Samasya samjho

Turant code par mat koodo. Pehle kaagaz par dekhte hain ki ek turn chart ke saath kya karta hai.

Chart `3 8 11 15` lo aur use ghumaao, ek raat ek baar:

```
k = 0:  3  8 11 15
k = 1: 15  3  8 11
k = 2: 11 15  3  8
k = 3:  8 11 15  3
```

Dekho sabse chhota number, 3, kahan hai: index 0, phir 1, phir 2, phir 3. **Har turn sabse chhote number ko 1 jagah neeche dhakelta hai.** To `k` turns ke baad wo index `k` par baitha hai. Poori samasya ye hai: **sabse chhote number ka index dhoondho.**

Aur `k = 4` chart ko waapas `3 8 11 15` par le aata, `k = 0` jaisa. Isiliye statement kehta hai `k < n`: warna jawab unique nahi hota.

Wo details jo output tay karti hain:

- **Yahan jawab me indexes 0-based hain.** Kabhi na ghooma chart 0 print karta hai, to `k` theek sabse chhote number ka 0-based index hai. Koi `+ 1` nahi.
- **Turn right ki taraf hai:** aakhri line upar jaati hai. Agar ise left turn se mila diya, to `n - k` print karoge.
- **Chart bilkul na ghooma ho sakta hai.** Tab wo seedha increasing hai, aur jawab 0 hai.
- **Chart me 1 line ho sakti hai.** Tab `k` 0 hi hona chahiye.
- **`T` charts hain,** aur har ek ka jawab apni line par jaata hai.

Hal ka dhaancha, hal jaanne se pehle:

```
read T charts -> for each chart: index of the smallest number -> print it
```

> **Note:** Jab problem kisi operation ko `k` baar dohraaye, to code sochne se pehle ek chhota case 0, 1, 2 aur 3 steps ke baad likho. Pattern (yahan, "sabse chhota number har turn 1 jagah khisakta hai") aksar kaagaz ki 4 lines me dikh jaata hai.

### Input ke baare me sawaal

- Kitne charts? **1 se 10^4 tak.**
- Chart kitna lamba? **1 line se.** Saare charts ka total zyada se zyada 10^5 hai.
- Kya numbers alag hain? **Haan,** ek chart ke andar. Isse sabse chhota number unique hota hai.
- Number kitna bada? **1 se 10^6 tak.** `int` kaafi hai.
- Kya har chart sach me ghumaayi gayi increasing list hai? **Haan,** statement iska vaada karta hai.

### Output ke baare me sawaal

- Kya print hota hai? **Har chart ka 1 number, `k`.**
- Sabse chhota mumkin jawab? **0,** kabhi na ghoome chart ke liye.
- Sabse bada? **`n - 1`,** jab sabse chhota number aakhri line par ho.

Chhote sawaal, par har ek code badalta hai: koi `+ 1` nahi, koi `n - k` nahi, aur cases `k = 0` aur `k = n - 1` dono chalne chahiye.

Ab task pata hai. Chalo hal dhoondhte hain.

## Hal tak pahuncho

Chalo pehle kuch cases haath se nikaalte hain.

**Example 1:** `34 40 47 12 15 21 30` → 3, aur `5 8 13` → 0.

**Kyun ye example?** Pehla chart beech me ghooma hai, to usme asli "front part" aur asli "turned part" hai. Doosra chart bilkul nahi ghooma, wo case jo sabse aam shortcut ko todta hai. Dono dimaag me karne layak chhote hain.

**Example 2:** `42` → 0, aur `9 2 4 7` → 1.

**Kyun ye example?** 1 line ka chart sabse chhota input hai. `9 2 4 7` ek baar ghooma: sirf 1 number upar gaya.

**Example 3:** `11 14 17 20 25 3` → 5.

**Kyun ye example?** Sabse chhota number aakhri line par hai, to `k = n - 1`, sabse bada allowed jawab. Jo search aakhri line kabhi check nahi karta wo ise chhod deta hai.

Chalo Example 1 ke pehle chart par index 0 se shuru karte hain aur bas chalte hain:

- index 0: 34.
- index 1: 40, bada.
- index 2: 47, bada.
- index 3: 12, **apne pehle wale number se chhota.** Yahi giraavat hai.
- index 4: 15, index 5: 21, index 6: 30, phir se badhte hue.

Sabse chhota number 12 hai, index 3 par. Ye chaal brute force hai: har number dekho, sabse chhote ka index rakho.

Ab chart ko 2 hisson me dekho:

```
index:   0  1  2 | 3  4  5  6
number: 34 40 47 | 12 15 21 30
        front     turned part
```

Observations:

- **Front part purane chart ke neeche se aaya,** to usme har number turned part ke har number se bada hai.
- **Aakhri number, 30, turned part ka hai** (ya, agar chart kabhi nahi ghooma, to wo sabse bada number hai).
- To **front part ka har number aakhri number se bada hai,** aur **sabse chhote number se aage ka har number zyada se zyada aakhri number jitna hai.**
- Matlab `a[i] <= a[n - 1]` **false, false, false, phir true, true, true, true** hai. Ek monotone predicate. First true index 3 par hai, sabse chhota number.

Lesson ka first-true template theek yahi shakal dhoondhta hai.

### Brute force

Seedha tareeka har number dekhta hai.

```
best = 0
for i = 1 to n - 1:
    if a[i] < a[best]: best = i
print best
```

Ye saaf taur par sahi hai: sabse chhota number index `k` par baitha hai, aur ye loop sabse chhote number ka index dhoondhta hai.

Ye kitna dheema hai? Har chart par O(n), to kul O(10^5). **Yahan ye kaafi tez hai,** kyunki chart padhna pehle hi O(n) hai. Hum phir bhi binary search likhte hain, 2 wajah se. Pehli, yahi skill ye chapter sikhaata hai, aur agle problems turn point ko ek bade search ke andar ek kadam ki tarah use karte hain, jahan har sawaal par O(n) bahut dheema hai. Doosri, jab chart pehle se memory me ho aur uske baare me kai sawaal aayen, to turn ko O(log n) me dhoondhna hi unhe tez rakhta hai. Brute force hamara `brute.py` hai, aur wo har test check karta hai.

### Optimal

Hum wo pehla index dhoondhte hain jahan `a[mid] <= last` true hai, `last = a[n - 1]` ke saath. Hum lesson ka **ek hi template** use karte hain.

```
last = a[n - 1]
ans = n - 1                 // the last line is always true
lo = 0, hi = n - 1
while lo <= hi:
    mid = lo + (hi - lo) / 2
    if a[mid] <= last: ans = mid, hi = mid - 1
    else:              lo = mid + 1
print ans
```

Jab `a[mid] <= last` true ho, to `mid` sabse chhota number hai ya uske baad kahin, to jawab `mid` hai ya uske left me: hum use likhte hain aur `hi` khiskaate hain. Jab false ho, to `mid` front part me hai, to jawab uske right me hai: hum `lo` khiskaate hain.

Default `ans = n - 1` surakshit hai kyunki aakhri line hamesha `a[n - 1] <= a[n - 1]` poori karti hai. Loop kam se kam wo hamesha dhoondh leta hai.

Chalo Example 1 ka pehla chart chalaate hain, `last = 30` ke saath:

- `lo = 0, hi = 6`, `mid = 3`, 12 `<= 30`: true. `ans = 3`, `hi = 2`.
- `lo = 0, hi = 2`, `mid = 1`, 40 `<= 30`: false. `lo = 2`.
- `lo = 2, hi = 2`, `mid = 2`, 47 `<= 30`: false. `lo = 3`.
- `lo = 3 > hi = 2`: ruko. 3 print karo.

Doosra chart, `5 8 13`, `last = 13` ke saath:

- `lo = 0, hi = 2`, `mid = 1`, 8 `<= 13`: true. `ans = 1`, `hi = 0`.
- `lo = 0, hi = 0`, `mid = 0`, 5 `<= 13`: true. `ans = 0`, `hi = -1`.
- Ruko. 0 print karo.

Aur Example 3, `11 14 17 20 25 3` `last = 3` ke saath: aakhri ko chhodkar har number 3 se upar hai, to har look right jaata hai, aur loop default `ans = 5` par khatam hota hai. Sahi.

Example 2 ka doosra chart, `9 2 4 7`, `last = 7` ke saath:

- `lo = 0, hi = 3`, `mid = 1`, 2 `<= 7`: true. `ans = 1`, `hi = 0`.
- `lo = 0, hi = 0`, `mid = 0`, 9 `<= 7`: false. `lo = 1`.
- Ruko. 1 print karo.

Aur 1 line ke chart, `42`, me `lo = hi = 0`, `mid = 0`, aur 42 `<= 42` true hai, to wo 1 look ke baad 0 print karta hai. Template ko `n = 1` ke liye koi special case nahi chahiye.

Tum koi bhi jawab haath se check bhi kar sakte ho: upar ki `k` lines ko waapas neeche le jaao, aur chart increasing hona chahiye. Example 1 ke pehle chart ke liye 34, 40 aur 47 ko neeche le jaane par `12 15 21 30 34 40 47` milta hai. Agar tumhara `k` kahin giraavat chhod de, to wo galat hai.

**Ye sahi kyun hai?** Maan lo sabse chhota number index `k` par hai. `i < k` ke liye `a[i]` front part me hai, jisme purane chart ke sabse bade numbers hain, aur aakhri number turned part me hai, to `a[i] > a[n - 1]`. `i ≥ k` ke liye numbers sabse chhote se `a[n - 1]` tak badhte hain, to `a[i] <= a[n - 1]`. To predicate theek `0..k - 1` par false hai aur theek `k..n - 1` par true, aur first-true loop `k` lautaata hai. Jab `k = 0` to predicate har jagah true hai aur loop left me 0 tak khisakta hai. Jab `k = n - 1` to sirf aakhri index true hai aur default use pakad leta hai.

Ab lalchaane wale galat raaste.

Pehla hai **aakhri ki jagah pehle number se compare karna**. Ye natural lagta hai: "turned part wo hissa hai jo `a[0]` se chhota hai". Example 1 ke pehle chart par ye chalta hai: 12, 15, 21 aur 30 34 se neeche hain, aur unme pehla index 3 par hai. **Lekin ye galat jawab hai!** Doosre chart, `5 8 13`, par koi number 5 se neeche nahi, to search kuch nahi dhoondhta. Agar uska "not found" default `n` hai, jaise library searches me, to wo 0 ki jagah 3 print karta hai. Seekh: **reference number aisa chuno ki har case me predicate kahin na kahin true ho.** Aakhri number hamesha turned part me hai, tab bhi jab chart kabhi nahi ghooma. Pehla number front part me sirf tab hai jab chart ghooma; jab nahi ghooma, to usse neeche kuch nahi.

Doosra galat raasta **strict comparison** hai, `a[mid] < last`, `ans = 0` se shuru. Turned part me aakhri ko chhodkar har number aakhri se strictly chhota hai, to zyaadatar charts phir bhi chalte hain. Par jab sabse chhota number khud aakhri number ho (`k = n - 1`, Example 3), to kuch bhi strictly chhota nahi, loop `ans` kabhi nahi likhta, aur 0 print karta hai. `<=` use karo, taaki aakhri line hamesha true ho.

Teesra galat raasta **disha** hai. Agar tum turn ko "pehli line neeche jaati hai" samjho, to `n - k` turns ginoge. Example 1 par ye `7 - 3 = 4` print karta hai. Operation phir padho: **aakhri** line **upar** jaati hai. Ise `3 8 11 15` → `15 3 8 11` par check karo: 1 turn ke baad sabse chhota number index 0 se index 1 par gaya, to `k` index hi hai.

> **Note:** Rotated-search family ke 2 reference points hain, `a[0]` aur `a[n - 1]`, aur chunaav maayne rakhta hai. `a[mid] <= a[n - 1]` har `k` ke liye chalta hai, 0 samet. `a[mid] >= a[0]` iski jagah front part batata hai, aur `k = 0` par front part khaali hai. Shak ho to apni condition ek na ghoome chart par test karo.

**C++: 1 chart ka turn.**

```cpp
int last = a[n - 1];
int ans = n - 1;
int lo = 0, hi = n - 1;
while (lo <= hi) {
    int mid = lo + (hi - lo) / 2;
    if (a[mid] <= last) { ans = mid; hi = mid - 1; }
    else lo = mid + 1;
}
out += to_string(ans) + "\n";
```

**Java: wahi.**

```java
int last = a[n - 1];
int ans = n - 1;
int lo = 0, hi = n - 1;
while (lo <= hi) {
    int mid = lo + (hi - lo) / 2;
    if (a[mid] <= last) { ans = mid; hi = mid - 1; }
    else lo = mid + 1;
}
out.append(ans).append('\n');
```

C++ library bhi yahi search kar sakti hai: `partition_point(a.begin(), a.end(), [&](int v) { return v > last; })` wo pehla element lautaata hai jahan "aakhri se bada" true rehna band hota hai, jo index `k` hai. Ye wahi first true hai, predicate ki tarah likha hua.

## Code likho

Agar example aur condition saaf hain, to ye hissa chhota hai. Pehle sanity checks:

- Kya condition `a[mid] <= a[n - 1]` hai, `<=` aur **aakhri** number ke saath?
- Kya `ans` `n - 1` se shuru hota hai, ek line jo hamesha true hai?
- Kya true par `hi = mid - 1` aur false par `lo = mid + 1` hota hai?
- Kya print hua jawab khud 0-based index hai, bina `+ 1` aur bina `n -` ke?
- Kya `T` charts ka loop har chart ke liye `n` dobara padhta hai?
- Kya output 1 buffer me jama hota hai, kyunki 10^4 lines ho sakti hain?

[[code-tabs]]

Saare 5 programs har chart padhte hain, uske aakhri number ko reference lete hain, aur default `n - 1` ke saath `a[mid] <= last` ka first-true search chalaate hain. C++ `ios::sync_with_stdio(false)` use karta hai, Java `In` class se padhta hai aur output `StringBuilder` me banata hai, aur Python saare tokens ek baar me padhta hai.

## Jaancho aur seekho

Chalo code ko Example 1 par chalaate hain aur search ko giraavat dhoondhte dekhte hain.

[[visual:duty-turn-dry-run]]

Pehle chart me pehla look, index 3, pehle se turned part me hai, to search left jaata hai. Indexes 1 aur 2 front part me hain, to wo do baar right jaata hai aur 3 ke saath rukta hai. Doosre chart me har look true hai, aur search left me index 0 tak khisakta hai.

**Time complexity:** search ke liye har chart O(log n), plus padhne ke liye O(n). Saare charts par ye padhne ke liye O(sum of n) hai aur `n = 10^5` ke liye har chart zyada se zyada lagbhag `17` looks.

**Space complexity:** padhe ja rahe chart ke liye O(n).

Dilchasp observations:

- **Ghumaayi gayi sorted list 2 sorted runs hai,** aur pehle run ka har number doosre run ke har number se bada hai.
- **Turn point ek first true hai.** `a[i] <= a[n - 1]` 2 runs ko theek baant deta hai.
- **Aakhri element se compare karo, pehle se nahi.** Aakhri element hamesha doosre run me hai, tab bhi jab pehla run khaali ho.
- **Turns ki ginti minimum ka index hai.** Search ke baad koi hisaab nahi chahiye.
- **Alag numbers maayne rakhte hain.** Repeats ke saath, aakhri ke barabar number dono runs me baith sakta hai, aur predicate monotone nahi rehta; us case ko dheema O(n) worst case chahiye, jaise `rotated-repeats-exist` me.

Humne ise kaise test kiya:

- Brute force, minimum ka index, ne har test check kiya.
- Kabhi na ghoome charts `a[0]` wale comparison ko pakadte hain.
- Aakhri line par sabse chhote number wale charts `ans = 0` ke saath strict `<` ko pakadte hain.
- 1 baar aur kai baar ghoome charts `n - k` ko pakadte hain.
- 10 lines ke 10^4 charts aur 10^5 lines ka 1 chart reading loop aur speed check karte hain.

Aam galtiyan:

- `a[0]` se compare karna aur na ghooma chart bhool jaana.
- `<=` ki jagah `<` use karna.
- `n - k` print karna, left-turn ki ginti.
- `k + 1` print karna, jaise jawab line number ho.
- Har chart ke liye naya `n` padhna bhool jaana.

Is chapter ke related problems: `first-and-last-roll-call` (seedhi sorted list par first true aur last true), `rotated-floor-ceil` (turn ek baar dhoondho, phir dono runs me search), aur `rotated-repeats-exist` (repeats wali ghumaayi list, jahan turn dhoondhna mushkil hai).

Interview follow-ups:

- **Agar list left ki taraf `k` baar ghumi ho to?** Tab sabse chhota number index `(n - k) % n` par hai, to `k = (n - index) % n`.
- **Agar numbers dohra sakte hon to?** `a[mid] == a[n - 1]` ab nahi batata ki tum kis taraf ho. Us case me `hi` ko 1 se ghatao; worst case O(n) ban jaata hai.
- **Ghumaayi list me ek value `x` kaise dhoondho?** `k` dhoondho, phir `a[0..k - 1]` me ya `a[k..n - 1]` me binary search karo, is par depend karke ki `x` `a[n - 1]` se kaise compare hota hai.
- **Sabse bada number kaise dhoondho?** Wo sabse chhote ke theek pehle baitha hai, index `(k - 1 + n) % n` par.
- **Agar chart padhne ke liye bahut lamba ho, aur tum sirf line `i` ka number poochh sako to?** Search ko poora chart kabhi nahi chahiye: wo lagbhag 60 lines poochhta hai jab `n` 10^18 ho tab bhi. Tab Java me `lo`, `hi` aur `mid` ke liye `long` use karo, kyunki indexes ab `int` me nahi aate.
- **Kya turns ko in place undo kar sakte ho?** 2 runs ko reverse karo aur phir poori list ko, O(n) me 3 reversals.

**Revision card:** turns = minimum ka index; `a[mid] <= a[n - 1]` ka first true (`ans = mid`, `hi = mid - 1`), default `n - 1`; `k = 0` aur `k = n - 1` ke liye chalta hai.

**Ghumaayi gayi sorted list me bhi saaf boundary hoti hai: wo reference number chuno jo har case me sahi taraf ho, aur first-true template turn dhoondh leta hai.**
