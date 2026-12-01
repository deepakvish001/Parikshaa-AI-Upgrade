## Samasya

**Doobe track ki reports `[l, r)` ek-ek karke aati hain, aur din me dooba track kabhi nahi sookhta. Jo track overlap karta hai ya chhoota hai wo ek stretch me jud jaata hai. Har report ke baad alag doobe stretches ki ginti aur kul doobi lambai print karo. `2 · 10^4` tak reports, points `10^9` tak.**

```text
Input       Output
6           1 10
10 20       2 20
30 40       1 30
20 30       2 40
50 60       1 55
5 55        1 55
12 18
```

`[10, 20)` lambai 10 ka ek stretch hai. `[30, 40)` doosra hai. `[20, 30)` dono ko chhoota hai, to teeno `[10, 40)` me jud jaate hain: ek stretch, 30 metre. `[50, 60)` phir alag hai. `[5, 55)` sab kuch nigal leta hai aur `[50, 60)` tak pahunchta hai, to poori baadh `[5, 60)` hai, 55 metre. Aakhir me `[12, 18)` andar padta hai, aur kuch nahi badalta.

## Samasya samjho

Seedhe code par mat koodo. Lesson ne poori list ek baar merge ki thi. Yahan list ek-ek report se badhti hai, aur board har ek report ke baad sahi hona chahiye.

> **Note:** Interview me "naye intervals aate rahein aur set merged rakho" wali kisi bhi samasya me pehle teen cheezen poochho: "kya chhoone wale intervals judte hain?", "kya koi interval kabhi hataaya ja sakta hai?" aur "kya har naye interval ke baad jawab dena hai?". Yahan: haan, nahi, aur haan. Aakhri jawab hi sab kuch ek baar sort karne ko mana karta hai.

Statement ko uske **key parts** me todte hain:

- Report **half-open** hai, `[l, r)`: point `l` paani me hai, point `r` nahi.
- Reports **sirf jodti** hain dooba track. Kuch nahi sookhta.
- Jo dooba track **overlap karta ya chhoota** hai wo ek stretch banata hai: `[100, 250)` aur `[250, 400)` se `[100, 400)` banta hai.
- **Har** report ke baad hum do numbers print karte hain: stretches ki **ginti** aur **kul lambai**.
- Doobe stretch ke andar ki report **kuch nahi badalti**, par uske liye bhi hum ek line print karte hain.

Koi bhi logic likhne se pehle, us function ka shape likhte hain jise hum bharenge:

```python
def flood_reports(reports):
    # reports: list of (l, r), in the order they come in; each floods [l, r)
    # return: one (count, total) pair per report, the state of the board after it
    #   count: number of separate flooded stretches (touching ones are one stretch)
    #   total: total flooded length
    ...
```

Andar kya hoga ye abhi nahi pata. Par input, output aur size pata hai.

### Input ke baare me sawaal

- Kitni reports? **1 se `2 · 10^4` tak.**
- Points ki range kya hai? **0 se `10^9` tak.** Metre-metre mark karne ke liye bahut chaudi.
- Kya report dohra sakti hai ya doosri ke andar baith sakti hai? **Haan.**
- Kya reports sorted hain? **Nahi.** Wo us order me aati hain jisme gangmen bhejte hain, aur wo order maayne rakhta hai, kyunki hum har ek ke baad jawab dete hain.

### Tareeke ke baare me sawaal

- Kya har nayi report ke baad ab tak ki saari reports dobara merge kar sakte hain? **Sahi hai, par dheema**: `2 · 10^4` tak reports ke `2 · 10^4` merges, har ek me ek sort.
- Kya shuru me saari reports sort kar sakte hain? **Nahi.** Report 3 ke baad ke jawab ko report 4 ke baare me nahi pata hona chahiye.
- Har report ke baad hume asal me kya yaad rakhna hai? **Sirf abhi ke stretches.** Jab do reports jud gayi, to ye jaanne ki kabhi zaroorat nahi ki wo do thi.

### Output ke baare me sawaal

- Ginti kitni badi ho sakti hai? **Zyada se zyada `n`**, jab har report baaki sabse alag ho.
- Kul kitna bada ho sakta hai? **Zyada se zyada `10^9`**, poora track. Ye 32-bit `int` me aa jaata hai, par references surakshit rehne ke liye 64 bits use karte hain.
- Kitni lines? **Theek `n`**, har report ke baad ek.

### Kaam ke order ke baare me sawaal

- Kya nayi report usse door ke stretches badalti hai? **Nahi.** Sirf wo stretches badal sakte hain jo use overlap karte ya chhoote hain.
- Jab koi stretch bade stretch me nigla gaya, kya wo wapas aa sakta hai? **Nahi.** Paani kabhi neeche nahi jaata. To har stretch ek baar banta hai aur zyada se zyada ek baar nigla jaata hai.
- To kya kaam "sirf jo badla uski keemat do" ho sakta hai? **Haan**, aur yahi poora idea hai.

### Kahani ko numbers me badlo

Pehle sample ki har report ke baad ka board banate hain. Har line wo stretches dikhati hai jo us report ke baad hain:

```text
after report     stretches                      count   total
[10, 20)         [10, 20)                       1       10
[30, 40)         [10, 20) [30, 40)              2       20
[20, 30)         [10, 40)                       1       30
[50, 60)         [10, 40) [50, 60)              2       40
[5, 55)          [5, 60)                        1       55
[12, 18)         [5, 60)                        1       55
```

Dekho har report kya karti hai. Wo un stretches ko dhoondhti hai jinhe wo overlap karti ya chhooti hai, unhe hataati hai, aur ek bada stretch wapas rakhti hai. Teesri report do stretches hataati hai. Paanchvi do hataati hai aur dono taraf badhti hai. Aakhri ek hataati hai aur wahi wapas rakhti hai. Board ka baaki hissa kabhi chhua nahi jaata.

## Hal tak pahuncho

Pehle kuch chhote examples dekhte hain. Har ek kisi galat idea ko todne ke liye chuna gaya hai.

```text
reports [0, 5) [5, 9)                     ->  1 5, then 1 9
```

**Kyun ye example?** Doosri report pehli ko sirf chhooti hai. Unhe judna chahiye: ek stretch `[0, 9)`. Jo solution sirf asli overlaps jodta hai wo doosri report ke baad `2 9` print karta hai.

```text
reports [0, 100) [10, 20)                 ->  1 100, then 1 100
```

**Kyun ye example?** Doosri report pehli ke andar hai. Stretch `[0, 100)` hi rehna chahiye. Jo solution jode gaye end ko ends me bade ki jagah report ka apna end `r` (20) rakhta hai, wo stretch ko `[0, 20)` tak kaat kar `1 20` print karta hai.

```text
reports [0, 1) [2, 3) [4, 5) [6, 7) [0, 7)  ->  ..., 4 4, then 1 7
```

**Kyun ye example?** Aakhri report ek saath chaar stretches nigalti hai. Jo solution sirf har taraf ka sabse paas wala stretch jodta hai wo beech ke do peeche chhod deta hai aur 1 se badi ginti print karta hai.

```text
reports [0, 100) [10, 20) [200, 300) [99, 201)  ->  1 100, 1 100, 2 200, 1 300
```

**Kyun ye example?** Ye doosra sample hai. Aakhri report `[0, 100)` ke end aur `[200, 300)` ke start ko ek-ek metre overlap karti hai, aur sabko `[0, 300)` me jod deti hai.

```text
reports [3, 8) [3, 8)                     ->  1 5, then 1 5
```

**Kyun ye example?** Wahi report do baar. Doosri copy pehli se judti hai aur wahi stretch wapas rakhti hai. Jo solution nayi lambai jodne se pehle jodi gayi lambai ghataana bhool jaata hai wo `1 10` print karta hai: wahi paanch metre do baar gine.

Jo dikha, use likh lete hain:

- Har report ke baad board ke stretches **disjoint** hain, start se **sorted** hain, aur koi do **chhoote** nahi. Ise board ka niyam kehte hain.
- Board ke niyam ki wajah se **ends bhi sorted** hain: har stretch agle ke shuru hone se pehle khatam hota hai.
- Nayi report `[l, r)` theek un stretches se judti hai jinka **`start ≤ r` aur `end ≥ l`**. `≤` aur `≥` hi chhoone wale stretches ko jodte hain.
- Wo stretches board par **ek doosre ke bagal** me hain: lagaataar stretches ki ek run. Agar do stretches report se judte hain, to unke beech ka har stretch `[l, r)` ke andar hai aur wo bhi judta hai.
- Juda hua stretch `[min(l, first start), max(r, last end))` hai. **max** maayne rakhta hai: report kisi stretch ke andar khatam ho sakti hai.

Run lagaataar kyun hai? Do stretches `A` aur `C` lo jo dono report se judte hain, aur unke beech ek stretch `B`. `B` `A` ke baad shuru hota hai aur `C` se pehle khatam hota hai. Kyunki `A` judta hai, `A` ka start `≤ r` hai, aur `B` ka start bada hai par phir bhi `C` ke start se pehle, jo `≤ r` hai. Kyunki `C` judta hai, `C` ka end `≥ l` hai, aur `B` ka end `A` ke end ke baad hai, jo `≥ l` hai. To `B` ka `start ≤ r` aur `end ≥ l`: wo judta hai. Run me koi chhed nahi.

To ginti `1 − (stretches joined)` se badalti hai aur kul `(new length) − (sum of the joined lengths)` se. Hume baaki stretches dekhne ki kabhi zaroorat nahi.

Kya board ka niyam har report ke baad bachta hai? Bachna chahiye, warna agli report ka binary search aur walk galat hoga. Report se pehle stretches disjoint, sorted aur na chhoone wale hain. Report ek lagaataar run hataati hai aur ek stretch wapas rakhti hai jo run aur report dono cover karta hai. Kya naya stretch kisi aise stretch ko chhoo sakta hai jo run me nahi tha? Baayen ka jo stretch nahi juda uska `end < l` hai, aur wo run ke pehle stretch ke shuru hone se pehle bhi khatam hota hai (board ka niyam), to wo naye stretch ke shuru hone se sakhti se pehle khatam hota hai. Daayen ka jo stretch nahi juda uska `start > r` hai, aur wo run ke aakhri stretch ke khatam hone ke baad shuru hota hai, to wo naye stretch ke khatam hone ke sakhti se baad shuru hota hai. Gaps asli gaps rehte hain, aur report ke baad bhi board ka niyam tika rehta hai. "Niyam pehle sach hai, to baad me bhi sach hai" wala ye check hi kisi bhi kadam-dar-kadam update hone wali structure par bharose ka tareeka hai.

### Brute force

Pehla sahi idea lesson ka merge baar-baar use karta hai: har report ke baad ab tak ki saari reports sort karke merge karo.

```python
def flood_reports(reports):
    res = []
    for k in range(len(reports)):
        merged = []
        for l, r in sorted(reports[:k + 1]):
            if merged and l <= merged[-1][1]:          # overlaps or touches: join
                merged[-1][1] = max(merged[-1][1], r)
            else:
                merged.append([l, r])
        res.append((len(merged), sum(r - l for l, r in merged)))
    return res
```

Ye hamara `brute.py` hai. Ye sahi hai, kyunki har merge sahi niyam (`<=` chhoone ke liye, end ke liye `max`) ke saath shuru se hota hai. Par report `k` `k` items ka sort leti hai. Saari reports par ye lagbhag `n^2 log n / 2` hai, `2 · 10^4` reports ke liye kai arab steps.

Kya barbaad ho raha hai? Report 100 ke baad board ke wahi stretches hain jo report 99 ke baad, sivaay nayi report ke paas. Brute force poora board phenk kar saari 100 reports se dobara banata hai. Wo un reports ko bhi sort karta hai jo kab ki merge ho chuki, jabki unka merged roop pehle se pata hai.

Ek beech ka kadam hai **merged** board ko sorted list me rakhna aur har report ke liye use uski jagah daal kar poori list par merge pass chalana. Isse sort bachta hai, par har report phir bhi poora board chalti hai: har report `O(n)`, kul `O(n^2)`. Behtar, phir bhi barbaadi: walk saikdon aise stretches dekhta hai jinhe report chhooti hi nahi.

### Optimal

Board ko **start se keyed ordered structure** me rakho: C++ me `std::map<int, int>`, Java me `TreeMap<Integer, Integer>`, ya Python, C aur JavaScript me do sorted lists `starts` aur `ends`. Har report ke liye:

```text
find hi = the number of stretches with start <= r              # binary search
lo = hi
while lo > 0 and ends[lo - 1] >= l: lo -= 1                    # walk left over the joined run
if lo < hi:
    l = min(l, starts[lo])
    r = max(r, ends[hi - 1])                                   # the run's last end is its largest
    total -= sum of lengths of stretches lo .. hi - 1
    remove stretches lo .. hi - 1
insert [l, r) at position lo
total += r - l
answer (number of stretches, total)
```

Walk `end < l` wale pehle stretch par kyun ruk sakta hai? Kyunki ends sorted hain (board ka niyam). Baayen ka har stretch aur pehle khatam hota hai, to unme se koi `l` tak nahi pahunchta.

Ye tez kyun hai? Walk ka har kadam ek stretch hataata hai. Har stretch ek baar banta hai (ek report se) aur zyada se zyada ek baar hatta hai, to poore din me zyada se zyada `n` hataav hote hain, reports chahe jaisi hon. Ye wahi amortized counting hai jo lesson ke merge pass me thi: kul kaam bane hue cheezon ki ginti plus nasht hui cheezon ki ginti hai. Balanced tree (`map`, `TreeMap`) ke saath har find, insert aur remove `O(log n)` leta hai, to poora din `O(n log n)` leta hai.

Ise pehle sample par gin lete hain. Chhe reports chhe stretches banati hain. Hataav ye hain: koi nahi, koi nahi, do (report 3), koi nahi, do (report 5), ek (report 6). Kul paanch hataav, chhe se kam. Reports chahe jaise rakhi jaayein, hataav kabhi bane hue stretches ki ginti, yaani `n`, se aage nahi ja sakte. Ek report kai hata sakti hai, par tab usse pehle ki reports ne unhe banaya hoga, har ek ne ek.

Saadhi sorted lists ke saath binary search `O(log n)` hai, par list ke beech me daalna uske baad ke elements khiskaata hai, har report par `O(n)` tak. `2 · 10^4` reports ke liye ye zyada se zyada lagbhag `2 · 10^8` element moves hain, ek tez block copy (`memmove`) se; asal me ye second ka ek hissa leta hai. Hum Python, C aur JavaScript me lists use karte hain kyunki unme built-in balanced tree nahi, aur complexity section me ye imaandaari se kehte hain.

Ise pehle sample par haath se chalate hain, index 0 se:

```text
report     hi (starts <= r)   walk left (ends >= l)       joined           board after        count  total
[10, 20)   0                  none                        -                [10,20)            1      10
[30, 40)   1                  [10,20): 20 >= 30? no       -                [10,20) [30,40)    2      20
[20, 30)   2                  [30,40): 40 >= 20 yes       [10,20) [30,40)  [10,40)            1      30
                              [10,20): 20 >= 20 yes
[50, 60)   1                  [10,40): 40 >= 50? no       -                [10,40) [50,60)    2      40
[5, 55)    2                  [50,60): 60 >= 5 yes        [10,40) [50,60)  [5,60)             1      55
                              [10,40): 40 >= 5 yes
[12, 18)   1                  [5,60): 60 >= 12 yes        [5,60)           [5,60)             1      55
```

Report `[20, 30)` dekho. `hi` `start ≤ 30` wale stretches ginta hai: `[10, 20)` aur `[30, 40)`, to `hi = 2`; start 30 isliye ginta hai kyunki stretch report ke end ko **chhoota** hai. Phir walk ends check karta hai: `40 ≥ 20` aur `20 ≥ 20`; doosra check isliye paas hota hai kyunki `[10, 20)` report ke start ko **chhoota** hai. Chhoone ke dono niyam inhi do comparisons me rehte hain.

Report `[12, 18)` bhi dekho. Judi hui run `[5, 60)` hai, to `l = min(12, 5) = 5` aur `r = max(18, 60) = 60`. `max` stretch ko poora rakhta hai. Kul 55 ghatta hai aur 55 badhta hai: koi badlaav nahi.

Ab doosra sample:

```text
report      joined                  board after          count  total
[0, 100)    -                       [0,100)              1      100
[10, 20)    [0,100)                 [0,100)              1      100
[200, 300)  -                       [0,100) [200,300)    2      200
[99, 201)   [0,100) [200,300)       [0,300)              1      300
```

Ek **galat mod** dekhne laayak hai: "nayi report sirf apne padosiyon se mil sakti hai, to bas usse theek pehle wala aur theek baad wala stretch check karo". Chhoti report ke liye ye sach hai, lambi ke liye galat: `[0, 1) [2, 3) [4, 5) [6, 7)` ke upar `[0, 7)` chaar stretches se milti hai. Do padosi check karne se beech wale board par reh jaate hain, kul me do baar gine. Seekh: jab naya item puraane items ki poori run nigal sakta ho, to run khatam hone tak loop karo; kabhi tay ginti mat maano.

Ek doosra, chupa hua galat mod binary search me baitha hai. Agar `hi` **lower** bound (`start < r`) se dhoondha jaaye, to theek `r` par shuru hone wala stretch run me nahi aata, to report `[20, 30)` `[10, 20)` se judti par `[30, 40)` se nahi. Tab board par `[10, 30)` aur `[30, 40)` hote, do chhoone wale stretches, aur har agli report ke liye board ka niyam toot jaata. Ek galat comparison sirf output ki ek line nahi bigaadta; wo toota hua board bo deta hai jo baad ki lines bigaadta hai. Isliye stress test har line milaata hai, sirf aakhri nahi.

## Code likho

Agar examples aur pseudocode taiyaar hain, to code chhota hai. Likhne se pehle kuch sanity checks:

- Kya `hi` **`start ≤ r`** wale stretches ginta hai (upper bound), taaki theek `r` par shuru hone wala stretch jude? Haan.
- Kya walk **`end ≥ l`** use karta hai, taaki theek `l` par khatam hone wala stretch jude? Haan.
- Kya naya end **`max(r, last joined end)`** hai, `r` nahi? Haan.
- Kya kul har judi lambai **ghata kar** aur nayi lambai **jod kar** update hota hai, taaki kuch do baar na gina jaaye? Haan.
- Kya line tab bhi print hoti hai jab report kuch nahi badalti? Haan, har report ki ek line.

C++ me hum `upper_bound(r)` se `prev(it)` ke saath chalte hain aur chalte-chalte erase karte hain; `erase` mitaaye gaye ke baad wala iterator lautata hai, jo theek agli dekhne ki jagah hai. Java me `floorEntry(r)` sabse bade start `≤ r` wala stretch deta hai; jab tak uska end `≥ l` hai hum use hataate hain aur phir poochhte hain. Python me hum `bisect_right` aur slice deletion `del starts[lo:hi]` use karte hain. C me gap band karne aur jagah kholne ke liye `memmove`. JavaScript me `splice(lo, hi − lo, l)` ek hi call me run hataata hai aur naya stretch daalta hai.

Python me jodiyon ki ek list ki jagah do lists, `starts` aur `ends`, kyun? Kyunki `bisect_right` ko dhoondhne ke liye single numbers ki list chahiye. Jodiyon ki ek list ke saath `(r, something)` dhoondhna bhi chalta hai, par tab jodi ka doosra hissa ties aise tay karta hai jisme galti aasaan hai. Do parallel lists search ko saada rakhti hain: `starts` me dhoondho, aur usi index par `ends` padho.

[[code-tabs]]

> **Note:** C++ me map ka element erase karke wahi iterator dobara kabhi use mat karo. `it = blocks.erase(p)` wo surakshit iterator leta hai jo `erase` lautata hai. `blocks.erase(p); p--;` likhna free hui memory padhta hai, ek bug jo chhote tests paas kar sakta hai aur bade par crash.

`main` hissa `n`, phir `n` reports padhta hai, aur har report ki ek line `count total` print karta hai, end me ikattha karke ek baar likhi.

## Jaancho aur seekho

Pehla sample dekhte hain: har report ke baad board.

[[visual:flood-board-dry-run]]

### Time complexity kya hai?

Balanced tree ke saath har report ek search leti hai, `O(log n)`, plus har hataaye stretch aur daale gaye ek stretch ke liye `O(log n)`. Har stretch zyada se zyada ek baar hatta hai, to poora din **`O(n log n)`** leta hai. Sorted lists ke saath searches wahi hain, par har insert ya delete `n` tak elements khiskaa sakta hai, to sabse bura case `O(n^2)` element moves hai, jo saste block copies hain.

```text
method                              n = 2 * 10^4
sort + merge again after each       about 3 * 10^9 steps
merged list + full pass each time   about 2 * 10^8 steps
ordered map, walk only the run      about 3 * 10^5 steps
```

### Space complexity kya hai?

Board ke liye `O(n)`: stretches kabhi reports se zyada nahi hote.

### Jawab haath se kaise jaanchein

Kisi bhi report ke baad board lesson ke merge se check ho sakta hai: ab tak ki reports sort karo, `<=` se merge karo, aur milaao. Do jaldi wale checks ko aur bhi kam kaam chahiye. Ginti har report par **zyada se zyada ek** badh sakti hai, kyunki ek report zyada se zyada ek naya stretch jodti hai. Aur kul **kabhi ghat nahi** sakta, kyunki paani kabhi nahi sookhta. Agar tumhara output kabhi ginti ko 2 se koodta ya kul ko girta dikhaye, to bug jodne me hai, print karne me nahi.

### Dilchasp baatein

- Aakhri report ke baad ka board theek wahi hai jo lesson ka merge saari reports par deta hai. Online tareeka bas wahi board kadam-kadam pahunchta hai.
- Reports ka order beech ke jawab badalta hai, par aakhri line nahi.
- Ginti ek kadam me bahut gir sakti hai (ek report kai stretches nigal le), par badh sirf ek sakti hai.
- Jo report poori tarah kisi stretch ke andar girti hai wo ek search aur ek chhota walk leti hai, aur kuch nahi badalti. Aisi kai reports wale din sabse tez hain.
- Sorted-list version ka sabse bura din wo hai jab reports girte order me aur sab alag aayein: har insert aage jaata hai aur poori list khiskaata hai. Hamare tests me wo din hai.
- Agar reports track **hata** bhi sakti (paani utarna), to board ka niyam phir bhi tikta, par ek hataav ek stretch ko do me tod sakta hai. Tab remove hai "`[l, r)` wale stretch ko baayen aur daayen hisse me kaato", lesson ka remove step.
- Do comparisons hi akeli jagah hain jo jaanti hain ki track half-open hai aur chhoona judta hai. Agar samasya kehti ki chhoone wale stretches alag rehte hain, to dono strict ho jaate: `start < r` aur `end > l`. Agar points dono ends shaamil wale poore metres hote, to chhoona hota `start ≤ r + 1` aur `end ≥ l − 1`.
- Report ke baad ginti ab tak ki reports ki ginti se kabhi zyada nahi, aur kul ab tak ki report lambaiyon ke jod se kabhi zyada nahi. Dono output ko test karne ki aasaan seemaayein hain.

### Aam galtiyan

- Sirf asli overlaps (`start < r` aur `end > l`) jodna, jisse chhoone wale stretches alag rehte hain.
- Juda hua end sabse bade end ki jagah `r` rakhna, jisse stretch ke andar ki report use chhota kar deti hai.
- Har taraf sirf sabse paas wala stretch jodna, jisse lambi report apne andar stretches chhod deti hai.
- Jude stretches ki lambaiyan ghataana bhoolna, jisse kul wahi track do baar ginta hai.
- Run ko starts par lower bound se dhoondhna, jisse theek `r` par shuru hone wala stretch chhoot jaata hai aur do chhoone wale stretches board par reh jaate hain.
- C++ me map se erase karke purana iterator aage badhana.
- Har report ke baad saari reports dobara merge karna: sahi, par `O(n^2 log n)`.

Kitna pakka ho sakte hain? Ek **stress test**: hazaaron random din jinme 0 se 20 tak points par 10 tak reports, kai chhoote ya nested, har line ko shuru se merge karne wale brute force se milaao. Chhoone wala bug kuch dinon me fail hota hai, `max` wala bug kuch darjan me.

### Hamare tests kaunse edge cases check karte hain

Ek report; do reports jo chhooti hain; stretch ke andar ek report; ek report jo ek saath kai stretches nigalti hai; ek report jo do stretches ko har taraf ek metre se jodti hai; wahi report dobara; points 0 aur `10^9` par reports; `2 · 10^4` reports jo sab alag hain aur girte order me aati hain; din jahan lambi reports chhoti reports ko nigalti rehti hain; `2 · 10^4` reports, jahan har report ke baad sab merge karna bahut dheema hai.

### Interview follow-ups

- "Har report ke baad sabse lamba dooba stretch bhi print karo." Board ke saath lambaiyon ka multiset rakho, jude stretches ki lambaiyan hatao aur nayi jodo; sabse badi uske end par hai.
- "Reports keh sakti hain ki track ka hissa sookh gaya." Sookhe hisse wale stretch ko todo, jaise lesson ka remove; board ka niyam tika rehta hai, aur har operation phir bhi sirf stretches ki ek run chhoota hai.
- "Reports ke beech 'kya point `p` dooba hai?' jaise sawaalon ka jawab do." Sabse bade start `≤ p` wala stretch dhoondho (ek `floorEntry` ya ek binary search) aur check karo ki uska end `> p` hai ya nahi.
- "`10^6` reports hain." Tree version phir bhi theek hai; list version ke moves sabse bure case me bahut ho jaate hain, to tree par jao (ya Python me sorted-list library, ya agar saari reports pehle se pata hon to compressed points par union-find).
- "Saari reports pehle se pata hain; sirf aakhri board chahiye." Tab bas ek baar sort aur ek baar merge, `O(n log n)`; online structure ki zaroorat nahi.
- "Do stretches judte hain agar unke beech ka gap zyada se zyada `g` metre ho." Dono comparisons badlo: `start ≤ r + g` aur `end ≥ l − g`. Baaki sab wahi.
- "Aakhri report ke baad stretches khud print karo." Map ya lists ko order me chalo aur har start aur end print karo; wo bina kisi extra kaam ke sorted nikalte hain.
- "Har report ka ek time bhi hai, aur board ko sirf pichhle ghante ki baadh dikhani hai." Ab stretches expire hote hain, aur ek expiry stretch ko tukdon me tod sakti hai. Har report ko uske time ke saath rakho, aur board ka sirf asar wala hissa dobara banao, ya compressed points par segment tree use karo jo ginta hai ki har tukde ko kitni zinda reports cover karti hain.

**Reflection naye idea ko purane se jodta hai: lesson ne start se sorted poori list ek baar merge ki thi; yahan merged list khud sorted rakhi jaati hai, aur har nayi report sirf un stretches ki run kaat kar nikaalti hai jinhe wo chhooti hai aur ek wapas rakhti hai, to wahi merge niyam (chhoone par jodne ke liye `<=`, end ke liye `max`) ab tukdon me chalta hai, aur amortized counting dikhaati hai ki tukde milkar ek merge banate hain.**
