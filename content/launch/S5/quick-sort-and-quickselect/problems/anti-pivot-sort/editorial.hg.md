## Samasya

**`10^5` tak sheet numbers apne quick sort se sort karo. Bundles pehle se sorted, ulte, pehle badhte phir ghatte, sab barabar, ya do-teen values se bane hote hain: theek wahi inputs jo laaparwah quick sort ko tod dete hain.**

```text
Input          Output
6              1 1 4 5 5 9
5 1 4 1 5 9
```

Output me kuch hairaan karne wala nahi. Poori samasya hidden tests me hai, aur ye samajhne me ki kaagaz par sahi quick sort un par time se bahar kyun chala jaata hai.

## Samasya samjho

Seedhe code par mat koodo. Agar pehle ek system se samasya samjhenge, to baad me galtiyan kam hongi.

> **Note:** Ye ek sikhaane wali samasya hai. Sorting aasaan hai, aur library sort har test pass karta hai. Hum tumhara apna quick sort isliye maangte hain kyunki anti tests tumhe "sahi" aur "sahi aur surakshit" ka farak **mehsoos** karwaate hain. Neeche ka har wrong solution sahi sort karta hai; har ek bas galat bundle par `5 · 10^9` steps leta hai.

Statement ko uske **key hisson** me todte hain:

- Hum numbers **badhte kram** me print karte hain, saare, dohraav samet.
- `n` **`10^5`** tak jaata hai, to `O(n^2)` (lagbhag `5 · 10^9` steps) bahut dheema hai, aur `O(n log n)` (lagbhag `2 · 10^6`) aasaan.
- Bundles ki **shapes** hain: sorted, ulte, pehle badhte phir ghatte, sab barabar, do ya teen values.
- Hum `partition3` (three-way split) aur `quickSort3` (random pivot, pehle chhoti side) likhte hain.

Koi bhi logic se pehle, un functions ka dhaancha likhte hain jinhe hum bharenge:

```cpp
pair<int, int> partition3(vector<long long>& a, int lo, int hi, long long v) {
    // rearrange a[lo..hi] into  < v | == v | > v
    // return {lt, gt}: the first and last index of the == v block
}

void quickSort3(vector<long long>& a, int lo, int hi) {
    // pick v at random, partition3, sort the two outer blocks
}
```

Abhi har line nahi pata. Par dhaancha pehle se dono suraksha rakhta hai: pivot `quickSort3` ke **andar** chuna jaata hai (to hum use random bana sakte hain), aur `partition3` ek **block** lautata hai, ek akeli jagah nahi (to barabar items saath me khatam hote hain).

### Input ke baare me sawaal

- Kya numbers dohra sakte hain? **Haan**, poora bundle ek hi number ho sakta hai.
- Kya bundle pehle se sorted ho sakta hai? **Haan**, aur ulta bhi, aur pehle badhta phir ghatta bhi.
- Number kitna bada? **`10^9` tak**: 32-bit `int` me aa jaata hai.
- Kitne numbers? **`10^5` tak.**

### Tareeke ke baare me sawaal

- Kya koi bhi sahi sort maana jaata hai? **Haan**, output bas sorted list hai. Par fixed pivot ya two-way split wala quick sort time se bahar chala jaayega.
- Kya recursion ki ijaazat hai? **Haan**, par uski gehraai chhoti rehni chahiye. Bura quick sort `10^5` calls gehra ho sakta hai.
- Kya library sort chalega? **Haan.** Hum ye imaandaari se kehte hain. Par yahan kam se kam ek baar apna likho: tab samajh aata hai ki library tumhe kisse bachati hai.

### Output ke baare me sawaal

- Ek line, `n` numbers, beech me spaces.
- Ye kitna bada hai? 6 digits ke `10^5` numbers ke liye lagbhag 700 KB: line ek buffer me banao aur ek baar print karo.

> **Note:** "Sahi" output ke baare me hai. "Tez" **sabse bure** input ke baare me hai, average wale ke nahi. Judge apne inputs chunta hai, aur quick sort par sabse sasta hamla sabse aam data hai: wo data jo pehle se kram me hai.

Ab hum input aur output samajh gaye. Chalo hal dhoondhte hain.

## Hal tak pahuncho

Pehle kuch examples dekhte hain, lesson ke seedhe-saade quick sort ke saath: **pehla** item pivot, Lomuto split (`< pivot` baayen jaata hai).

```text
quickSortFirst on 1 2 3 4 5 6
call (0..5): pivot 1, 5 comparisons, nothing is smaller, pivot stays at 0
  call (0..-1): empty
  call (1..5): pivot 2, 4 comparisons, lands at 1
    call (2..5): pivot 3, 3 comparisons
      call (3..5): pivot 4, 2 comparisons
        call (4..5): pivot 5, 1 comparison
          call (5..5): one item
comparisons: 5 + 4 + 3 + 2 + 1 = 15 = 6 * 5 / 2, depth 6
```

**Kyun ye example?** Pehle item wale pivot ke liye sorted bundle **sabse bura** case hai. Pivot hamesha apni range ka sabse chhota item hai, to ek side hamesha khaali aur doosri side sirf ek item chhoti. Recursion tree ek seedhi line ban jaata hai.

```text
random pivot, two-way split, on 4 4 4 4 4
call (0..4): pivot 4, nothing is < 4, pivot lands at 0
  call (1..4): pivot 4, lands at 1
    call (2..4): pivot 4, lands at 2
      call (3..4): pivot 4, lands at 3
comparisons: 4 + 3 + 2 + 1 = 10 = 5 * 4 / 2
```

**Kyun ye example?** Random pivot tab madad nahi kar sakta jab **har** chunaav ek hi value ho. Two-way split saare barabar items ek taraf bhejta hai, to seedhi line laut aati hai.

```text
middle pivot, two-way split, on 1 3 5 7 9 8 6 4 2
call (0..8): the middle item is a[4] = 9, the largest
             all 8 other items are < 9: the right side is empty
```

**Kyun ye example?** Beech ka pivot sorted aur ulte bundles par perfect hai, kyunki sorted range ka beech uska median hai. Par jo bundle pehle badhe phir ghate, uska **sabse bada** item beech me hota hai. Pehla split jitna bura ho sakta hai utna bura hai, aur `10^5` sheets par humne napa ki ye hota hi rehta hai: lagbhag `2.5 · 10^9` comparisons aur 49921 calls gehra.

Ab pehla sample `5 1 4 1 5 9` lo aur use surakshit tareeke se sort karo. Index 0 se shuru karke, maano random pivot 4 hai. Three-way split deta hai:

```text
smaller: 1 1      equal: 4      bigger: 5 5 9
```

4 ab apni aakhri jagah par hai. `1 1` sort karo: maano pivot 1 hai; dono items barabar hain, dono bahar wale hisse khaali hain, ho gaya. `5 5 9` sort karo: maano pivot 5 hai; dono 5 barabar aur final hain, chhota hissa khaali hai, aur akela `9` sorted hai. Nateeja: `1 1 4 5 5 9`.

Kuch observations:

- **Ek split apni range par ek pass ka kharcha hai.** Kul kharcha (har level ke passes) guna (levels ki ginti) hai. Sab kuch is par nirbhar hai ki levels kitne hain.
- **Jo split ek side khaali chhode, wo ek level barbaad karta hai.** Agar ye har baar ho, to `n` levels hote hain: `O(n^2)` time aur stack ke `n` frames.
- **Fixed pivot niyam ek fixed nishana hai.** Pehla, aakhri aur beech, teeno ke liye aam inputs hain jo har split ko bura bana dete hain.
- **Barabar items ko apna block chahiye.** Warna koi bhi pivot chunaav hume nahi bacha sakta.

### Brute force

Aankh se check karne layak sabse seedha sahi sort insertion sort hai: har sheet lo aur use bade wale ke paar baayen khiskao.

```python
for i in range(1, n):
    x = a[i]
    j = i - 1
    while j >= 0 and a[j] > x:
        a[j + 1] = a[j]
        j -= 1
    a[j + 1] = x
```

Ye sahi aur chhota hai. Ulte bundle par har sheet bilkul aage tak khiskti hai, to ye `n(n − 1) / 2` moves karta hai: `10^5` sheets ke liye lagbhag `5 · 10^9`. Mazedaar baat: sorted bundle par ye **sabse tez** sort hai, har sheet par ek comparison. Har sort ka ek pasandeeda input aur ek sabse bura input hota hai. Hum insertion sort ko chhote tests ka referee rakhte hain.

Isse behtar kya hoga? Complexity ke dabbe:

- **`O(n log n)`**: merge sort (hamesha), heap sort (is stage me aage), quick sort (expected, random pivot ke saath).
- **`O(n)`**: counting sort, sirf tab jab numbers chhote hon. Yahan wo `10^9` tak jaate hain.
- **`O(n^2)`**: insertion sort, aur har wo quick sort jiske splits jaan-boojhkar bure banaye ja sakte hain.

### Optimal

Surakshit quick sort ko teen cheezen chahiye. Har ek ek hamle ka jawab hai.

**1. Random pivot bure kram ka jawab hai.** Pivot index `lo..hi` me se barabar sambhavna se chuno. Ab koi bura input nahi: sorted, ulte aur badhte-phir-ghatte bundles sab average me random jitna hi kharcha lete hain. Lesson ka tark: aadhe items "achhe" pivots hain (25% aur 75% jagahon ke beech), achha pivot range ko zyada se zyada 3/4 tak kaat deta hai, to har item average me `O(log n)` splits me hissa leta hai. Humne har shape ke liye `10^5` sheets par lagbhag `2 · 10^6` comparisons gine.

Theek `2 · 10^6` hi kyun? Ginne ka ek sundar tareeka hai. Items ko unke sorted kram se naam do, `x1 < x2 < ... < xn` (abhi ke liye maano sab alag). Do items `xi` aur `xj`, `i < j`, zyada se zyada ek baar compare hote hain, aur sirf tab jab dono ek hi range me hon aur unme se ek pivot ho. Wo tab tak saath rehte hain jab tak block `xi, x(i+1), ..., xj` me se pehla pivot na chuna jaaye. Agar wo pehla pivot `xi` ya `xj` hai, to wo compare hote hain; agar beech ka koi bhi hai, to wo alag ho jaate hain aur kabhi nahi milte. Random pivot ke saath block ke `j − i + 1` items me se har ek ke pehle hone ki sambhavna barabar hai, to

```text
chance that xi and xj are compared = 2 / (j - i + 1)
```

Ise saare pairs par jodo. Padosi (`j = i + 1`) pakka compare hote hain, door wale lagbhag kabhi nahi. Jod lagbhag `2 n ln n ≈ 1.39 n log2 n` hai: `n = 10^5` ke liye ye lagbhag `2.3 · 10^6` hai, hamare nape hue ke kareeb. Dhyaan do ki tark ko kya chahiye: bas itna ki pivot **maujooda range ke andar** random chuna jaaye. Input ka kram isme kahin aata hi nahi. "Koi bura input nahi" ka yahi sateek matlab hai.

**2. Three-way split kai barabar values ka jawab hai.** Teen pointers se `< v`, `== v`, `> v` me baanto. Ye niyam har step se pehle sach hai:

```text
a[lo..lt-1] < v     a[lt..i-1] == v     a[i..gt] not seen yet     a[gt+1..hi] > v
```

`a[i]` dekho:

- `v` se chhota: use `a[lt]` se swap karo, `lt` aur `i` aage badhao (chhota zone badhta hai, barabar zone ek jagah daayen khisakta hai);
- `v` se bada: use `a[gt]` se swap karo, `gt` peeche lao, aur `i` ko **mat** hilao, kyunki `gt` se aaya item dekha nahi gaya;
- `v` ke barabar: `i` aage badhao.

Jab `i` `gt` ke paar jaaye, barabar block `a[lt..gt]` apni aakhri jagah par hai, aur hum sirf `a[lo..lt-1]` aur `a[gt+1..hi]` sort karte hain. Sab-barabar bundle par pehla pass **sab kuch** barabar block me daal deta hai: `10^5` comparisons, aur sort khatam.

**3. Chhoti side me recurse karna stack ka jawab hai.** Split ke baad, dono bahar wale blocks me se **chhote** par `quickSort3` call karo, aur bade ko loop se sambhalo, `lo` ya `hi` khiska kar. Recursive call ko hamesha apne parent ki range ka zyada se zyada aadha milta hai, to gehraai zyada se zyada `log2(10^5) ≈ 17` hai, chahe random pivots bad-kismat hon. Bada block kabhi frame nahi leta.

Pseudocode:

```text
partition3(a, lo, hi, v):
    lt = lo, i = lo, gt = hi
    while i <= gt:
        if a[i] < v:   swap a[lt], a[i];  lt++, i++
        elif a[i] > v: swap a[i], a[gt];  gt--
        else:          i++
    return (lt, gt)

quickSort3(a, lo, hi):
    loop:
        if lo >= hi: return
        v = a[random index in lo..hi]
        (lt, gt) = partition3(a, lo, hi, v)
        if lt - lo < hi - gt:  quickSort3(a, lo, lt - 1);  lo = gt + 1
        else:                  quickSort3(a, gt + 1, hi);  hi = lt - 1
```

Passes se pehle dekho ki random pivot us sorted bundle ke saath kya karta hai jisne pehle item wale pivot ko maara tha. `1 2 3 4 5 6 7 8` lo. Maano random chunaav 5, phir 2, phir 7, phir 3 hain (koi aur chunaav bhi milti-julti tasveer deta hai):

```text
quickSort3(0..7)  pivot 5: smaller 1 2 3 4 (0..3), bigger 6 7 8 (5..7)
  smaller side is 5..7: recurse
  quickSort3(5..7)  pivot 7: smaller 6, bigger 8: both sides have one item, done
  loop on 0..3: pivot 2: smaller 1 (0..0), bigger 3 4 (2..3)
    smaller side is 0..0: one item, returns
  loop on 2..3: pivot 3: bigger 4 alone, done
comparisons: 8 + 3 + 4 + 2 = 17, deepest stack: 3 frames
```

Isi bundle par pehle item wale pivot ke 28 comparisons aur 8 frames se milao. Bundle nahi badla; sirf pivot ka niyam badla. 8 items par farak chhota hai, `10^5` items par ye `2 · 10^6` ke saamne `5 · 10^9` hai.

Chalo doosre sample `3 3 1 3 2 3 3` par `partition3` haath se chalate hain, `v = 3` ke saath, index 0 se shuru karke:

```text
start: lt = 0, i = 0, gt = 6        3 3 1 3 2 3 3
a[0] = 3 == v: i = 1                3 3 1 3 2 3 3
a[1] = 3 == v: i = 2                3 3 1 3 2 3 3
a[2] = 1 <  v: swap a[0], a[2]; lt = 1, i = 3     1 3 3 3 2 3 3
a[3] = 3 == v: i = 4                1 3 3 3 2 3 3
a[4] = 2 <  v: swap a[1], a[4]; lt = 2, i = 5     1 2 3 3 3 3 3
a[5] = 3 == v: i = 6                1 2 3 3 3 3 3
a[6] = 3 == v: i = 7                1 2 3 3 3 3 3
i > gt: stop. smaller 0..1, equal 2..6, bigger 7..6 (empty)
```

Ek pass me paanch 3 khatam ho gaye. Sirf `1 2` bacha hai: ek aur split. Ab isi bundle par two-way split se milao: har 3 ko apni alag call chahiye hoti.

Aur ye poore sort ke frames hain, calls neeche jaate aur wapas aate hue:

```text
quickSort3(0..6)   pivot 3: smaller 0..1 (2 items), equal 2..6, bigger 7..6 (0 items)
  the bigger block is the smaller side: quickSort3(7..6) returns at once
  loop: hi = lt - 1 = 1, the range 0..1 holds 1 2
  pivot 2 (say): smaller 0..0 (1 item), equal 1..1, bigger 2..1 (0 items)
  the bigger block is the smaller side again: quickSort3(2..1) returns at once
  loop: hi = 0, the range 0..0 has one item: return
```

Stack me kabhi do se zyada frames nahi the. Asli kaam do passes tha: 7 comparisons, phir 2.

Ab hamle sateek gino. `10^5` sheets par hamare naap ye hain, comparisons aur recursion ki sabse zyada gehraai:

```text
bundle      first pivot          middle, two-way      random, two-way      random, three-way
random      2.0 * 10^6, 36       2.0 * 10^6, 41       2.1 * 10^6, 43       2.1 * 10^6, 12
sorted      4999950000, 99999    1.5 * 10^6, 18       2.0 * 10^6, 37       2.0 * 10^6, 12
reversed    4.9 * 10^9, 97427    1.5 * 10^6, 22       2.0 * 10^6, 41       2.2 * 10^6, 11
organ       4.1 * 10^8, 16249    2.5 * 10^9, 49921    2.0 * 10^6, 45       2.3 * 10^6, 11
all equal   4999950000, 99999    4999950000, 99999    4999950000, 99999    100000, 2
two values  2.5 * 10^9, 50000    2.5 * 10^9, 50000    2.5 * 10^9, 50000    150000, 2
```

(Three-way wala column sirf chhoti side ke recursion frames ginta hai; baaki dono sides par recurse karte hain.)

Table ko column dar column padho, kyunki har column ek galat mod hai jo learner sach me leta hai.

**Pehla pivot.** Random sheets par theek hai aur sorted, ulte aur barabar bundles par mar jaata hai: `4999950000` comparisons, jo `n = 10^5` ke liye `n(n − 1) / 2` hai, aur 99999 nested calls. C++ me har frame chhota hai, to stack shayad jhel le, par `5 · 10^9` comparisons kai second lete hain. Doosre judges par Java ka default stack bahut pehle overflow ho jaata hai. Hamara C++ wrong solution dono me se koi bhi verdict paata hai, isliye wo FAIL marked hai. **Seekh: "pehla item" sabse predictable pivot hai, aur sorted data sabse aam data hai.**

**Beech ka pivot.** Ek mashhoor sudhaar, aur ye sorted aur ulte bundles ko sach me theek karta hai (1.5 million comparisons). Par ye abhi bhi fixed niyam hai. Organ-pipe bundle par beech wala item maximum hai, aur sab-barabar ya do-values wale bundles par split two-way hai. Hamara Java wrong solution organ aur sab-barabar sheets par time se bahar jaata hai. **Seekh: fixed niyam bure input ko kahin aur khiska deta hai; use hatata nahi.**

Do values wala case haath se, taaki chheelna dikhe. `1 2 1 2 1 2` lo, random pivot aur Lomuto split (`< pivot` baayen jaata hai) ke saath:

```text
call (0..5): pivot 2 (say). smaller: the three 1s. 2 lands at index 3
  call (0..2): 1 1 1, every pivot is 1, it lands at lo: peel, peel, done
  call (4..5): 2 2, pivot 2 lands at 4: peel, done
```

Jab range me sirf ek value bache, to two-way split har call me ek item chheelne ke siwa kuch nahi kar sakta. Har value ki `5 · 10^4` copies ke saath, ye lagbhag `1.25 · 10^9` comparisons ke do trikon hain.

**Random pivot two-way split ke saath.** Ye har **kram** jhel leta hai: sorted, ulti aur organ wali rows sab `2 · 10^6` ke paas hain. Aur phir sab-barabar wali row: phir se `4999950000`. Har call pivot ko `lo` par rakhti hai kyunki kuch chhota nahi, aur ek item chheelti hai. Do values baari-baari ho to aadha bura, phir bhi `2.5 · 10^9`. Hamara Python wrong solution un bundles par (aur ek bade "teen values" wale bundle par) TLE paata hai. **Seekh: randomness bure kram se bachati hai, buri values se nahi.**

**Random pivot three-way split ke saath.** Har row `2 · 10^6` ke paas ya kam hai, aur gehraai 12 par rehti hai. Sab-barabar ab **sabse achha** case hai: ek pass.

> **Note:** C++ ka `std::sort` ek introsort hai: quick sort jo recursion bahut gehra hone par heap sort par chala jaata hai, to uska sabse bura case `O(n log n)` hai. Java ka `Arrays.sort(int[])` dual-pivot quick sort hai jisme aisi suraksha hai jo aam shapes ko tez rakhti hai, par uske khilaaf bane khaas inputs maujood hain; `Integer[]` sort karna (merge par based sort) ya pehle shuffle karna unse bachata hai. Python ka `sorted` merge par based sort hai aur uska koi bura input nahi.

Gehraai apne aap me kyun maayne rakhti hai, time khatam hone se pehle bhi? Har call stack par ek frame rakhti hai: uske arguments, uske local variables aur wapas lautne ki jagah. `10^5` sorted sheets par seedha-saada quick sort ek saath 99999 frames rakhta hai. C++ me aam stack 8 MB hai, aur lagbhag 48 bytes ka chhota frame lagbhag `1.7 · 10^5` baar samaata hai, to ye shayad bach jaaye. Kai judges par Java ka default stack lagbhag `10^4` frames ke baad overflow ho jaata hai, to program time khatam hone se bahut pehle `StackOverflowError` se crash ho jaata hai. "Java ko bada stack do" wala sudhaar (kaam ko `new Thread(null, task, "main", 1 << 27)` me chalana) sirf samasya chhupata hai: sort abhi bhi quadratic hai. Asli sudhaar gehraai chhoti karna hai, aur chhoti side me recurse karna iski guarantee deta hai.

Ye anti tests tum khud kaise banaoge? Hamlawar ki tarah socho. Apna pivot niyam likho, phir poochho: "kaunsa input pivot ko har baar apni range ka sabse chhota ya sabse bada item banata hai?" "Pehle item" ke liye jawab koi bhi sorted input hai. "Beech ke item" ke liye sabse bada item beech me rakho, baar-baar: organ pipe pehle split ke liye yahi karta hai, aur uske baad ke splits bhi kamzor rehte hain. Kisi bhi two-way split ke liye jawab hai "kam values", pivot niyam kuch bhi ho. Phir in shapes ko sabse bade `n` par banao, apna code time karo, aur wo shapes rakho jo chot karein. Hamare `gen.py` ke modes aise hi chune gaye.

Hamara recursion kitna gehra hai? Pehle chhoti side ke saath, `10^5` items ke liye zyada se zyada lagbhag 17 frames, aur vyavahaar me 11 ya 12. Python reference in-place sort nahi karta; wo comprehensions se `less`, `equal` aur `more` lists banata hai aur `quick_sort3(less) + equal + quick_sort3(more)` lautata hai. `10^5` random items par uski gehraai lagbhag 40 hai, aur sab-barabar par 2.

## Code likho

Agar examples aur pseudocode ho gaye, to ye hissa aasaan hai. Likhne se pehle kuch sanity checks:

- Kya pivot `lo..hi` ke random index se li gayi ek **value** hai? Haan. (Hum value se compare karte hain, to pass ke dauraan item ke khisakne se farak nahi padta.)
- `partition3` me, `a[gt]` se swap ke baad kya `i` rukta hai? Haan.
- Kya loop `i > gt` par khatam hota hai, `i >= gt` par nahi? Haan: `gt` wala item bhi check hona chahiye.
- Kya barabar block dono recursive ranges se bahar hai? Haan: `lo..lt-1` aur `gt+1..hi`.
- Kya recursion **chhote** bahar wale block me jaata hai? Haan, `lt − lo` ko `hi − gt` se compare karo.
- Kya output ek buffer me banakar ek baar print hota hai? Haan.

[[code-tabs]]

Dekho surakshit version seedhe-saade version me kitna kam jodta hai: ek random index, pass me ek aur pointer, aur recursion ki side chunne ke liye ek comparison.

> **Note:** Python reference ek fixed seed, `random.Random(7)`, use karta hai taaki dry run har baar wahi pivots dikhaye. Tests pehle se likhe gaye the, to koi test us seed ko nishana nahi banata. Jis judge par doosre log tumhare jama kiye code ke khilaaf tests bana sakte hain, wahan clock se seed karo: fixed seed phir se ek fixed niyam hai.

## Jaancho aur seekho

Chalo pehle sample par code dekhte hain: har call apna pivot aur teen hisse dikhati hai, aur 0 ya 1 item wali calls turant lautti hain.

[[visual:quick-sort3-dry-run]]

### Time complexity kya hai?

Random pivot aur three-way split ke saath expected time complexity har input ke liye **`O(n log n)`** hai: `10^5` sheets ke liye lagbhag `2 · 10^6` comparisons. Kai barabar values ise sirf tez karti hain: `d` alag values ke saath ye `O(n log d)` hai, aur sab barabar hon to `O(n)`. Sabse bura case abhi bhi `O(n^2)` hai, par sirf bad-kismat random chunaavon ki lambi kataar se, jo `10^5` items ke liye tum kabhi nahi dekhoge.

```text
n          n(n - 1) / 2 (bad pivot)     about 1.4 n log2 n (random, three-way)
1000       499500                        about 14000
70000      about 2.45 * 10^9             about 1.6 * 10^6
100000     about 5 * 10^9                about 2.3 * 10^6
```

### Space complexity kya hai?

C++, Java, C aur JavaScript me sort in place hai: `O(1)` extra memory plus `O(log n)` stack frames, zyada se zyada lagbhag 17. Python version nayi lists banata hai, recursion ke har level par kul `O(n)`.

### Dilchasp observations

- Is samasya ka har wrong solution **sahi** hai. Bug sirf running time me hai, aur sirf kuch inputs par. Aisa bug chhote haath ke tests par kabhi nahi dikhta; sirf anti tests use dikhate hain.
- Bure inputs anokhe nahi: sorted data (ek hall ka bundle), ulta data (ulta rakha bundle), organ pipes (peeth se peeth do halls), barabar values (re-check bundle). Asli data kram se bhara hai.
- Randomness khatre ko **input** se **sikke ki uchhaal** par le aati hai. Judge bura input chun sakta hai; wo tumhare random numbers nahi chun sakta.
- Three-way split two-way split ke sabse bure case, sab barabar, ko apna sabse achha case bana deta hai.
- Chhoti side me recurse karna sort ko tez nahi karta. Ye **kisi bhi** pivots ke liye stack chhota rakhta hai. Raftaar aur gehraai alag samasyayen hain, alag sudhaaron ke saath.
- Yahi teen suraksha quickselect ko bhi bachati hain. Quickselect sirf ek side follow karta hai, to uske bure inputs wahi shapes hain, aur uske sudhaar bhi wahi: random pivot, three-way split, aur recursion ki jagah loop.
- Insertion sort sorted bundle par sabse tez sort hai aur ulte par sabse dheema. Koi sort har input par sabse achha nahi; achhe sort ka koi input bhayanak nahi hota.

### Aam galtiyan

- Fixed pivot: pehla, aakhri ya beech. Har ek ka ek aam input hai jo use `O(n^2)` bana deta hai.
- Random pivot two-way split ke saath: barabar ya do-values wale bundles par `O(n^2)`.
- `a[gt]` se swap ke baad `i` hilana: `gt` se aaya item kabhi check nahi hota, aur nateeja sorted nahi hota.
- `i <= gt` ki jagah `i < gt` tak loop: aakhri anadekha item chhoot jaata hai.
- Dono sides me recurse karna: expected gehraai theek hai, par bad-kismat run gehra ja sakta hai; pehle chhoti side ke saath nahi ja sakta.
- Dheeme print se number dar number print karna: `10^5` alag prints sort se zyada kharcha kar sakte hain.

Apne sort par bharosa karne se pehle, use khud anti shapes par chalao: `1 2 3 ... n`, `n ... 2 1`, organ pipe, sab barabar, aur baari-baari do values, `n = 10^5` ke saath, aur time karo. Phir kai chhote random bundles par uska output library sort se milao. Ye **stress test** theek wahi hai jo hidden tests karte hain.

### Edge cases jo hamare tests check karte hain

Ek sheet, ulti do sheets, do barabar sheets, numbers 0 aur `10^9`, chhote sorted, ulte, organ-pipe, sab-barabar aur do-values wale bundles, aur `10^5` sheets jo sorted, ulti, pehle badhti phir ghatti, sab barabar, baari-baari do values, lagbhag sorted, ek dohraaye badhte run se bani, aur teen values se bani hain. Badi wali par har wrong solution time se bahar jaata hai.

### Interview follow-ups

- "Kya quick sort ka sabse bura case `O(n log n)` bana sakte ho?" Haan: introsort. Gehraai gino, aur agar wo lagbhag `2 log2 n` paar kare, to us range ko heap sort par daal do. Ya "median of medians" se pivot chuno, jo guaranteed hai par vyavahaar me dheema.
- "Hamesha merge sort kyun nahi?" Merge sort hamesha `O(n log n)` hai par `O(n)` extra memory chahiye. Quick sort in place sort karta hai aur arrays par aksar tez hai kyunki wo memory kram se padhta hai.
- "Kya quick sort stable hai?" Nahi. Range ke aar-paar swap barabar items ka kram badal sakta hai. Jab barabar keys alag data le jaayen (naamon wali mark sheet), to stable sort use karo.
- "'Median of three' pivot wale quick sort par hamla kaise karoge?" Input ulta banao: tay karo ki niyam har step par kaunse items chunega aur unhe aise rakho ki har chunaav doosra sabse chhota ho. Aise jaane-maane tareeke maujood hain; isiliye fixed niyam kabhi poora surakshit nahi.
- "Tumhara data lagbhag sorted hai, kuch items jagah se bahar. Sabse tez kya hai?" Insertion sort: iska kharcha lagbhag `n` plus ulte kram wale pairs ki ginti hai, to mutthi bhar swaps lagbhag muft hain. Asli libraries (Python ka `sorted`, Java ka object sort) theek isi wajah se sorted runs dhoondhti hain. Hamara `nearly` test aisa hi bundle hai; random three-way quick sort use aam `2 · 10^6` comparisons me sambhal leta hai.
- "Ek baar shuffle karein, ya har baar random pivot chunein?" Dono same expected `O(n log n)` dete hain. Ek baar shuffle karne se sort me khud seedha pivot niyam rakh sakte ho.

**Seekh: quick sort utna hi surakshit hai jitna uska sabse bura input. Random pivot bure kram hatata hai, three-way split buri values hatata hai, aur chhoti side me recurse karna kuch bhi ho stack chhota rakhta hai. Anti tests isliye hain ki tum teeno ko mehsoos karo, ek-ek failure karke.**
