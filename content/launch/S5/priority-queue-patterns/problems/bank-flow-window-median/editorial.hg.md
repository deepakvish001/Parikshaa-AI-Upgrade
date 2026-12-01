## Samasya

**Roz ki values `a[1..n]` aur window ki lambaai `k` di hai; `k` lagataar dinon ki har window ka median print karo: window ki `((k + 1) / 2)`-vi sabse chhoti value, yaani `k` even ho to chhoti beech wali value.**

```text
Input              Output
1                  2 -3 2 1
7 4
6 -3 9 2 -8 5 1
```

Chaar windows hain `6 -3 9 2`, `-3 9 2 -8`, `9 2 -8 5` aur `2 -8 5 1`. Sorted ye hain `-3 2 6 9`, `-8 -3 2 9`, `-8 2 5 9` aur `-8 1 2 5`. `k = 4` ke saath median 2nd sabse chhoti value hai: 2, -3, 2 aur 1.

## Samasya samjho

Turant code par mat koodo. Lesson ka running median sirf values **jodta** hai. Window har kadam par ek value **hatati** bhi hai, aur yahi ek badlaav is samasya ko mushkil banata hai. Agar pehle ek system se samasya samjhoge, to baad me galti kam hogi.

> **Note:** Interview me, jab koi jaana-pehchaana pattern lagbhag fit ho, zor se bolo ki kya alag hai. Yahan: "running median values jodta hai, par meri window sabse purani value hatati bhi hai, aur heap beech se nahi hata sakta." Kami ka naam lena aadha hal hai.

Chalo statement ko uske **key hisson** me todte hain:

- Ek line me `n` values hain aur **`k` lagataar** values ki window jo ek-ek karke sarakti hai.
- **`n − k + 1`** windows hain, din 1 par shuru hone wali se din `n` par khatam hone wali tak.
- Median **`((k + 1) / 2)`-vi sabse chhoti** value hai (integer division), barabar values alag-alag gin kar.
- **Even** `k` ke liye ye do beech ki values me **chhoti** hai; odd `k` ke liye beech ki value.
- Values **negative** ho sakti hain aur size me `2 · 10^9` jitni badi.
- `t` branches, har ek alag.

Koi logic likhne se pehle, chalo function ka dhaancha likh lete hain jise hum bharenge:

```python
def window_medians(a, k):
    # a: the daily values, a[0] is day 1
    # k: the window length, 1 <= k <= len(a)
    # return: the list of n - k + 1 lower medians, one per window, in order
    ...
```

Andar ka hissa abhi nahi pata. Par ye pata hai ki ye ek list aur ek lambaai leta hai aur ek list lautata hai.

### Input ke baare me sawaal

- Window kitni lambi ho sakti hai? **`n` tak**, aur `n` `6 · 10^4` ho sakta hai. To window me hazaaron values ho sakti hain.
- Kya `k` 1 ho sakta hai? **Haan**: har value apna median hai.
- Kya `k` `n` ke barabar ho sakta hai? **Haan**: ek window, ek median.
- Kya values repeat ho sakti hain? **Haan**, aur barabar values alag gini jaati hain: `9 2 7 2 1` ka median 2 hai, `1 2 2 7 9` ki 3rd sabse chhoti.

### Values ke baare me sawaal

- Kya ye negative ho sakti hain? **Haan**, kisi din nuksaan ho sakta hai.
- Kitni badi? **Size me `2 · 10^9` tak.** Ye phir bhi 32-bit `int` me aati hain, jiski seema `2147483647` hai. Par do values ka **fark** `4 · 10^9` ho sakta hai, jo nahi aata. Do values ghatane wala har comparator ek intezaar karti galti hai.

### Tareeke ke baare me sawaal

- Kya har window sort kar sakte hain? **Sahi hai, par** `k` values ke `n − k + 1` sorts: `n = 6 · 10^4` aur `k = 3 · 10^4` ke liye lagbhag `3 · 10^4 · 3 · 10^4 · 15 ≈ 10^10` kadam.
- Kya pichhli window dobara use kar sakte hain? **Haan**: agli window usse `k − 1` values share karti hai. Sirf ek value aati hai aur ek jaati hai.
- Kaunsa structure median jaldi deta hai aur nayi value jaldi leta hai? **Do heaps**, lesson ke running median se.
- Naya kya hai? **Jaane wali** value hatana. Heap sirf apna top hata sakta hai.

### Aadhon ke baare me sawaal

- Neeche wala aadha kitni values rakhta hai? **`(k + 1) / 2`**, neeche round: `k = 4` ke liye 2, `k = 3` ke liye 2, `k = 1` aur `k = 2` ke liye 1.
- Tab median neeche wale aadhe ki **sabse badi** value hai. Isiliye neeche wala aadha **max-heap** me rehta hai: uska top hi jawab hai.
- Aur upar wala aadha, `k / 2` values, **min-heap** me rehta hai, taaki jab koi value neeche wale aadhe me utarni ho to uski sabse chhoti value haath me ho.

### Kaam ke kram ke baare me sawaal

- Kya windows ko kram me sambhaalna zaroori hai? **Haan**, aur ye tohfa hai: window `s + 1` window `s` hai jisme daayein ek value judi aur baayein ek hati. Baayein se daayein ek pass, ek-ek din, kaafi hai.
- Jab koi din jaata hai, kya wo hamesha window ka **sabse purana** din hai? **Haan.** To "mara hua" din ko window start se compare karke tay ho sakta hai, bina kisi aur hisaab ke.
- Kya branches kuch share karti hain? **Nahi.** Har branch khaali heaps, zero counts aur `start = 0` se shuru hoti hai.

### Output ke baare me sawaal

- Har branch ki ek line, `n − k + 1` numbers ke saath. Har median window ki hi ek value hai, to wo input wale type me aata hai.
- Output me 11 characters tak ke `6 · 10^4` numbers ho sakte hain, to line ek string me banao aur ek baar print karo.

> **Note:** Sawaal chhote hain par zaroori; ek jawab badla to hal badal jaata hai. Agar even `k` ka median do beech ki values ka average hota, to hume dono chahiye hoti aur aadha aa sakta tha; lower median sab kuch integers me rakhta hai.

Ab input aur output samajh aa gaye. Chalo hal ki taraf chalte hain.

## Hal tak pahuncho

Pehle kuch chhote examples dekhte hain.

```text
k = 1, values 3 -1 3 0             ->  3 -1 3 0
```

**Kyun ye example?** Ye sabse aasan case hai. Har window ek din hai, to har median khud value hai. Hamara tareeka ek value wali window par tootna nahi chahiye.

```text
k = 5, values 9 2 7 2 1            ->  2
```

**Kyun ye example?** Ek window, `k = n`. Sorted ye `1 2 2 7 9` hai, aur 3rd sabse chhoti 2 hai. Do 2 do values gine jaate hain. Duplicates hatane wala tareeka 7 kehta.

```text
k = 2, values 5 5 1 5 5 1          ->  5 1 1 5 1
```

**Kyun ye example?** Barabar values jaati hain jabki barabar values rukti hain. Window `5 5` ka median 5 hai; jab pehla 5 jaata hai aur 1 aata hai, median 1 hai. Agar hamara "jaane wali value hatao" kadam **galat** 5 hatata, jo ruka hai, to agli windows galat ho jaati. Isiliye hum har value ko uska **din** pehchaan ki tarah denge.

```text
k = 2, values 2000000000 -2000000000  ->  -2000000000
```

**Kyun ye example?** Values jitni door ho sakti hain utni hain. Java me `(a, b) -> (int) (a - b)` jaisa comparator `4 · 10^9` nikaalta hai, jo ghoom kar negative `int` ban jaata hai, aur heap values ko galat kram me rakhta hai.

Haath se chalane ke liye hum pehla sample lenge: usme even `k`, negative values, aur upar-neeche hilta median hai.

Kuch observations:

- Median window ko **neeche wale aadhe** aur **upar wale aadhe** me baant-ta hai: median neeche wale aadhe ki sabse badi value hai, agar neeche wale aadhe me `(k + 1) / 2` values hon.
- Window sarakne par **ek value aati** hai aur **ek value jaati** hai. Aadhe sirf un do values aur median ke paas badalte hain.
- Lesson ka running median neeche wala aadha **max-heap** me aur upar wala **min-heap** me rakhta hai, sizes barabar ya neeche wala 1 bada. Uska top median hai.
- Sirf ek kaam missing hai: **di hui value hatao**. Heaps ye seedhe nahi kar sakte.

### Brute force

Chalo index 0 se shuru karte hain, jaise koi dhyaan se kaagaz par karega: har window ke liye use copy karo, sort karo, aur position `(k + 1) / 2 − 1` ki value lo.

```python
for s in range(n - k + 1):
    w = sorted(a[s:s + k])
    out.append(w[(k + 1) // 2 - 1])
```

Pehle sample par:

```text
window  days    values          sorted          median (2nd)
1       1..4    6 -3 9 2        -3 2 6 9         2
2       2..5    -3 9 2 -8       -8 -3 2 9       -3
3       3..6    9 2 -8 5        -8 2 5 9         2
4       4..7    2 -8 5 1        -8 1 2 5         1
```

Output `2 -3 2 1` milta hai. Ye hamara `solutions/brute.py` hai. Iski cost `O(n · k log k)` hai. `n = 6 · 10^4` aur `k = 3 · 10^4` wale hamare anti test par ye lagbhag `10^10` kadam hai, aur C++ version time se bahar ho jaata hai.

Thoda behtar idea window ko **sorted list** ki tarah rakhta hai aur binary search se nayi value daalta aur purani hatata hai. Isse har kadam shifting ki wajah se `O(k)` hai: kul `O(n · k)`, hamare anti tests par lagbhag `10^9` moves. Behtar, par abhi bhi surakshit nahi. Aur ye wo heap pattern nahi sikhata jiske baare me ye chapter hai.

Chalo sorted-list idea ko usi sample par ek kadam ke liye dekhte hain. Pehli window sorted list ki tarah `-3 2 6 9` hai. Din 1 (6) jaata hai: binary search se 6 dhoondho aur hatao, `-3 2 9`; din 5 (-8) aata hai: uski jagah dhoondho aur daalo, `-8 -3 2 9`. Median 2nd entry hai, -3. Har kadam sahi hai, par har daalna ya hatana list ki `k` tak entries khiskaata hai, aur list 30000 entries lambi ho sakti hai.

Chalo **complexity ke dabbe** dekhte hain:

- `O(n log n)`: har din kuch heap kaam.
- `O(n log k)`: wahi, agar heaps kabhi window se bade na hon.
- `O(n · k)`: shifting wali sorted list.
- `O(n · k log k)`: jo hamare paas hai.

> **Note:** Abhi mat socho kaunsa observation kaam aayega; sab dekho. Yahan kaam ka wo ajeeb sa lagne wala hai, "sirf hatane ka kaam missing hai", kyunki uska ilaaj apne aap me ek pattern hai.

### Optimal

Chalo lesson ke running median se shuru karte hain aur theek dekhte hain ki wo kahan toot-ta hai.

Do heaps: `lo`, neeche wale aadhe ka max-heap, aur `hi`, upar wale aadhe ka min-heap. `lo` ki har value `hi` ki har value se zyada nahi. Sizes: `|lo| = |hi|` ya `|lo| = |hi| + 1`. Tab `lo` ka top lower median hai. Value jodna: agar wo `lo` ke top se chhoti hai to `lo` me daalo, warna `hi` me; phir agar sizes allowed se zyada hile hon to ek top doosri taraf le jao.

Ab window sarakti hai. Din `j` ki value ko **jaana** hai. Wo `lo` ya `hi` ke andar kahin baithi hai, aam taur par top par nahi.

**Galat raasta #1: heap me khojo aur hatao.** Hum heap array me value khoj kar hata sakte hain, phir heap theek kar sakte hain. Khojna har kadam `O(k)` hai, sorted list jaisa. Kuch languages heap par `remove(x)` deti hain; Java ka `PriorityQueue.remove(Object)` hai, par andar wo bhi `O(k)` hai. **Lekin ye bahut dheema hai!** `k = 3 · 10^4` ke liye ye hume wapas `10^9` kadam par le aata hai. Seekh: **heap sirf apne top par tez hai; beech ka koi bhi kaam ek scan ki keemat leta hai.**

To hum lesson ka **lazy deletion** use karte hain: jaane wali value **mat** hatao. Use wahin rehne do, aur yaad rakho ki wo **mari hui** hai. Jab mari value apne heap ke top par aaye, use pop karke phenk do. Tab tak wo koi nuksaan nahi karti, jab tak hum kabhi mara top **padhein** nahi.

Teen baatein yahan lazy deletion ko kaam karwati hain.

**Baat 1: kaise pata ki value mari hui hai?** Akeli values ki jagah pairs `(value, day)` rakho. Window hamesha din `start..i` rakhti hai, jahan `start` andar ka pehla din hai. Pair theek tab mara hai jab uska `day < start`. Koi hash map nahi chahiye: ek comparison batata hai. Aur kyunki do pairs ka din kabhi ek nahi, saare pairs **alag** hain, to pair order `(value, then day)` ek total order hai, aur "jaane wali value" ek khaas pair hai, "koi 5" nahi. Isse `5 5 1 5 5 1` wali samasya hal hoti hai.

**Baat 2: sizes.** Balance ka niyam **live** values gine, heap sizes nahi. Heap me kai mare pairs ho sakte hain. To hum do counters rakhte hain, `lo_size` aur `hi_size`, har heap ke live pairs ki ginti, aur unhi se balance karte hain. Jab din `j` ka pair jaata hai, hum **uski** taraf ka counter ek kam karte hain.

**Baat 3: jaane wala pair kis taraf hai?** Humne kabhi dekha nahi. Par kram pata hai: `lo` ka har live pair `hi` ke har live pair se chhota hai. To jaane wala pair `lo` me hai **tabhi aur sirf tabhi** jab wo `lo` ke top se `≤` ho (us top se mare pairs pop karne ke baad). Ek comparison uski taraf batata hai.

**Galat raasta #2: heap sizes se balance.** Jaana-pehchaana `len(lo) > len(hi) + 1` test rakhna lubhaata hai. Ise pehle sample par chalao: din 5 par, din 1 ka pair jaane ke baad, `hi` me abhi bhi mara pair `(6, day 1)` hai. Uska size 2 kehta hai, par usme sirf 1 live value hai. Size test ko kuch theek karne ko nahi dikhta, koi value nahi hilti, aur `lo` ka top ab median nahi. **Lekin ye galat jawab hai!** Mare pairs jagah lete hain par kram me jagah nahi. Seekh: **lazy deletion ke saath, faisle ke liye use hone wali har ginti sirf live items gine.**

Wahi galat raasta kuch lines me, pehle sample ke din 5 se, live values ki jagah heap sizes gin kar:

```text
after day 5 step 2:  lo [2, -3, -8]  (size 3)   hi [6†, 9]  (size 2)
by sizes: 3 > 2 + 1 is false, and 3 < 2 is false: no move
read top(lo) = 2                       but the true median is -3
```

Mare `6†` ne `hi` ko asal se bada dikhaya, to balance kadam ne kuch nahi kiya, aur median 2 nikla. Live counts kehte hain `lo` me 3 live values hain aur `hi` me 1, to ek value hilni chahiye: `2`, jo sahi median -3 deti hai.

**Galat raasta #3: bina saaf kiye top padhna.** Top ke saath har comparison se pehle, top ko doosre heap me le jaane se pehle, aur median padhne se pehle, us top se mare pairs pop karo. Agar inme se ek jagah bhi chhoot gayi, to mari value median ki tarah print ho sakti hai ya zinda ki tarah doosri taraf ja sakti hai. Niyam simple hai: **jo top saaf nahi kiya, use kabhi mat dekho.**

Din `i`, value `x` ka poora kadam ye hai:

1. `lo` ka top saaf karo. Agar `lo` me live values hain aur `(x, i)` uske top se chhota hai, to `lo` me push karo aur `lo_size` me 1 jodo; warna `hi` me push karo aur `hi_size` me 1 jodo.
2. Agar koi din jaata hai (`i ≥ k`): `j = i − k` lo. `lo` ka top saaf karo. Agar `lo_size > 0` aur `(a[j], j) ≤ top of lo`, to `lo_size` se 1 ghatao; warna `hi_size` se. `start = j + 1` set karo.
3. Counters se balance karo: jab tak `lo_size > hi_size + 1`, `lo` saaf karo, uska top `hi` me le jao; jab tak `lo_size < hi_size`, `hi` saaf karo, uska top `lo` me le jao.
4. Agar poori window taiyaar hai (`i ≥ k − 1`): `lo` saaf karo, aur uska top median hai.

### Taraf ka test exact kyun hai

Chalo test "jaane wala pair `lo` me hai iff wo `lo` ke top se `≤` hai" ko poori tarah dhyaan se dekhte hain. Test se pehle do baatein sach hain: `lo` ka har **live** pair `hi` ke har **live** pair se chhota hai (kram ka invariant), aur `lo` ka top live hai (abhi saaf kiya). Jaane wala pair `(a[j], j)` bhi live hai: uska din `j = start` hai, abhi start se pehle nahi.

- Agar wo `lo` me hai, to wo `lo` ke sabse bade live pair, yaani top, se zyada nahi: to wo top se `≤` hai.
- Agar wo `hi` me hai, to wo `lo` ke har live pair se bada hai, top samet: to wo top se `>` hai.

Dono case alag jawab dete hain, to test hamesha unhe alag kar deta hai. Aur agar `lo` me koi live pair hi nahi, to jaane wala pair `hi` me hi hoga, isiliye test `lo_size > 0` se shuru hota hai.

Har kadam ke baad kram ka invariant kyun bacha rehta hai? Naya pair `lo` me tabhi jaata hai jab wo `lo` ke top se chhota ho, to wo saare `hi` se bhi chhota hai; warna `hi` me jaata hai aur saare `lo` se bada hai. Top ko doosri taraf le jaana bhi kram bachata hai: `lo` ka sabse bada `hi` ka sabse chhota ban jaata hai, ya ulta. Mare pairs kabhi maayne nahi rakhte, kyunki marne ke baad unse kabhi compare nahi hota.

Median sahi kyun hai? Kadam 3 ke baad live pairs bante hain: `lo` me unme se `⌈k/2⌉`, `hi` me `⌊k/2⌋`, aur `lo` ka har live pair `hi` ke har live pair se neeche. To `lo` ka sabse bada live pair window ki `⌈k/2⌉`-vi sabse chhoti value hai, jo theek `((k + 1) / 2)`-vi sabse chhoti hai. Mare pairs isse nahi badalte: counts unhe andekha karte hain, aur koi bhi top padhne se pehle wo pop ho jaate hain.

Ek **recap**:

1. Pairs `(value, day)`, taaki har item unique ho aur uski umar ho.
2. Ek max-heap `lo` aur ek min-heap `hi`, **live** counters ke saath.
3. Jaane wala pair: ek comparison se uski taraf tay karo, wo counter ghatao, `start` aage karo.
4. Har use se pehle top saaf karo.

Ye raha pseudocode:

```text
lo = empty max-heap of (value, day), hi = empty min-heap
lo_size = hi_size = 0, start = 0
for i = 0 .. n - 1, x = a[i]:
    clean(lo)
    if lo_size > 0 and (x, i) < top(lo): push (x, i) into lo; lo_size += 1
    else:                                 push (x, i) into hi; hi_size += 1
    if i >= k:
        j = i - k; clean(lo)
        if lo_size > 0 and (a[j], j) <= top(lo): lo_size -= 1
        else:                                     hi_size -= 1
        start = j + 1
    while lo_size > hi_size + 1: clean(lo); move top(lo) to hi; lo_size -= 1; hi_size += 1
    while lo_size < hi_size:     clean(hi); move top(hi) to lo; hi_size -= 1; lo_size += 1
    if i >= k - 1: clean(lo); output top(lo).value
clean(h): while h is not empty and top(h).day < start: pop h
```

Chalo ise pehle sample, `6 -3 9 2 -8 5 1`, `k = 4`, par haath se chalate hain. Yahan din 1 se gine hain; mara pair `†` se dikhaya hai. Heaps top se likhe hain: `lo` sabse bade se, `hi` sabse chhote se.

```text
day 1  x 6:  lo empty -> hi; balance: move 6 to lo
             lo [6]              hi []                 live 1, 0
day 2  x -3: -3 < 6 -> lo; balance: move 6 to hi
             lo [-3]             hi [6]                live 1, 1
day 3  x 9:  9 > -3 -> hi; balance: move 6 to lo
             lo [6, -3]          hi [9]                live 2, 1
day 4  x 2:  2 < 6 -> lo; balance: move 6 to hi
             lo [2, -3]          hi [6, 9]             live 2, 2   median 2
day 5  x -8: -8 < 2 -> lo (live 3, 2)
             day 1 (6) leaves: 6 > top 2, so it was in hi: live 3, 1
             balance: move 2 to hi
             lo [-3, -8]         hi [2, 6†, 9]         live 2, 2   median -3
day 6  x 5:  5 > -3 -> hi (live 2, 3)
             day 2 (-3) leaves: -3 <= top -3, so it was in lo: live 1, 3
             balance: move 2 to lo
             lo [2, -3†, -8]     hi [5, 6†, 9]         live 2, 2   median 2
day 7  x 1:  1 < 2 -> lo (live 3, 2)
             day 3 (9) leaves: 9 > top 2, so it was in hi: live 3, 1
             balance: move 2 to hi
             lo [1, -3†, -8]     hi [2, 5, 6†, 9†]     live 2, 2   median 1
```

Medians `2 -3 2 1` hain, jaisa expected tha. Aakhri column ke live counts dekho: har poori window ke baad wo `2, 2` hain, kyunki `k = 4` even hai aur neeche wala aadha theek `(4 + 1) / 2 = 2` values rakhta hai. Har din balance kadam ne ek value hilaayi, ya to `6` ya `2`: beech ke paas ki values aadhon ke beech safar karti hain, jabki door wali, jaise `-8` aur `9`, apni jagah rehti hain. Mare pairs dekho: `6†` din 5 se `hi` me baitha tha, aur `9†` din 7 se, par koi bhi kabhi top par nahi tha jab humne top padha, to unhone koi nuksaan nahi kiya. Din 6 par `-3†` `lo` ke top `2` ke neeche tha, wo bhi bekhatar. Agar run aage chalta, to wo pehli baar top par aate hi pop ho jaate.

Din 6 ka kadam dekho: jaane wala pair `(-3, day 2)` us pal khud `lo` ka top tha, to comparison `(-3, 2) ≤ (-3, 2)` barabari tha. Isiliye test `≤` hai, `<` nahi.

Chalo duplicates wala example bhi jaanchte hain, `5 5 1 5 5 1` `k = 2` ke saath, sirf mushkil kadam par. Din 2 ke baad `lo = [(5, 1)]`, `hi = [(5, 2)]`: do 5 alag pairs hain. Din 3 par `x = 1` `lo` me jaata hai; phir din 1 jaata hai. Uska pair `(5, 1)` `lo` ke top se compare hota hai, jo khud `(5, 1)` hai, to wo `lo` se gin kar nikaala jaata hai, `hi` se nahi. Din 2 ka live `5` `hi` me rehta hai, jaisa hona chahiye. Phir `5 1` ka median balance ke baad `lo` se padha jaata hai: 1. Pair me din ke bina "ek 5 jaata hai" dono ko alag nahi kar pata.

**Bacha masla #1: comparator.** Java me comparators `Long.compare` (ya `Integer.compare`) se likho, pehle value par aur phir din par. `(p, q) -> (int) (p[0] - q[0])` `2 · 10^9` door ki values ke liye overflow hota hai. C++ me `pair<long long, int>` khud sahi compare karta hai.

Chalo comparator ka jaal asli numbers ke saath dekhte hain. Values `2000000000` aur `-2000000000` wale pairs lo. Unka fark `4000000000` hai. 32-bit `int` me cast karne par ye `-294967296` ban jaata hai, ek **negative** number. To comparator kehta hai ki badi value chhoti hai. Min-heap `hi` me `2000000000` tab `-2000000000` ke upar baith sakta hai, aur `lo` me ulta; aadhe ab kram me nahi, aur medians galat aate hain. Hamare doosre sample ki teesri branch theek isi ke liye bani hai, aur ghatane wale comparator wala Java solution us par fail hota hai.

**Bacha masla #2: window start.** `start` jaane wale pair ki taraf tay karne ke **baad** aage badhna chahiye, kyunki wo faisla `lo` ka top purane `start` se saaf karta hai, jab jaane wala pair abhi zinda hai.

## Code likho

Agar examples aur pseudocode ho gaye, to ye hissa aasan hai. Likhne se pehle kuch sanity checks:

- Kya hum **`(value, day)`** pairs rakhte hain, akeli values nahi? Haan.
- Kya `lo_size` aur `hi_size` **live** values ki ginti hain, har balance faisle me use? Haan.
- Kya jaane wale pair ki taraf `lo` saaf karne ke baad **`≤ top of lo`** se tay hoti hai? Haan.
- Kya har comparison, har move aur har padhne se pehle **top saaf** karte hain? Haan.
- Kya balance `lo_size` ko `hi_size` ke barabar ya ek zyada rakhta hai, taaki median `lo` ka top ho? Haan.
- Kya comparators **bina ghatane** ke likhe hain? Haan.
- Python me `lo` `(-value, -day)` rakhta hai taaki `heapq`, ek min-heap, `(value, day)` ke max-heap ki tarah chale. Dono fields ulatne se pair ka kram theek rehta hai.
- Java me `lo` aur `hi` ke comparators `Long.compare` wale ek hi `cmp` function se bane hain, aur `lo` bas arguments ulat deta hai. Kram ek baar likh kar dono heaps me use karna copy-paste galtiyon ki poori kism hata deta hai.
- C aur JavaScript me `(value, day)` pairs ke liye "before" function wala ek chhota haath se likha heap hai.

[[code-tabs]]

> **Note:** Ye pattern seekhne ka achha tareeka hai ise ek baar haath se mare pairs mark karke trace karna, jaise hamari table me, aur kuch din baad bina dekhe ek baar aur. Agar har kadam par bata sako ki kaunse pairs mare hain aur koi mara pair kabhi kyun nahi padha jaata, to pattern tumhara hai.

> **Note:** Dekho code ka kitna hissa safai hai. Idea chhota hai, "chhod do aur bhool jao", par uski suraksha ek niyam par tiki hai: jo top saaf nahi kiya, use kabhi mat dekho. Code likhne se pehle wo niyam likh lo.

## Jaancho aur seekho

Chalo code ko pehle sample par dekhte hain. Har jaane wala din sirf ek counter badalta hai; har median `lo` ke saaf top se padha jaata hai.

[[visual:window-median-dry-run]]

### Time complexity kya hai?

Har din ek pair push karta hai. Har pair mare ki tarah zyada se zyada ek baar pop hota hai aur zyada se zyada kuch baar doosri taraf jaata hai; balance kadam har din har disha me ausatan zyada se zyada ek pair hilata hai. Heap ka har kaam `O(log n)` hai, kyunki heap me `n` tak pairs ho sakte hain, mare samet. Time complexity har branch `O(n log n)` hai. `n = 6 · 10^4` ke liye ye lagbhag ek million heap kadam hain, har window sort karne ke lagbhag `10^10` ke saamne. Har din ke hisaab se: ek push, zyada se zyada do moves, kuch safai wale pops jinki keemat har pair par ek baar chukti hai, aur ek padhna. Inme har ek `6 · 10^4` entries wale heap ke lagbhag 16 levels tak hai.

### Kitne mare pairs ho sakte hain?

Har din theek ek pair banata hai, aur har pair theek ek baar marta hai. Mara pair zyada se zyada ek baar pop hota hai. To poore run me mare pairs ke zyada se zyada `n` pops hain, chahe wo kaise bhi bikhre hon: kuch kadam kai pop karte hain, zyadatar koi nahi. Ye **amortised** cost hai: kul maayne rakhta hai, ek kadam nahi. Balance moves bhi seemit hain: har din live counts ko zyada se zyada 2 se badalta hai (ek andar, ek bahar), to har din balance wapas laane ko zyada se zyada 2 moves chahiye.

### Space complexity kya hai?

Agar mare pairs kabhi top par na aayein, to heaps saare pairs ek saath rakh sakte hain: `O(n)`. Input aur output ke saath kul `O(n)`. Agar memory kam hoti, to jab bhi kisi heap ke mare pairs live se zyada hon, use live pairs se dobara bana sakte ho; isse size `O(k)` aur time `O(n log k)` rehta hai.

### Doosra raasta: ek sorted structure

C++ me `multiset<pair<long long, int>>` window ko sorted rakhta hai, kisi bhi pair ka asli delete `O(log k)` me karta hai, aur ek iterator median par khada reh sakta hai. Jab koi pair aata ya jaata hai, iterator badlaav ki taraf ke hisaab se zyada se zyada ek kadam baayein ya daayein hilta hai. Ye sahi hai aur ye bhi `O(n log k)` hai. Jab language me ho to ye achha auzaar hai. Java ka `TreeMap` counts ke saath yahi kar sakta hai, aur Python me koi built-in sorted structure nahi, jo ek kaaran hai ki do-heap tareeka seekhne layak hai: use heap ke alawa kuch nahi chahiye.

### Dilchasp observations

- **Lazy deletion "kuch bhi hatao" ko "top hatao" me badal deta hai.** Hum iski keemat memory aur safai ke niyam me dete hain, aur heap ki speed wapas paate hain.
- **Do heaps koi bhi tay rank dhoondhte hain, sirf median nahi.** Agar `lo` ko theek `r` live values par rakha jaaye, to uska top window ki `r`-vi sabse chhoti value hai. Median bas rank `(k + 1) / 2` hai. Wahi code "har 30 din ki window ka 10th sabse chhota flow" ek number badal kar deta hai.
- **Din hi pehchaan hai.** Value ke saath index jodne se har item unique bana, "kya ye mara hai?" ek comparison bana, aur jaane wale item ki taraf bhi ek comparison bani. Is samasya me koi hash map bilkul nahi chahiye.
- **Counts sach hain; heap sizes nahi.** Lazy deletion ke saath heap ka size maron ko bhi ginta hai. Faisle live counts se hone chahiye.
- **Mari values aadhon ka kram kabhi nahi todti**, kyunki marne ke baad unse kabhi kuch compare nahi hota: wo sirf pop hoti hain.
- S3 ki trades ki kitaab wali samasya ne ordered sets se removals ke saath median dhoondha tha. Yahan removals ek tay kram me aate hain, sabse purane pehle, aur yahi saade heaps ko lazy deletion ke saath wahi kaam karne deta hai. Sasta auzaar **kyun** chalta hai ye jaanna utna hi kaam ka hai jitna auzaar jaanna.
- **Total order se barabari gayab ho jaati hai.** Pairs `(value, day)` sab alag hain, to `≤` aur `<` theek wahi matlab rakhte hain jo hume chahiye, chahe kai values barabar hon.

Chalo doosri tarah ka balance dekhne ke liye ek odd window bhi dekhte hain. Unhi values, `6 -3 9 2 -8 5 1`, par `k = 3` ke saath windows hain `6 -3 9`, `-3 9 2`, `9 2 -8`, `2 -8 5` aur `-8 5 1`, aur unke medians `6 2 2 2 1` hain. Ab har poori window ke baad `lo` me 2 live values hain aur `hi` me 1, aur `lo` ka top asli beech ki value hai. Wahi code dono case sambhaalta hai, kyunki balance niyam `lo_size = hi_size` ya `hi_size + 1` extra value ko theek tab `lo` me rakhta hai jab `k` odd ho.

### Aam galtiyan

- **Heap sizes se balance.** Mare pairs aadhon ko bhatka dete hain. Hamara `wrong-raw-sizes` solution lagbhag har test par fail hota hai.
- **Even `k` par upper median.** Statement lower maangta hai; `lo` bada aadha ho to `lo` ka top wahi deta hai.
- **Ghatane wale comparators.** Size me `2 · 10^9` tak ki values `4 · 10^9` ke fark banati hain. Hamare `wide` tests ise pakadte hain.
- **Bina din ki akeli values.** "Ek 5" hatana nahi bata sakta ki kaunsa 5; values repeat hone par jaane wale pair ki taraf ya pehchaan galat ho sakti hai. Hamare `dup` tests sirf teen alag values use karte hain. Har value ki hash map me ginti bhi ek ilaaj hai, par din ka number aasan hai.
- **Ganda top padhna.** Mari value median ki tarah print ho sakti hai ya doosri taraf ja sakti hai.
- **`start` bahut jaldi badhana.** Taraf tay karte waqt jaane wala pair abhi zinda hona chahiye. Agar `start` pehle badhe, to safai ka kadam jaane wale pair ko hi `lo` ke top se pop kar sakta hai, aur tab taraf ka test use galat top se compare karta hai.
- **Har window sort karna.** Sahi hai, par hamare anti tests ise bahut dheema bana dete hain.
- **Branches ke beech reset na karna.** Heaps, counters aur `start` sab ek branch ke hain; pichhli branch ka bacha mara pair aisa din number rakh sakta hai jo zinda lage.
- **`lo_size > 0` guard bhoolna.** Pehle din, ya jab `lo` ke saare pairs mare hon, compare karne ko koi live top nahi; tab `lo` ka top padhna mari value se ya kisi se bhi nahi compare karta.

### Tests kaise bane

Chhoti random branches sort wale brute force se jaanchi gayi. Khaas shakalein har galti ko nishana banati hain: `wide` (`±2 · 10^9` ke paas ki values, ghatane wale comparators ke liye), `dup` (teen alag values, pehchaan ki galtiyon ke liye), `up` aur `down` (har nayi value ek hi taraf girti hai, to balance kadam roz kaam karta hai), aur `zigzag` (badi aur chhoti values baari-baari, to aadhe aksar badalte hain). Anti tests me `10^4` se `3 · 10^4` din ki windows hain.

Har anti test galat solutions par bhi chalaya gaya: size se balance wala lagbhag turant fail hota hai, upper-median wala har even `k` par fail hota hai, ghatane wala comparator `wide` files par fail hota hai, aur har window sort karna lambi windows par time se bahar ho jaata hai.

### Edge cases jo hamare tests jaanchte hain

Ek din, `k = 1`, `k = n`, do din ki window, saari values barabar, badhti aur ghatti values, barabar values jaati hui jabki barabar values rukti hain, baari-baari ke chinh, median ke barabar jaane wali value, zeros ke saath ek akela negative, charam values `±2 · 10^9`, aur ek file me `3000` tak branches.

### Interview follow-ups

- "Even `k` ke liye do beech ki values ka average print karo." `hi` ka top bhi padho (saaf karke) aur `(top(lo) + top(hi)) / 2` print karo, aadhe aur jod ka dhyaan rakhte hue, jo `4 · 10^9` tak ja sakta hai.
- "Median ki jagah, window ki har value ko barabar karne ki cost print karo, har kadam ek unit." Sabse achha target median hai, aur cost `med · |lo| − sum(lo) + sum(hi) − med · |hi|` hai; har heap ki **live** values ke jod counts ke saath rakho.
- "Alag lambaai ki kai windows ek saath." Har window lambaai ke liye heaps ki ek jodi chalao; har pass alag hai.
- "Agar `k` har query me badle to?" Tab har query ek naya pass hai, har ek `O(n log n)`; offline tricks hain, par pehle kaho ki simple pass ek `k` ka jawab pehle hi jaldi deta hai.
- "Values stream me aati hain aur tumhe `n` nahi pata." Kuch nahi badalta: tareeka kabhi aage nahi dekhta, use sirf aane wali value aur jaane wali value chahiye, jo `k` din purani hai. Kaunsi jaati hai ye jaanne ke liye aakhri `k` values ek queue me rakho.
- "Iski jagah balanced tree use karo." C++ me median par iterator wala `multiset` asli deletions ke saath yahi kar sakta hai; ye achha jawab hai, aur use lazy heaps se compare karna dikhata hai ki tum dono samajhte ho.
- "Window ginti se nahi, time se tay hai: aakhri `w` minute ki saari readings." Tab ek saath kai values ja sakti hain; wahi live counters aur safai ka niyam chalte hain, jahan "mara" matlab "window start se purana".

**Reflection se seekh purane idea se judti hai: lesson ka do-heap median aane wali values sambhaalta hai; `(value, day)` pairs aur live counters ke saath lazy deletion wahi do heaps ko jaane wali values bhi sambhaalne deta hai, to median window ke saath sarakta hai.**
