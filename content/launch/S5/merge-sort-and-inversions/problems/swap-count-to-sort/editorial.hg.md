## Samasya

**Students ki har line ke liye padosiyon ke kam se kam swaps dhoondho jo line ko sabse chhota aage karein, aur kam se kam swaps jo use sabse lamba aage karein. Barabar height ke students kabhi swap nahi hote.**

```text
Input        Output
2            2 1
3            2 3
3 1 2
4
2 2 1 3
```

`3 1 2` me sabse chhota aage ke liye 3 ko 1 aur 2 paar karne hain: 2 swaps. Sabse lamba aage ke liye sirf 2 ko 1 paar karna hai: 1 swap. `2 2 1 3` me sabse chhota aage ke liye 1 ko dono 2 paar karne hain (2 swaps), aur sabse lamba aage ke liye 3 ko 2, 2 aur 1 paar karne hain (3 swaps).

## Samasya samjho

Turant code par mat koodo. Agar pehle ek system se samasya samjhoge, to baad me galti kam hogi.

> **Note:** Interview me code likhne se pehle apne sawaal poochho. Yahan sawaal hain "ek chaal kya hai?", "barabar heights ka kya hota hai?" aur "kya dono drills sach me alag-alag hain?"

Chalo statement ko uske **key hisson** me todte hain:

- Students ki `t` alag-alag **lines** hain; har line ka apna jawab hai.
- Sirf ek chaal hai: **do padosiyon ka swap**.
- Hume **kam se kam** chaalein chahiye, chaalon ka koi ek kram nahi.
- **Do lakshya** hain: sabse chhota aage (kabhi neeche nahi) aur sabse lamba aage (kabhi upar nahi).
- **Barabar height** ke students **kabhi swap nahi hote**. Unke beech koi bhi kram dono lakshyon me theek hai.
- Ek jawab **`2^31 - 1` se bada** ho sakta hai.

Koi logic likhne se pehle, chalo us cheez ka dhaancha likh lete hain jise hum bharenge:

```cpp
long long countInversions(vector<int>& a, vector<int>& tmp, int lo, int hi) {
    // merge sort that returns the number of pairs i < j with a[i] > a[j]
}
// for each line:  up   = countInversions(copy of h)
//                 down = countInversions(something built from h)
```

Har line abhi nahi pata, aur doosri call hi khula sawaal hai. Par ye pata hai ki hume ek tez ginti wala function aur har line par do calls chahiye.

### Input ke baare me sawaal

- Kitni lines? **`10^4` tak.**
- Ek line kitni lambi? **`10^5` students tak, aur saari lines milakar zyada se zyada `10^5`.** To kul kaam jod se bandha hai, `t` guna sabse lambi line se nahi.
- Kya ek line me ek student ho sakta hai? **Haan.** Tab dono jawab 0 hain.
- Kya heights dohra sakti hain? **Haan**, aur yahin dono drills alag hoti hain.
- Heights kitni badi? **1 se `10^6` tak.** Unhe negate karne par bhi wo `int` me aati hain.

### Chaalon ke baare me sawaal

- Kya ek chaal kisi student ko door le ja sakti hai? **Nahi.** Har swap me student theek ek jagah hilta hai.
- Kya swaps print karne hain? **Nahi.** Sirf kitne.
- Kya dono drills ek hi line se shuru hoti hain? **Haan.** Har drill original line se naapi jaati hai, doosri drill ke nateeje se nahi.
- Kya kabhi aise swap ka fayda hai jab do padosi pehle se sahi kram me hon? **Nahi**, aur neeche ka saboot dikhata hai kyun: wo bas ek galat jodha jodta hai jise baad me phir theek karna padega.

### Output ke baare me sawaal

- Har line ke do numbers, kis kram me? **Pehle sabse chhota aage, phir sabse lamba aage.**
- Ek jawab kitna bada ho sakta hai? `10^5` alag heights ki ulti line ko `10^5 · 99999 / 2 = 4999950000` swaps chahiye. **Iske liye 64 bits chahiye.**
- Kya jawab 0 ho sakta hai? **Haan**: jab line pehle se us kram me ho, ya jab saari heights barabar hon.

> **Note:** "Barabar heights kabhi swap nahi hoti" doosra jawab badal deta hai. Agar ise bhoole, to tumhe ek formula milega jo alag-alag heights wale har test par chalega aur baaki par fail hoga. Hamesha jaancho ki koi niyam barabar items ke saath kya karta hai.

### Kai lines padhna

Input har line ko `n` aur phir `n` heights ki tarah deta hai. Hum sab kuch numbers ki ek dhaara ki tarah padhte hain aur ek position pointer se us par chalte hain: `n` padho, agle `n` numbers heights ki tarah lo, pointer ko unke aage le jao, `t` baar dohraao. Jawab ek output buffer me jaate hain jo aakhir me ek baar print hota hai. `10^4` tak lines ke saath, dheeme output channel se line-by-line print karna ginti se bhi zyada time le sakta hai, khaas kar Java aur Python me.

Har line alag hai: ek line ki koi cheez agli me use nahi hoti. To ek helper jo heights ka ek array le aur do jawab lautaye, khud se test karne ki sahi ikai hai.

Ab input aur output samajh aa gaye. Chalo hal dhoondhte hain.

## Hal tak pahuncho

Pehle kuch examples dekhte hain.

```text
3 1 2        ->  2 1
```

**Kyun ye example?** Sabse chhoti dilchasp line. Sabse chhota aage: 3 aur 1 swap karo (`1 3 2`), phir 3 aur 2 (`1 2 3`): 2 swaps. Sabse lamba aage: 1 aur 2 swap karo (`3 2 1`): 1 swap. Dono jawab alag hain, to dono drills ko sach me do gintiyan chahiye.

```text
4 4 4 4 4    ->  0 0
```

**Kyun ye example?** Saari heights barabar. Students ke `5 · 4 / 2 = 10` jode hain, aur un me se koi bhi kisi drill ke liye kram se bahar nahi. Ye "har jodha do me se ek drill ke liye galat hai" wale idea ko khatam karta hai.

```text
5 5 6        ->  0 2
```

**Kyun ye example?** Ek tie aur ek lambe student ka chhota mel. Sabse chhota aage: pehle se theek. Sabse lamba aage: 6 ko dono 5 paar karne hain: 2 swaps. 3 jodon me se 2 sabse lamba aage ke liye ginte hain aur 1 (dono 5) kisi ke liye nahi.

Haath se chalane ke liye hum pehla sample (`3 1 2` aur `2 2 1 3`) lenge.

Kuch observations:

- Students ke jodhe `i < j` ko **sabse chhota aage ke liye galat** kaho jab `h[i] > h[j]`. Lakshya line me **koi** galat jodha nahi.
- Positions `k` aur `k + 1` ke padosiyon ka swap **sirf usi ek jodhe** ka aapas ka kram badalta hai. Har doosra jodha apna kram rakhta hai, kyunki dono swap hue students baaki sab ke ek hi taraf rehte hain.
- To ek swap galat jodon ki ginti theek ek badalta hai: ek kam agar jodha galat tha, ek zyada agar wo sahi aur asmaan tha. (Barabar padosi kabhi swap nahi hote.)
- Hum `inv` galat jodon se shuru karte hain aur 0 tak pahunchna hai. Har swap zyada se zyada ek hatata hai. To hume **kam se kam `inv` swaps** chahiye.
- Bubble sort sirf galat padosiyon ko swap karta hai, to uska har swap theek ek galat jodha hatata hai, aur wo 0 par rukta hai. To **`inv` swaps kaafi hain**.

Chalo "sirf wahi ek jodha" wala daava ek line par dekhte hain. `5 9 2 7` lo aur positions 1 aur 2 ke padosiyon, 9 aur 2, ko swap karo. Line `5 2 9 7` ban jaati hai. Har jodha jaancho:

```text
pair     before (5 9 2 7)   after (5 2 9 7)
5, 9     right order        right order
5, 2     wrong              wrong
5, 7     right              right
9, 2     wrong              right   <- the swapped pair, fixed
9, 7     wrong              wrong
2, 7     right              right
```

Sirf jodha `9, 2` badla. 5 ab bhi dono swap hue students ke aage hai, aur 7 ab bhi dono ke peeche. Galat jode 3 se 2 hue: theek ek kam.

Sab milakar: sabse chhota aage ke liye kam se kam swaps theek inversion count hain, yaani aise jode `i < j` jinme `h[i] > h[j]`. Sabse lamba aage ke liye, wahi tark "galat" ka matlab `h[i] < h[j]` lekar deta hai: aise jode `i < j` jinme `h[i] < h[j]`.

Ab tak jo pata hai uska recap:

1. Sabse chhota aage ki keemat theek un jodon `i < j` ki ginti hai jinme `h[i] > h[j]`.
2. Sabse lamba aage ki keemat theek un jodon `i < j` ki ginti hai jinme `h[i] < h[j]`.
3. Barabar heights wale jode kisi drill me kuch nahi lete.

> **Note:** Ye do-taraf ka tark ("kam se kam" kyunki har chaal zyada se zyada ek theek karti hai, "kaafi" kyunki koi tareeka har baar theek ek theek karta hai) ye saabit karne ka aam tareeka hai ki chaalon ki koi ginti minimum hai. Iski shakal yaad rakho; ye phir kaam aayegi.

### Brute force

Kahani khud ek simulation sujhaati hai: bubble sort karke dekho, sach me padosi swap karo, aur gino.

```python
def bubble_swaps(h, wrong):
    h = h[:]
    swaps = 0
    for end in range(len(h) - 1, 0, -1):
        for k in range(end):
            if wrong(h[k], h[k + 1]):
                h[k], h[k + 1] = h[k + 1], h[k]
                swaps += 1
    return swaps

up = bubble_swaps(h, lambda x, y: x > y)
down = bubble_swaps(h, lambda x, y: x < y)
```

Upar ke observation se ye ginti theek jawab hai. Ye chhote tests ke liye hamara checker bhi hai. Par bubble sort lagbhag `n^2 / 2` comparisons karta hai. `10^5` students ki ek line ke liye ye har drill me `5 · 10^9` comparisons hain, kul `10^10`. C++ me bhi, lagbhag `10^9` saadhe steps per second par, ye kai seconds hain. Ek double loop jo bina swap kiye sirf jode gine, uski bhi wahi `n^2 / 2` wali dikkat hai.

Kitna time lagega? Ek line (do drills) ke simulation ke comparisons gino:

```text
n         comparisons, two drills   rough time in C++
1000      about 10^6                instant
10000     about 10^8                0.1 s
100000    about 10^10               10 s or more
```

`n` me har 10 guna, time me 100 guna. Seema 1 second hai.

Ab complexity ki jaanch.

- `O(n^2)`: simulation aur pair loops. `10^5` ke liye bahut dheema.
- `O(n log n)`: sorting. Pichhli do samasyaon ne theek isi time me merge sort se inversions gine.
- `O(n)`: comparisons se zyada kuch chahiye hoga; samasya me aisa kuch ishaara nahi.

To pehla jawab merge-sort inversion count hai. Asli sawaal **doosra** jawab hai.

**Ek galat raasta.** "Har jodha dono drills me se theek ek ke liye kram se bahar hai. To sabse lamba aage = saare jode minus sabse chhota aage = `n(n-1)/2 - up`." `3 1 2` par ye `3 - 2 = 1` deta hai, sahi. `2 2 1 3` par ye `6 - 2 = 4` deta hai, par jawab 3 hai. Do 2 ka jodha **kisi bhi** drill ke liye galat nahi. **Seekh: "har jodha ya ye ya wo" sirf alag-alag values ke liye sach hai. Ties ke saath jodon ki ek teesri kism hai, aur do kismon par bana formula galat hai.**

Galat raasta sudhaara ja sakta hai. Har jodha theek inme se ek hai: sabse chhota aage ke liye galat, sabse lamba aage ke liye galat, ya barabar. To:

```text
down = n(n-1)/2 - up - (number of equal pairs)
```

Barabar jode heights ko group karke gine ja sakte hain: jo height `c` baar aati hai wo `c(c-1)/2` barabar jode deti hai.

```python
from collections import Counter

equal = sum(c * (c - 1) // 2 for c in Counter(heights).values())
down = n * (n - 1) // 2 - up - equal
```

`2 2 1 3` par: height 2 do baar aati hai, to `equal = 1`, aur `down = 6 - 2 - 1 = 3`. Sahi. Ye chalta hai, aur accha jawab hai: ek merge sort ke upar `O(n)` extra. Isme ek aur idea (hashing chapter ka hash map) aur ek aur formula hai jo bilkul sahi hona chahiye. Ek aisa tareeka bhi hai jise kisi naye idea ki zaroorat nahi.

### Optimal

Dekho sabse lamba aage kya ginta hai: jode `i < j` jinme `h[i] < h[j]`. Dono taraf `-1` se guna karo, jo inequality ulat deta hai: `-h[i] > -h[j]`. To:

```text
pairs i < j with h[i] < h[j]   =   pairs i < j with (-h)[i] > (-h)[j]
                               =   inversions of the negated line -h
```

Negate karne ke baad barabar heights barabar hi rehti hain, to wo ab bhi nahi gini jaati. Ek hi function dono drills ka jawab deta hai:

- `up = countInversions(h)`;
- `down = countInversions(-h)`.

Yahan negate karna surakshit hai: heights zyada se zyada `10^6` hain, to `-h` aaraam se `int` me aata hai.

Ginti wala function pichhli samasya ka merge sort hai:

- **Base case:** `lo >= hi`, ek student, koi jodha nahi. 0 lautao.
- **Recursive case:** `mid = (lo + hi) / 2`; **leap of faith** se dono calls apne halves ke andar ke jode ginti hain aur unhe sort karti hain.
- **Combine:** merge. Tie left jaata hai (barabar heights kuch nahi leti). Jab ek right number `a[j]` liya jaaye jabki `a[i..mid]` abhi intezaar kar rahe hon, wo un sab se chhota hai, to `mid - i + 1` jodo.

```python
def count_inversions(a, tmp, lo, hi):
    if lo >= hi:
        return 0
    mid = (lo + hi) // 2
    inv = count_inversions(a, tmp, lo, mid) + count_inversions(a, tmp, mid + 1, hi)
    i, j, k = lo, mid + 1, lo
    while i <= mid and j <= hi:
        if a[i] <= a[j]:
            tmp[k] = a[i]
            i += 1
        else:
            tmp[k] = a[j]
            inv += mid - i + 1
            j += 1
        k += 1
    while i <= mid:
        tmp[k] = a[i]
        i += 1
        k += 1
    while j <= hi:
        tmp[k] = a[j]
        j += 1
        k += 1
    a[lo:hi + 1] = tmp[lo:hi + 1]
    return inv

up = count_inversions(heights[:], tmp, 0, n - 1)
neg = [-x for x in heights]
down = count_inversions(neg, tmp, 0, n - 1)
```

Kya ginti is par nirbhar hai ki merge sort line ko kaise todta hai? Nahi. Pichhli samasya ke jumps ki tarah nahi, inversion count line ki apni khasiyat hai: ye jode ginta hai, aur har jodha theek ek baar gina jaata hai, us ek merge me jahan uske do students pehli baar alag halves me milte hain. Koi bhi sahi split wahi number deta hai.

Do baatein: function **apna input sort karta hai**, to pehli call ko copy (`heights[:]`) milti hai aur doosri ko nayi list `neg`. Aur size `n` ka ek buffer `tmp` dono calls ka kaam karta hai, kyunki wo ek ke baad ek chalti hain.

Chalo ise pehli line, `3 1 2`, par haath se chalate hain.

```text
count_inversions(3 1 2)                 mid = 1
├── count_inversions(3 1)               mid = 0
│   ├── (3)  base case, 0
│   ├── (1)  base case, 0
│   merge [3] + [1]:  1 passes 3        +1   -> 1 3, returns 1
├── (2)  base case, 0
merge [1 3] + [2]:  1 <= 2 take 1; 3 > 2: 2 passes 3   +1   -> 1 2 3
returns 1 + 0 + 1 = 2                                   up = 2

count_inversions(-3 -1 -2)              mid = 1
├── count_inversions(-3 -1)
│   merge [-3] + [-1]:  -3 <= -1, no pass          returns 0
├── (-2)  base case, 0
merge [-3 -1] + [-2]:  take -3; -1 > -2: -2 passes -1   +1
returns 0 + 0 + 1 = 1                                   down = 1
```

Output `2 1`. Doosri line, `2 2 1 3`, sabse upar wale merge par (har half pehle se merge ho chuka hai):

```text
up:   halves [2 2] (0 inside) and [1 3] (0 inside)
      1 passes both waiting 2s: +2;  then 2, 2 <= 3        up = 2

down: negated -2 -2 -1 -3; halves [-2 -2] (0 inside) and [-3 -1] (1 inside: -3 passed -1)
      -3 passes both waiting -2s: +2;  then -2, -2 <= -1   down = 1 + 2 = 3
```

Ye raha `up` ka sabse upar wala merge step-by-step, har half ke index 0 se:

```text
L waiting   R[j]  compare        takes  adds
2 2         1     2 <= 1? no     1      2 (both 2s)
2 2         3     2 <= 3? yes    2      0
2           3     2 <= 3? yes    2      0
-           3     L empty        3      0
```

Output `2 3`, jaisa chahiye tha. Dekho dono 2 kisi bhi drill me koi ginti nahi dete: `up` me tie `2 <= 2` unhe apne half me kram me rakhta hai, aur `down` me tie `-2 <= -2` wahi karta hai.

Teesra example, `5 5 6`, merge ke andar tie ka niyam dikhata hai. Iska split `[5 5]` aur `[6]` hai.

```text
up:    [5] + [5]:   5 <= 5, tie goes left, adds 0
       [5 5] + [6]: 5 <= 6, 5 <= 6, adds 0             up = 0
down:  negated -5 -5 -6
       [-5] + [-5]: tie, adds 0
       [-5 -5] + [-6]: -6 passes both waiting -5s: +2   down = 2
```

Output `0 2`: dono 5 kabhi nahi ginte, aur aage pahunchne ke liye 6 ko dono ko paar karna hai.

Chalo "`inv` swaps kaafi hain" wala daava bhi `2 2 1 3` par sabse chhota aage karke jaanchte hain:

```text
2 2 1 3   swap positions 1 and 2 (2 > 1)   ->  2 1 2 3   swaps 1
2 1 2 3   swap positions 0 and 1 (2 > 1)   ->  1 2 2 3   swaps 2
```

Do swaps, inversion count ke barabar. Har swap ne theek ek galat jodha hataya.

**Doosra galat raasta: negate ki jagah ulatna.** Kuch log sochte hain "sabse lamba aage, sabse chhota aage ko peeche se padhna hai, to ulti line ke inversions gino". Ye asal me **sahi** hai: jode `p < q` jinme `h[p] < h[q]`, ulti line me jode `i < j` ban jaate hain jinme `r[i] > r[j]`. Ulatna aur negate karna dono chalte hain. Log galti tab karte hain jab **dono karte hain**: negate bhi aur ulat bhi. Do flips ek-doosre ko kaat dete hain, aur program do baar `up` print karta hai. **Seekh: har flip ek inequality ulatta hai; jaano kaunsa chahiye aur use ek baar lagao.**

**Teesra jaal: ginti ka type.** `10^5` alag heights ki ulti line ko `4999950000` swaps chahiye. 32-bit `int` me ye ghoom kar `704982704` ban jaata hai, ek bharosemand lagne wala par galat number. `n = 10^5` par random lines me bhi lagbhag `2.5 · 10^9` inversions hote hain, to ye bug bade random tests par bhi dikhta hai. **Seekh: jodon ki ginti `n^2` ki tarah badhti hai; use shuru se 64 bits do.**

> **Note:** `n` ka jod kyun bandha hai, har `n` akela kyun nahi? Kyunki kaam har line par `O(n log n)` hai. Jod zyada se zyada `10^5` hone par, kul kaam har drill me lagbhag `10^5 · 17` merge steps hai, `t` chahe jo ho. Jab "saare tests par `n` ka jod" dikhe, to har test ke liye allocate karo (ya sabse bade size ka ek buffer dobara use karo) aur tumhara kul kaam seema me rahega.

### Kitna gehra jaata hai?

Har call apna hissa aadha karti hai, to `10^5` students ki line lagbhag 17 frames ki chain banati hai, `10^5` ka `log2`, upar round karke. Ye har language ke liye chhota hai: C++ aur C me lagbhag `10^5` chhote frames ki jagah hai, aur Java ka default stack bhi hazaaron rakhta hai. Python ki default seema 1000 frames bhi kaafi hai, par reference aadat ke taur par use badhata hai. Pichhle chapters ki gehri recursions ki tarah yahan bade stack wale thread ki zaroorat nahi.

## Code likho

Agar examples aur plan ho gaye, to ye hissa aasan hai. Likhne se pehle kuch sanity checks:

- Kya merge ka tie niyam `a[i] <= a[j]` hai, taaki barabar heights kuch na jodein? Haan.
- Kya `mid - i + 1` sirf right number lene par juda hai? Haan.
- Kya `up` aur `down` 64-bit (`long long` / `long`) hain? Haan.
- Kya pehli call ko heights ki **copy** milti hai, kyunki function apna input sort karta hai? Haan. Doosri call ko naya negated array milta hai.
- Kya negation `-h[i]` `int` me surakshit hai? Haan, `h[i] ≤ 10^6`.
- Kya buffer `tmp` har line ke liye size `n` ka hai (ya ek bada buffer dobara use)? Haan.
- Kya output har test ke liye ek line me "up down" hai, isi kram me? Haan.

C me line seedhe do arrays me padhi jaati hai: `up[k] = h` aur `down[k] = -h`, aur wahi function dono par chalta hai.

[[code-tabs]]

Dekho ye hissa kitna chhota hai. Asli kaam sochne me tha.

## Jaancho aur seekho

Chalo code ko pehle sample par dekhte hain: har us right number ka ek frame jo intezaar karte left numbers ko paar karta hai, dono drills me, aur ek frame jab line ke dono jawab taiyaar hon.

[[visual:swap-count-dry-run]]

Frames ko kram se dekho. Line `3 1 2` ke liye pehle do frames sabse chhota aage ki ginti hain: 1, 3 ko paar karta hai, phir 2, 3 ko. Agla frame `-3 -1 -2` par sabse lamba aage ki ginti hai: sirf -2, -1 ko paar karta hai. Phir answer frame `2 1` dikhata hai. Doosri line wahi pattern dohraati hai. Dekho doosri call kabhi original heights nahi dekhti; wo sirf negated copy par kaam karti hai, aur sirf sign flip ek drill ko doosri me badal deta hai.

### Time complexity kya hai?

Har line par merge sort do baar chalta hai: har line `O(n log n)`. Saari lines par jodo, jahan `n` ka jod zyada se zyada `10^5` hai, to kul `O(N log N)` hai jahan `N`, `n` ka jod hai: lagbhag `2 · 1.7 · 10^6` merge steps. Time complexity `O(N log N)` hai, bubble simulation ke `O(N^2)` ke muqable, jo ek lambi line ke liye lagbhag `10^10` steps hai.

### Space complexity kya hai?

Copy, negated array aur buffer, har ek `n` numbers, aur stack lagbhag 17 frames: har line `O(n)` extra space.

### Dilchasp observations

- Har line ke liye `up + down + equal pairs = n(n-1)/2`. Isse kisi bhi test par apne output ki jaldi jaanch hoti hai: heights group karke barabar jode gino, aur teeno numbers jud ke milne chahiye.
- Alag-alag heights ke saath `up + down = n(n-1)/2` bilkul. Isiliye galat formula har us test par pass hota hai jahan koi height nahi dohraati.
- Negate karna "chhota" ko "bada" bana deta hai aur "barabar" ko "barabar" rakhta hai. Line ulatna is ginti ke liye wahi kaam karta hai. Dono "wahi code se doosri disha gino" ke auzaar hain.
- Kam se kam swaps ek hi rehte hain chahe tum kaunse swaps chuno, jab tak har swap ek galat padosi jodha theek kare. Bubble sort, insertion sort aur galat padosi jodhe ka koi bhi random chunaav, sab theek `inv` swaps use karte hain.
- `n` students ki line ke liye sabse bada mumkin `up` `n(n-1)/2` hai, jo sirf tab milta hai jab saari heights alag hon aur line sabse lamba aage ho. Tab `down = 0`. Ulti taraf bhi yahi sach hai.
- Insertion sort ke shifts ki ginti bhi inversion count ke barabar hai. Isiliye insertion sort lagbhag sorted input par tez hai: kam inversions, kam shifts.

### Teen sahi tareeke, saath-saath

```text
method                          time         extra idea needed
bubble simulation, twice        O(n^2)       none, but too slow
up, then total - up - equal     O(n log n)   counting equal pairs with a map
inversions of h and of -h       O(n log n)   none: one function, two calls
```

Teeno ek hi jawab print karte hain. Pehla checker hai, doosra interview me accha jawab hai agar tum barabar jode pakad lo, aur teesra sabse chhota code hai. Ek se zyada sahi tareeke jaanna kaam ka hai: agar do tareeke hazaaron random tests par sehmat hon, to dono ke sahi hone ki bahut sambhavna hai.

### Aam galtiyan

- `down = n(n-1)/2 - up`: barabar jodon ko sabse lamba aage ke liye galat ginta hai.
- `int` gintiyan: lambi ulti lines par ghoom jaati hain.
- Bubble sort ka simulation: sahi jawab, `O(n^2)` time.
- Doosri call ke liye doosra buffer banana: nuksaan nahi par zaroori bhi nahi. Har call `tmp[lo..hi]` ko padhne se pehle likhti hai, to ek `tmp` dono ka kaam karta hai.
- Ginti wale function ko ek hi array par do baar bulana: pehli call use sort kar deti hai, to doosri call sorted array dekhti hai aur jawab calls ke kram par nirbhar ho jaata hai.
- Negate **aur** ulatna: do flips kat jaate hain.
- Merge me `<=` ki jagah `<`: barabar heights swaps me gini jaati hain.

### Brute force se jaanch

Yahan bubble simulation sahi checker hai, kyunki wo bilkul wahi swaps karta hai jo statement batata hai. Bahut si chhoti lines banao (lambai 1 se 8) jinki heights chhoti range (1 se 3) se hon taaki barabar heights har jagah hon, dono programs chalao, aur compare karo. `n(n-1)/2 - up` formula lagbhag turant fail hota hai; double-flip bug pehli us line par fail hota hai jahan `up` aur `down` alag hon. Phir `10^5` alag heights ki ek ulti line banao aur jaancho ki jawab `4999950000 0` hai: ye 32-bit gintiyan pakadta hai.

### Bade tests kaise bane

Har galat idea ko apni tarah ka test chahiye. `n(n-1)/2 - up` formula sirf tab fail hota hai jab heights dohraayein, to ek bade test me `10^5` students ke liye sirf 5 alag heights hain: lagbhag har student ka kahin na kahin same height wala saathi hai. 32-bit ginti sirf tab fail hoti hai jab koi jawab `2147483647` paar kare, to ek bada test `10^5` alag heights ki ulti line hai. Bubble simulation sahi hai, to use sirf time se pakda ja sakta hai: har bade test me kam se kam `5 · 10^4` students ki ek line hai, jahan `n^2 / 2` comparisons seconds lete hain. Hazaar chhoti lines jaanchti hain ki program lines ke beech sab kuch reset karta hai.

### Edge cases jo hamare tests jaanchte hain

Ek student, har kram me ek jodha, ek barabar jodha, sabse lambi aur sabse chhoti heights, ek test me kai chhoti lines, sab barabar wali lines, pehle se kisi bhi kram wali lines, dono dishaon me lambe student ke bagal me barabar jode, ties ke saath zigzag, do sorted halves, aage ek lamba student, hazaar chhoti lines, sirf 3 ya 5 alag heights wali lines, aur `10^5` students ki akeli lines: random, ulti (sabse bada jawab) aur sorted.

### Interview follow-ups

- "Swaps ka ek sabse chhota kram bhi print karo." Bubble sort ek deta hai, par usme lagbhag `5 · 10^9` swaps ho sakte hain, to badi lines ke liye print karna namumkin hai; pehle seemayein poochho.
- "Kinhi bhi do students ke swaps, sirf padosiyon ke nahi." Tab jawab permutation ke cycles ke baare me hai, ek alag idea: `n` minus cycles ki ginti (barabar heights ka dhyan rakh kar).
- "Line ek gola hai." Tab koi fixed aage nahi, aur samasya bahut badal jaati hai. Code se pehle poochho ki gole ke liye "sorted" ka matlab kya hai.
- "Kuch students hilne se mana karte hain." Tab unhe koi paar nahi kar sakta, to line alag-alag tukdon me bant jaati hai. Pehle jaancho ki har tukde ko alag sort karne se poori line sahi banti hai; agar haan, to tukdon ki gintiyan jodo.
- "Heights koi bhi 32-bit integer ho sakti hain, `-2147483648` bhi." Tab us ek value ke liye `-h` overflow hota hai. Iski jagah **ulti** line ke inversions gino, ya 64-bit numbers me negate karo.
- "Sirf sabse lambe student ke swaps gino." Wo uske peeche chhote students ki ginti hai: har student ki ginti, jo do samasyaon aage hai.

**Reflection ek naye idea ko purane se jodta hai: padosi swaps ki kam se kam ginti inversion count hai kyunki har swap theek ek jodha theek karta hai, aur ek sign flip usi merge-sort counter ko bina doosra function likhe ulta kram naapne deta hai.**
