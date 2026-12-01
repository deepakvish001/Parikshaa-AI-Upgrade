## Samasya

**`n` stalls hain; stall `i` `[l, r)` ke dauraan khula hai, to wo pal `p` par theek tab khula hai jab `l ≤ p < r`. `q` palon me se har ek ke liye print karo ki us pal kitne stalls khule hain. `2 · 10^4` tak stalls aur `3 · 10^4` tak pal, times `10^9` tak.**

```text
Input              Output
4 6                0
10 40              1
20 30              2
30 60              2
40 50              2
5 10 25 30 40 59   1
```

Pal 5 par abhi kuch nahi khula. 10 par pehla stall khulta hai. 25 par do stalls khule hain. 30 par stall `[20, 30)` band hota hai theek jab `[30, 60)` khulta hai, to ginti 2 hi rehti hai. 40 par phir wahi hota hai: `[10, 40)` band hota hai aur `[40, 50)` khulta hai. 59 par sirf `[30, 60)` bacha hai.

## Samasya samjho

Seedhe code par mat koodo. Ek pal ka sawaal aasaan hai; kaam ye hai ki har baar har stall dekhe bina kai palon ka jawab diya jaaye, aur stall ke dono kinaare bilkul sahi pakde jaayein.

> **Note:** Interview me "is point ko kitne intervals cover karte hain" wale kisi bhi sawaal me pehle teen cheezen poochho: "kya start shaamil hai?", "kya end shaamil hai?" aur "kitne queries hain?". Yahan: haan, nahi, aur `3 · 10^4` tak. Pehle do jawab code ka har `<` aur `≤` tay karte hain.

Statement ko uske **key parts** me todte hain:

- Stall **half-open** hai, `[l, r)`: pal `l` par khula, pal `r` par band ho chuka.
- To stall `i` pal `p` ke liye theek tab ginta hai jab **`l ≤ p < r`**.
- Jo stall `p` par **band** hota hai wo `p` par nahi ginta; jo `p` par **khulta** hai wo ginta hai.
- Stalls **dohra** sakte hain aur ek doosre ke **andar** baith sakte hain.
- Hum **kai palon** ka jawab dete hain, jis order me wo diye gaye.
- Agar koi stall khula nahi, to jawab **`0`** hai.

Koi bhi logic likhne se pehle, us function ka shape likhte hain jise hum bharenge:

```python
def stalls_open(stalls, moments):
    # stalls: list of (l, r); a stall is open at p exactly when l <= p < r
    # moments: list of moments p, in the order of the questions
    # return: a list with the number of open stalls for each moment, same order
    ...
```

Andar kya hoga ye abhi nahi pata. Par input, output aur size pata hai.

### Input ke baare me sawaal

- Kitne stalls? **1 se `2 · 10^4` tak.**
- Kitne pal? **1 se `3 · 10^4` tak.**
- Times ki range kya hai? **0 se `10^9` tak.** Har second ke liye ek cell wala array rakhne ke liye bahut chaudi.
- Kya stalls sorted hain? **Nahi.** Aur pal bhi sorted nahi hain.
- Kya koi pal har stall se pehle ya har stall ke baad ho sakta hai? **Haan.** Tab jawab 0 hai.

### Tareeke ke baare me sawaal

- Kya har pal ke liye har stall check kar sakte hain? **Sahi hai, par dheema.** Ye `2 · 10^4 · 3 · 10^4 = 6 · 10^8` tests hain.
- Kya stalls sort kar sakte hain? **Haan.** Kisi pal ka jawab stalls ke order par nahi tika.
- Kya pal sort kar sakte hain? **Kar sakte hain, par jawab asli order me print karne honge.** Neeche wale tareeke ko iski zaroorat bhi nahi.
- Kya stall ke start ko uske apne end se juda rehna zaroori hai? **Nahi**, aur yahi is samasya ka surprise hai. Dekhenge kyun.

### Output ke baare me sawaal

- Ek jawab kitna bada ho sakta hai? **Zyada se zyada `n`.** Ye `int` me aa jaata hai.
- Kya ye 0 ho sakta hai? **Haan**, pehle khulne se pehle, aakhri band hone ke baad, ya kisi shaant gap me.
- Kitni lines? **Theek `q`**, har pal ki ek, input ke order me.

### Kaam ke order ke baare me sawaal

- Kya ek pal ka jawab dene se agle ke liye kuch badalta hai? **Nahi.** Stalls kabhi nahi badalte; har sawaal usi shaam ke baare me hai.
- To kya kuch kaam sawaalon se pehle **ek baar** karke har sawaal sasta bana sakte hain? **Haan.** Lagbhag har "kai queries" wali samasya ka yahi shape hai: taiyaari ki keemat ek baar do, phir har query par thoda.
- Kitni taiyaari theek hai? Lagbhag `O(n log n)` tak, ek sort ki keemat, `6 · 10^8` ke saamne kuch nahi.

### Kahani ko numbers me badlo

Pehle sample ko time line par banate hain aur chhe pal mark karte hain:

```text
time        0    10   20   30   40   50   60
[10, 40)         [--------------)
[20, 30)              [----)
[30, 60)                   [--------------)
[40, 50)                        [----)
moments   5      10      25  30      40        59
```

Har pal par khade hokar use cover karne wali bars gino. Bar apna baayaan kinaara cover karti hai par daayaan nahi. Pal 30 par bar `[20, 30)` abhi khatam hui hai aur 30 cover nahi karti, jabki `[30, 60)` abhi shuru hui hai aur karti hai. 40 par bhi yahi hota hai. Aankh se bars ginna theek brute force hai; sawaal ye hai ki har bar par chale bina unhe kaise ginein.

## Hal tak pahuncho

Pehle kuch chhote examples dekhte hain. Har ek kisi galat idea ko todne ke liye chuna gaya hai.

```text
stalls [0, 100) [0, 100) [100, 200), moments 99 100 200   ->  2 1 0
```

**Kyun ye example?** Ye doosra sample hai. 99 par `[0, 100)` ki dono copies khuli hain. 100 par wo band ho chuki hain aur `[100, 200)` khul gaya: 1. 200 par sab band hai: 0. Jo solution stall ko uske band hone ke pal par khula rakhta hai wo `2 3 1` print karta hai.

```text
stalls [5, 9), moments 4 5 8 9   ->  0 1 1 0
```

**Kyun ye example?** Ek stall, aur chaar pal jo uske kinaare test karte hain. 5 pehla khula pal hai, 8 aakhri, 4 aur 9 bahar hain. Jo solution theek `p` par khulne wale stall ko chhod deta hai wo pal 5 par 0 print karta hai.

```text
stalls [0, 100) [10, 20) [30, 40), moments 15 35 50   ->  2 2 1
```

**Kyun ye example?** Nested stalls. Start se sort karne par ends `100, 20, 40` hain, jo sorted **nahi** hain. Jo solution stalls ko jodiyon ki tarah sort karke end column par binary search karta hai wo yahan galat ginti deta hai.

```text
stalls [10, 20), moments 0 1000000000   ->  0 0
```

**Kyun ye example?** Har stall se bahut pehle aur bahut baad ke pal. Jawab 0 hai, aur chhor wali values par kuch nahi tootna chahiye.

```text
stalls [0, 10) [10, 20) [20, 30), moments 10 20   ->  1 1
```

**Kyun ye example?** Stalls ki ek chain jo ek doosre ko kaam saunpti hai. Har handover pal par theek ek stall khula hai: naya wala. Jo solution koi bhi bound galat leta hai wo 10 aur 20 par 2 (dono gine) ya 0 (koi nahi gina) print karta hai.

Jo dikha, use likh lete hain:

- Stall `p` par tab khula hai jab wo **`p` tak khul chuka** (`l ≤ p`) aur **`p` tak band nahi hua** (`r ≤ p` nahi).
- Har stall jo `p` tak **band** ho chuka (`r ≤ p`), wo `p` tak **khul** bhi chuka, kyunki `l < r ≤ p`.
- To khule stalls "khul chuke" minus "band ho chuke" hain, aur doosra group poori tarah pehle ke andar hai.

Isse formula milta hai:

```text
open(p) = #(stalls with l <= p) - #(stalls with r <= p)
```

Pehli ginti sirf starts dekhti hai. Doosri ginti sirf ends dekhti hai. Kisi ko ye jaanne ki zaroorat nahi ki kaunsa start kis end ka hai. Isliye hum starts aur ends ko **alag-alag** sort kar sakte hain, aur isse koi fark nahi padta ki jodiyan toot jaati hain.

Ghataane wale tark ko sets se bilkul pakka karte hain. `A` un stalls ka set hai jinka `l ≤ p` aur `B` un stalls ka jinka `r ≤ p`. `B` ke har stall ka `l < r ≤ p` hai, to wo `A` me bhi hai: `B` `A` ka subset hai. `p` par khule stalls wo hain jo `A` me hain par `B` me nahi: wo `p` tak khule aur `p` tak band nahi hue. Ek set aur uske subset ke liye, fark ka size sizes ka fark hota hai: `|A − B| = |A| − |B|`. Yahi hamara formula hai. Subset wali baat hi ek cheez hai jo check karni hai; uske bina ginti ghataana galat hota.

Yahi formula kahani ke shabdon me. Har stall ka ek shutter hai. Gino ki pal `p` tak kitne shutter upar gaye, aur pal `p` tak kitne neeche aaye. Shutter upar jaane se pehle neeche nahi aa sakta. To abhi jinka shutter upar hai un stalls ki ginti pehli ginti minus doosri hai.

### Brute force

Pehla sahi idea har stall aur har pal ke liye overlap test hai:

```python
def stalls_open(stalls, moments):
    res = []
    for p in moments:
        count = 0
        for l, r in stalls:
            if l <= p < r:            # open at p: opened, and not yet closed
                count += 1
        res.append(count)
    return res
```

Hamara `brute.py` yahi karta hai. Ye har pal par `n` tests leta hai, kul `n · q`: sabse bade input ke liye `6 · 10^8` tests. C++ me ye tez judge par shayad bas fit ho jaaye, par Python me minutes lagte hain, aur tareeka har visitor ke liye wahi kaam dobara karta hai. Ye soch ki usi shaam ke baare me poochhne wala doosra visitor pehle jitna mehenga pade, yahi hum hataana chahte hain.

Kya barbaad ho raha hai? Pal `p` ke liye brute force har stall se do sawaal poochhta hai: "kya tum `p` tak khule?" aur "kya tum `p` tak band hue?". Par hum jawabon ko sirf **jodte** hain. Hume ye jaanne ki zaroorat nahi ki kin stalls ne haan kaha, sirf kitno ne. "Kitne starts zyada se zyada `p` hain?" aisa sawaal hai jiska jawab sorted list ek binary search se deti hai.

Kya andar wala loop jaldi rok sakte hain? Agar stalls start se sorted hain, to loop pehle `l > p` wale stall par ruk sakta hai, kyunki baad ke sab stalls aur baad me khulte hain. Isse average me kaam aadha hota hai, par raat ke der wale pal ke liye har stall ka `l ≤ p` hai, aur loop phir bhi sabko dekhta hai. End wali shart koi jaldi rok nahi deti, kyunki us order me ends sorted nahi. `6 · 10^8` ka aadha bhi Python ke liye bahut zyada hai, aur sabse bura case, jab har stall khul chuka ho, us pal ko koi madad nahi milti.

Kya har second ka jawab pehle se nikaal sakte hain? Time se indexed array me har start par `+1` aur har end par `−1`, aur prefix sums, se har pal ek array lookup ban jaata hai. Ye difference array hai, aur jab times chhote hon to achha tareeka hai. Yahan times `10^9` tak jaate hain, to array ko `10^9` cells chahiye, lagbhag 4 GB. Starts aur ends sort karna sirf un `2n` times ko rakhne ka tareeka hai jahan kuch hota hai, aur index ki jagah binary search se sahi jagah par koodne ka.

### Optimal

Starts ki ek copy aur ends ki ek copy ek baar sort karo. Phir har pal do binary searches leta hai:

```text
starts = sorted(all l)
ends   = sorted(all r)
for each moment p:
    opened = number of values in starts that are <= p      # bisect_right(starts, p)
    closed = number of values in ends   that are <= p      # bisect_right(ends, p)
    answer opened - closed
```

Dono ginti **`≤ p`** use karti hain, aur half-open niyam theek yahin rehta hai:

- Jo stall `p` **par** khulta hai use khula gina jaana chahiye, to starts ki ginti `≤` use karti hai. `<` (lower bound) ke saath `p` par khulne wala stall chhoot jaata hai.
- Jo stall `p` **par** band hota hai use band gina jaana chahiye, to ends ki ginti bhi `≤` use karti hai. `<` ke saath stall apne band hone ke pal par khula rehta hai.

Agar samasya closed stalls `[l, r]` use karti, to doosri ginti `r < p` ban jaati. Bas yahi ek line interval ki type jaanti hai.

Ise pehle sample par haath se chalate hain, index 0 se:

```text
starts (sorted)   10 20 30 40
ends   (sorted)   30 40 50 60
```

```text
moment p   opened = starts <= p     closed = ends <= p     open
5          0                        0                      0
10         1  (10)                  0                      1
25         2  (10, 20)              0                      2
30         3  (10, 20, 30)          1  (30)                2
40         4  (10, 20, 30, 40)      2  (30, 40)            2
59         4                        3  (30, 40, 50)        1
```

Pal 30 dekho. Start 30 khula gina jaata hai (stall `[30, 60)` 30 par khulta hai) aur end 30 band gina jaata hai (stall `[20, 30)` 30 par band ho chuka). Dono sahi hain, aur ginti me ek doosre ko kaat dete hain: wo 2 hi rehti hai.

Aur nested example, `[0, 100)`, `[10, 20)`, `[30, 40)`, pal 15, 35, 50:

```text
starts (sorted)   0 10 30
ends   (sorted)   20 40 100

moment p   opened   closed   open
15         2        0        2
35         3        1        2
50         3        2        1
```

Dhyaan do ki `ends` apne aap me sorted hai, `20 40 100`, us order `100 20 40` me nahi jo stalls ka start se sort karne par tha. Yahan sahi aur galat jawab ka poora fark yahi hai.

Ek **galat mod** dekhne laayak hai: stalls ko start se jodiyon ki tarah sort karna aasaan lagta hai, taaki har stall ek object rahe, aur phir us sorted list ke start column aur end column par binary search karna. Start column sorted hai. End column nahi, jaise hi koi stall doosre ke andar baithta hai. Unsorted list par binary search chupchaap bakwaas lautata hai, bina kisi error ke. Seekh: binary search utna hi achha hai jitna us list ka order jise wo dhoondhta hai; jab do alag orders chahiye, do lists rakho.

Galat tareeka kabhi-kabhi phir bhi sahi jawab kyun deta hai? Jab koi stall doosre ke andar nahi baithta, start se sort karna ends ko bhi sort kar deta hai, aur end column sanyog se order me hota hai. Kai chhote haath ke tests aise dikhte hain, to bug unse bach jaata hai. Sirf nested stall wala test, jaise `[10, 20)` ke bahar `[0, 100)`, use dikhata hai. Isliye interval code test karte waqt kam se kam ek nested case zaroor daalo: ye wo shape hai jo order ke baare me sabse zyada maanyataayein todti hai.

Ek doosra sahi tareeka bhi hai, ek **offline sweep**. Pal sort karo (ye yaad rakhte hue ki har ek kahan se aaya), har start par `+1` aur har end par `−1` ke events banao, aur events aur palon ko time ke order me saath-saath chalo. Pal `p` par pehle time `≤ p` wala har event lagao, ends aur starts dono, phir running sum ko `p` ka jawab likho. Ye lesson ka sweep hai, ek aur tarah ke event ke saath. Iska sort `O((n + q) log(n + q))` leta hai, binary searches jitna hi, par ise pal sort karne padte hain aur jawab input order me wapas rakhne padte hain. Binary search wala tareeka har pal ka jawab akele deta hai, jo tab bhi kaam karta hai jab pal ek-ek karke aayein.

Ye raha pehle sample par sweep, check ke liye. Ek hi time ke events pal ke jawab se pehle saath lagaaye jaate hain:

```text
time   events at this time        running sum   moment asked here   answer
5      -                          0             5                   0
10     +1 (open [10, 40))         1             10                  1
20     +1 (open [20, 30))         2             -
25     -                          2             25                  2
30     -1 (close [20, 30)), +1    2             30                  2
40     -1 (close [10, 40)), +1    2             40                  2
50     -1 (close [40, 50))        1             -
59     -                          1             59                  1
60     -1 (close [30, 60))        0             -
```

Jawab `0 1 2 2 2 1` hain, binary searches jaise hi. Time 30 par dono events jawab padhne se pehle lagte hain, to unke beech ka order maayne nahi rakhta. Ye tabhi maayne rakhta jab hum ek hi time ke do events ke **beech** running sum padhte, jo theek wahi hai jo laaparwaah sweep karta hai.

## Code likho

Agar examples aur pseudocode taiyaar hain, to code chhota hai. Likhne se pehle kuch sanity checks:

- Kya `starts` aur `ends` **alag-alag** sort hue? Haan. Jodiyon ki tarah nahi.
- Kya dono ginti **`≤ p`** (upper bound) use karti hain? Haan. `p` par khulne wala stall khula hai; `p` par band hone wala band hai.
- Kya jawab `opened − closed` hai, aur kya ye negative ho sakta hai? Nahi ho sakta: har band stall pehle khula tha.
- Kya jawab palon ke **input order** me print hote hain? Haan. Hum pal kabhi sort nahi karte.
- Kya output ikattha karke ek baar print hota hai? Haan. Python aur Java me `3 · 10^4` alag prints dheeme hain.

C++ me `upper_bound` seedhe `≤ p` values ki ginti deta hai. Java ka `Arrays.binarySearch` duplicates nahi gin sakta, to hum ek chhota loop `countAtMost` likhte hain. C `qsort` aur wahi loop use karta hai. JavaScript me hum `Int32Array` sort karte hain, jiska `sort()` numbers ko value se compare karta hai; saadhe array ka `sort()` unhe strings ki tarah compare karke `100` ko `20` se pehle rakh deta.

`main` hissa `n` aur `q`, phir `n` lines `l r`, phir `q` palon wali ek line padhta hai. Har language me hum saare numbers tokens ki ek dhaara ki tarah padhte hain, to ye maayne nahi rakhta ki pal ek line share karte hain. Jawab newlines se jode jaate hain aur ek baar likhe jaate hain.

[[code-tabs]]

> **Note:** Saare times 32-bit `int` me aate hain (`10^9 < 2^31`), aur saari ginti bhi. Par binary search me indices ka `lo + hi` yahan hamesha chhota hai; `10^9` se zyada elements wale arrays par `lo + (hi - lo) / 2` likho ya Java me `>>>` use karo, jaisa hamara Java code aadat se karta hai.

## Jaancho aur seekho

Pehla sample dekhte hain: har pal ke liye do ginti aur jawab.

[[visual:night-market-dry-run]]

### Time complexity kya hai?

Do sorts `O(n log n)` lete hain. Phir har pal do binary searches leta hai, `O(log n)`. Time complexity **`O((n + q) log n)`** hai.

```text
method                         n = 2 * 10^4, q = 3 * 10^4
check every stall per moment   6 * 10^8 tests
sort + two binary searches     about 1.2 * 10^6 steps
```

### Space complexity kya hai?

Do sorted copies ke liye `O(n)`, plus jawabon ke liye `O(q)`.

### Jawab haath se kaise jaanchein

Ek pal chuno aur uske aas-paas stalls banao. Us pal par ya pehle shuru hone wali bars gino, phir us pal par ya pehle khatam hone wali bars, aur ghataao. Phir dheeme tareeke se check karo: stalls par chalo aur har ek ke liye `l ≤ p < r` test karo. Dono maanne chahiye. Jab na maanein, to pehle un stalls ko dekho jo theek `p` par shuru ya khatam hote hain; is samasya ke lagbhag saare bugs wahin rehte hain. Ek aur achha check: jaise `p` kisi start ke paar jaata hai, jawab ek badhta hai; jaise kisi end ke paar jaata hai, ek ghatta hai; do event times ke beech wo kabhi nahi badalta.

### Dilchasp baatein

- Jawab, `p` ke function ki tarah, ek step function hai. Wo sirf starts aur ends par badalta hai, to time ke zyada se zyada `2n` alag "tukde" hain. Ek tukde ke andar har pal ko ek hi jawab milta hai.
- Agar times chhote hote, maano `10^6` tak, to time par difference array bhi kaam karta: `l` par `+1`, `r` par `−1`, prefix sums, phir har pal ek lookup. `10^9` tak ke times ke saath wo array bahut bada hai, aur sort karna time ko "compress" karne ka tareeka hai.
- Formula ko jodiyon ki kabhi zaroorat nahi. Ye kam hota hai: zyada tar interval samasyaon ko jaanna hota hai ki kaunsa start kis end ka hai. Counting samasyaon ko aksar nahi.
- `opened − closed` ko aise bhi padh sakte hain: "`p` tak ke saare events me starts ki ginti minus ends ki ginti", jo sweep ka running sum hai. Dono tareeke ek hi number do tarah se nikaalte hain.
- Kul mila kar sabse vyast pal is step function ka maximum hai, lesson ka peak sawaal. Hamare queries chune hue points par iski value poochhte hain.
- Taiyaari ki keemat `q` par nahi tiki, aur har pal ki keemat is par nahi ki kitne stalls khule hain. Raat ke sabse vyast hisse ka pal bhi utne hi do binary searches leta hai jitna wo pal jab sab band ho.
- Agar sirf kuch pal hote, maano 5, to brute force behtar choice hota: `5 · n` tests sort ko harate hain. Tareeka dono sizes par tika hai, sirf `n` par nahi.
- `l = r` wala stall kisi bhi pal khula nahi hota. Constraints ise mana karte hain (`l < r`), par formula ise phir bhi sambhaal leta: ye dono ginti me ek hi samay ek jodta hai aur kat jaata hai.

### Aam galtiyan

- Starts ke liye lower bound (`< p`) use karna: `p` par khulne wala stall chhoot jaata hai.
- Ends ke liye lower bound (`< p`) use karna: `p` par band hone wala stall phir bhi gina jaata hai.
- Stalls ko start se jodiyon ki tarah sort karna, phir us list ke ends par binary search karna, jo sorted nahi.
- Jawab dene ke liye pal sort karna, aur phir jawab input order ki jagah sorted order me print karna.
- Saadhe JavaScript array ke numbers ko bina compare function ke `sort()` se sort karna: wo strings ki tarah sort karta hai.
- Har pal ke liye har stall test karna: sahi, par `O(n · q)`.
- Jab times `10^9` tak jaate hain tab time se indexed difference array banana: array memory me nahi aata.
- Pehle start se pehle ya aakhri end ke baad ke palon ke liye special cases jodna, aur unme se kisi ko galat karna. Formula ko koi special case nahi chahiye: dono ginti bas 0 hain, ya bas `n`.

Kitna pakka ho sakte hain? Ek **stress test**: hazaaron random cases jinme 8 tak stalls, 10 tak times, aur pal zyada tar starts aur ends par chune gaye, brute force se milaao. Dono bound wale bugs kuch hi cases me fail hote hain, kyunki wo sirf theek kinaaron par dikhte hain, aur hamare pal kinaaron par nishaana lagaate hain.

### Hamare tests kaunse edge cases check karte hain

Ek stall jiske dono kinaaron par aur bilkul bahar pal hain; ek pal jahan ek stall band hota hai aur doosra khulta hai; duplicate stalls; starts ya ends share karne wale stalls; nested stalls, jahan jodiyon ko start se sort karne par ends unsorted rehte hain; har stall se pehle aur har stall ke baad ke pal; `0` aur `10^9` par times; `2 · 10^4` stalls aur `3 · 10^4` pal, jahan har pal ke liye har stall test karna bahut dheema hai.

### Interview follow-ups

- "Pal live aate hain, ek-ek karke." Hamara tareeka pehle hi har pal ka jawab akele `O(log n)` me deta hai.
- "Sawaalon ke beech stalls jude aur hataaye jaate hain." Do sorted arrays ab kaam nahi karte; starts aur ends ko balanced trees me ya compressed times par Fenwick tree me rakho, taaki har badlaav aur har sawaal `O(log n)` le.
- "`[x, y)` ke kisi pal par kitne stalls khule the?" Stall window ko tab chhoota hai jab `l < y` aur `r > x`. Phir complement gino: `r ≤ x` ya `l ≥ y` wale stalls.
- "`p` par kaunse stalls khule hain?" Ab jodiyan maayne rakhti hain. Start se sort karo, aur `l ≤ p` wale stalls me se `r > p` wale batao; kai sawaalon ke saath interval tree ye `O(log n + k)` me karta hai.
- "Har stall ki rating hai; khule stalls ki kul rating print karo." Ginti ki jagah jod lo: sorted starts ke order me aur sorted ends ke order me ratings ke prefix sums.
- "Sabse zyada khule stalls wala pal dhoondho." Ye lesson ka peak sweep hai: saare events sort karo, ek hi time par ends starts se pehle, aur running sum ka maximum rakho.
- "Har visitor ek pal `p` aur ek khaane ki type poochhta hai; us type ke khule stalls gino." Stalls ko type se group karo aur har type ke liye do sorted lists rakho. Wahi formula phir har group ke andar kaam karta hai.
- "Kul kitni der kam se kam ek stall khula hai?" Ye union length hai, lesson ka merge: start se sort karo, chhoone wale stalls jodo, blocks ki lambaiyan jodo.

**Reflection naye idea ko purane se jodta hai: "kya `p` `[l, r)` ke andar hai" lesson ka do-taraf wala overlap test hai, par jab kai points ke liye ek saath poochha jaaye to wo do ek-taraf wali ginti me bant jaata hai, "`p` tak khule" aur "`p` tak band hue", aur har ek-taraf wali ginti apni sorted list me ek binary search hai.**
