## Samasya

**Bus times ki 2 sorted lists di hain, route A ke liye `a[1..n]` aur route B ke liye `b[1..m]`. A ki ek bus aur B ki ek bus ke beech sabse chhota gap `|a[i] - b[j]|` print karo.**

```
Input:
4 4
30 95 180 260
60 150 170 300

Output:
10
```

180 wali A bus aur 170 wali B bus me sirf 10 seconds ka farak hai. Koi doosra pair isse kareeb nahi: agle sabse achhe pairs 30 aur 60, aur 150 aur 180 hain, dono 30 ki doori par.

## Samasya samjho

Turant code par mat koodo. Statement chhota hai, par uska har shabd hal badalta hai, to chalo use dheere padhte hain aur key hisse mark karte hain.

- **2 lists, har ek se 1.** Pair hamesha route A ki 1 bus aur route B ki 1 bus hai. Ek hi route ki 2 buses kabhi pair nahi banatin, chahe wo same second par aayen.
- **Dono lists pehle se sorted hain.** Ye ek tohfa hai. Hum iska use karenge.
- **Hum gap print karte hain, buses nahi.** Sirf number `|a[i] - b[j]|` maayne rakhta hai, to jab kai pairs barabar hon to chunne ko kuch nahi.
- **Gap ek absolute value hai.** Kaunsi bus pehle aati hai, isse fark nahi padta. A 180 par aur B 170 par 10 ka gap hai, wahi jo A 170 par aur B 180 par hota.
- **Jawab 0 ho sakta hai.** Jab A ki koi bus aur B ki koi bus same second par chowk pahunchti hain.

> **Note:** Interview me poochho "kya inputs sorted hain, aur kya main is par bharosa kar sakta hoon?" Sorted input sabse mazboot hint hai jo koi problem de sakta hai. Yahan statement haan kehta hai, to sorting muft hai aur pehle se ho chuki hai.

Hal ka dhaancha, hal jaane se pehle:

```
read n, m, a[1..n], b[1..m] -> find the smallest |a[i] - b[j]| -> print 1 number
```

### Input ke sawaal

- Har route me kitni buses? **1 se 10^5 tak.** Har list me kam se kam 1 bus hai, to hamesha ek pair hai.
- Times kitne bade? **0 se 10^9 tak.** 2 times ka farak zyada se zyada `10^9` hai, jo `int` me aata hai. Phir bhi hum C++ aur Java me unhe 64-bit variables me padhte hain, jiska koi kharcha nahi aur jo `a[i] - b[j]` ko surakshit rakhta hai.
- Kya times sorted hain? **Haan, sabse pehle se sabse baad tak.** Repeats allowed hain: `a[i] ≤ a[i + 1]`, `<` nahi.
- Kya 2 lists ki lambai alag ho sakti hai? **Haan.** `n = 5` aur `m = 1` theek hai. Jo hal A ki bus `i` ko B ki bus `i` se jodta hai wo pehle hi musibat me hai.

### Output ke sawaal

- Kya print hota hai? **1 integer, sabse chhota gap.**
- Range kya hai? **0 se 10^9 tak.** 0 jab 2 buses milti hain, `10^9` jab ek route ki akeli bus 0 par ho aur doosre ki akeli bus `10^9` par.

Ab task pata hai. Chalo hal dhoondhte hain.

## Hal tak pahuncho

Chalo kuch examples haath se hal karte hain.

**Example 1:** Sample 1, `a = 30 95 180 260`, `b = 60 150 170 300` → `10`.

**Kyun ye example?** 2 routes mile-jule hain: koi list poori doosri se pehle nahi. Best pair (180, 170) me B bus pehle hai, aur 170 wali B bus 180 ke baad ki pehli B bus nahi balki uske theek pehle wali hai. Dono taraf lambai bhi same hai, jo "same position" wale hal ko lalchaata hai.

**Example 2:** Sample 2, `a = 100 200`, `b = 50 200 400` → `0`.

**Kyun ye example?** 2 buses second 200 par milti hain. Jawab 0 hai, jitna chhota ho sakta hai, aur lists ki lambai alag hai.

**Example 3:** Sample 3, `a = 10 20 30`, `b = 1000` → `970`.

**Kyun ye example?** Route B ki 1 bus hai, A ki sabse baad. Us B bus ka best partner aakhri A bus hai. Ye check karta hai ki hal bahut jaldi na ruke ya galat ends compare na kare, aur ki wo tab bhi chale jab 1 list me akeli bus ho.

**Example 4:** `a = 10 20 30`, `b = 19 31` → `1`.

**Kyun ye example?** 20 wali bus ke route B me 2 padosi hain: 19 theek pehle aur 31 baad me. Kareeb wala 19 hai, pehle wala. Jo hal har bus se sirf "aage" dekhta hai wo ise chhod deta hai.

Chalo index 0 se shuru karte hain aur Example 1 haath se hal karte hain. Saada tareeka har A bus ko har B bus se compare karta hai:

- `a[0] = 30`: 60 ke saath → 30; 150 → 120; 170 → 140; 300 → 270. Ab tak best **30**.
- `a[1] = 95`: 60 ke saath → 35; 150 → 55; 170 → 75; 300 → 205. Best ab bhi **30**.
- `a[2] = 180`: 60 ke saath → 120; 150 → 30; 170 → **10**; 300 → 120. Best **10**.
- `a[3] = 260`: 60 ke saath → 200; 150 → 110; 170 → 90; 300 → 40. Best **10** rehta hai.

4 + 4 buses ke liye ye 16 comparisons hain. 95 ki row dekho: gaps 35, 55, 75, 205 jaate hain. Jab B 95 ke paar gaya, gaps sirf badhe. Aur 180 ke liye gaps gire, 120, 30, 10, phir B ke 180 paar karte hi 120 par uchhal gaye. Yahi pattern poora idea hai.

Observations:

- **Ek tay A bus ke liye, jaise `j` daayein chalta hai, gap pehle girta hai, phir badhta hai.** `a[i]` ka best B partner ya to `a[i]` par ya usse pehle ki aakhri B bus hai, ya us samay par ya uske baad ki pehli B bus. Baaki saari B buses badtar hain.
- **Jaise `i` daayein chalta hai, wo 2 padosi bhi sirf daayein chalte hain.** Baad wali A bus ke padosi bhi B me baad me hain.
- **To B me ek akela pointer A buses ke peeche chal sakta hai**, kabhi peeche laute bina. Aur symmetry se, A me ek pointer B buses ke peeche chal sakta hai.
- **Jawab kabhi kisi dekhe hue gap se bada nahi.** To hum ek running `best` rakh sakte hain aur use sirf ghata sakte hain.

### Brute force

Upar ka haath wala hal hi brute force hai:

```
best = infinity
for i = 0 .. n - 1:
    for j = 0 .. m - 1:
        best = min(best, |a[i] - b[j]|)
print best
```

Ye saaf sahi hai: ye har pair dekhta hai, to sabse kareeb wala chhoot nahi sakta. Ise lists ka sorted hona bhi nahi chahiye.

Ye kitna dheema hai? `n · m` comparisons. `n = m = 10^5` par ye `10^10` hain. Hamara C++ version bade tests par lagbhag 7 seconds leta hai, 1 second ki limit ke saamne. Chhote tests ke checker ke roop me theek, isse zyada nahi.

Barbaadi kahan hai? Ye sorting ko andekha karta hai. 95 ki row me gaps badhna shuru hone ke baad bhi ye 170 aur 300 se compare karta raha, aur 260 ko 60, 150 aur 170 se compare kiya jabki saaf tha ki sirf 300 umeedwaar hai. 16 me se zyaadatar comparisons kabhi jeet hi nahi sakte the.

### Optimal

Har list par 1 pointer rakho, `a` par `i` aur `b` par `j`, dono shuru me. Har step par:

1. `a[i]` aur `b[j]` compare karo aur `best` update karo.
2. **Pehle aane wali bus ka pointer khiskao**: agar `a[i] < b[j]`, to `i` khiskao; warna `j` khiskao.
3. Jab koi bhi pointer apni list ke ant se gir jaaye, ruk jao.

```
i = 0, j = 0, best = |a[0] - b[0]|
while i < n and j < m:
    best = min(best, |a[i] - b[j]|)
    if a[i] < b[j]: i += 1
    else: j += 1
print best
```

**Pehle aane wali bus khiskaana surakshit kyun hai?** Maano `a[i] < b[j]`. Har baad wali B bus `b[j']`, `j' > j`, ke liye `b[j'] ≥ b[j] > a[i]`, to `|a[i] - b[j']| = b[j'] - a[i] ≥ b[j] - a[i]`: wo `a[i]` se kam se kam utni door hai jitni `b[j]`. To `a[i]` ko B se aur kuch nahi milna: uska best bacha partner `b[j]` hai, aur humne abhi dono ko compare kiya. Pehle ki B buses, `j' < j`, thodi aur saavdhaani maangti hain, kyunki `a[i]` unme se kuch se kabhi nahi mila. Neeche ka invariant unhe sambhaalta hai.

**Invariant.** Har step se pehle, har pair `(i', j')` jisme `i' < i` ya `j' < j` ho, ya to pehle hi compare ho chuka hai, ya pehle compare hue kisi pair se behtar nahi. Jab hum `i` khiskaate hain kyunki `a[i] < b[j]`, to jo pairs hum chhodte hain wo hain saare `j' ≥ j` ke liye `(i, j')`, aur humne abhi dikhaya ki unme se har ek `(i, j)` se behtar nahi, jise humne isi step me compare kiya. Jab hum `j` khiskaate hain kyunki `b[j] ≤ a[i]`, to chhode gaye pairs hain `i' ≥ i` ke liye `(i', j)`, aur roles badalkar wahi tark batata hai ki har ek `(i, j)` se behtar nahi. To invariant har step ke baad bana rehta hai.

**1 list khatam hone par ruk kyun sakte hain?** Maano `i` `n` tak pahuncha. Ye tab hua jab humne `i` ko `a[n - 1]` ke paar khiskaaya, kyunki current `j` ke liye `a[n - 1] < b[j]` tha. Har abhi tak compare na hui B bus `j' ≥ j` wali `b[j']` hai, aur har ek ke liye `b[j'] ≥ b[j] > a[n - 1] ≥` har A time. To kisi bhi A bus `a[i']` ke liye `|a[i'] - b[j']| = b[j'] - a[i'] ≥ b[j] - a[n - 1]`, jo ek gap hai jo hum compare kar chuke. Bacha hua kuch nahi jeet sakta. Yahi baat tab bhi sahi hai jab `j` pehle `m` tak pahunche. **Yahan jaldi rukna bug nahi; ye bilkul sahi hai.** Ise check karna zaroori hai, kyunki "ek list khatam hote hi ruk jaana" merge ka classic bug hai: merge me doosri list ka baaki hissa phir bhi copy karna padta hai. Yahan baaki hissa jawab sudhaar nahi sakta, to copy karne ko kuch nahi.

Chalo Example 1 chalaate hain, `a = 30 95 180 260`, `b = 60 150 170 300`:

| step | a[i] | b[j] | gap | best | move |
|---|---|---|---|---|---|
| 1 | 30 | 60 | 30 | 30 | i (30 < 60) |
| 2 | 95 | 60 | 35 | 30 | j (60 ≤ 95) |
| 3 | 95 | 150 | 55 | 30 | i |
| 4 | 180 | 150 | 30 | 30 | j |
| 5 | 180 | 170 | 10 | 10 | j |
| 6 | 180 | 300 | 120 | 10 | i |
| 7 | 260 | 300 | 40 | 10 | i, A ends |

16 ki jagah 7 comparisons, aur jawab 10 hai. Step 7 ke baad `i = 4 = n`, to hum rukte hain; yahan koi B bus nahi bachi, par agar B me 300 ke baad aur buses hotin, to wo sab 260 se baad me hotin aur isliye aur door.

Example 4, `a = 10 20 30`, `b = 19 31`:

- `(10, 19)`: gap 9, best 9, `i` khiskao.
- `(20, 19)`: gap **1**, best 1, `j` khiskao (19 ≤ 20).
- `(20, 31)`: gap 11, `i` khiskao.
- `(30, 31)`: gap 1, `i` khiskao. A khatam.

Pair (20, 19) compare hua kyunki 19 ne A pointer ke apne paar jaane ka intezaar kiya. Yahi wo cheez hai jo "sirf aage dekho" wala hal chhod deta hai.

Example 2, `a = 100 200`, `b = 50 200 400`, ek milan aur alag lambai ki lists dikhata hai:

- `(100, 50)`: gap 50, best 50, `j` khiskao (50 ≤ 100).
- `(100, 200)`: gap 100, `i` khiskao (100 < 200).
- `(200, 200)`: gap **0**, best 0, `j` khiskao (barabar times `else` lete hain).
- `(200, 400)`: gap 200, `i` khiskao. A khatam.

Ek baar `best` 0 ho jaaye to wo phir kabhi nahi girta, to aakhri step bekaar par nuksaan-rahit hai.

Example 3, `a = 10 20 30`, `b = 1000`, rukne ka niyam doosri taraf se dikhata hai. `(10, 1000)` 990 deta hai aur `i` khiskaata hai; `(20, 1000)` 980 deta hai; `(30, 1000)` **970** deta hai aur `i` ko ant ke paar le jaata hai. Akeli B bus har A bus se mili, aur sabse kareeb wali, 30, se sabse aakhir me. Agar B ki 2000 par doosri bus hoti, to wo kabhi compare nahi hoti, aur isse fark nahi padta: wo har A bus se kam se kam 1970 door hai.

**Pehle ek galat raasta.** Lists ek hi din ke timetable jaisi dikhti hain, bus 1, bus 2, bus 3, to A ki bus `i` ko B ki bus `i` se compare karne ka mann karta hai. Example 1 par ye `|30 - 60| = 30`, `|95 - 150| = 55`, `|180 - 170| = 10`, `|260 - 300| = 40` deta hai, best 10, kismat se sahi. Example 3 par ye sirf 10 ko 1000 se compare karta hai aur 990 print karta hai. **Lekin ye galat jawab hai!** Jawab 970 hai. **Seekh: 2 alag lists me positions ka ek doosre se koi matlab nahi; sirf values compare ho sakti hain.**

**Ek doosra galat raasta.** "Har A bus ke liye uske samay par ya baad ki pehli B bus dhoondho" ek saaf 2-pointer loop lagta hai: `j` tab tak chalta hai jab tak `b[j] < a[i]`, phir `a[i]` ko `b[j]` se compare karo. Example 4 par 20 wali bus 19 ko chhod deti hai aur sirf 31 se compare hoti hai, gap 11, aur jawab 1 sirf isliye aata hai kyunki 30 aur 31 bhi 1 dete hain. Example 1 par ye 180 ko sirf 300 se compare karta hai, 150 aur 170 ko chhodkar, aur 30 print karta hai. **Lekin ye galat jawab hai!** Jawab 10 hai. **Seekh: sorted list me `x` ki sabse kareeb value 2 padosiyon me se ek hai, aakhri `≤ x` wali ya pehli `≥ x` wali. Dono check karo.** "Pehle aane wali bus khiskao" wala loop dono khud check karta hai, kyunki wo `a[i]` ko har us B bus se compare karta hai jise pointer raaste me paar karta hai.

**Ek teesra galat raasta.** Agar pehle aane wali bus khiskaana chalta hai, to baad wali kyun nahi? Example 1 par aazmao: `(30, 60)`, 30 pehle hai, par hum `j` ko 150 par khiskaate hain; `(30, 150)`, `j` ko 170 par; `(30, 170)`, `j` ko 300 par; `(30, 300)`, `j` khiskao, B khatam. Best 30. **Lekin ye galat jawab hai!** 170 wali bus 180 ke aane se pehle hi chali gayi. **Seekh: sirf wahi phenko jiska bekaar hona tumne saabit kiya hai. Pehle aane wali bus doosri list ki baad wali bus se milne ke baad bekaar hai; baad wali nahi.**

**Complexity ke dabbe.** Brute force `O(n · m)` hai. Behtar kya ho sakta hai? Binary search kar sakte hain: har A bus ke liye lower bound se B me uske 2 padosi dhoondho, `O(n log m)`. Ye bhi kaafi tez hai, aur achha jawab hai. Par dono lists sorted hain, to hum ek kadam aur behtar kar sakte hain: 2 pointers me se har ek sirf aage chalta hai, `i` zyada se zyada `n` baar aur `j` zyada se zyada `m` baar, to loop zyada se zyada `n + m - 1` baar chalta hai: `O(n + m)`. Isse behtar nahi ho sakta, kyunki input to padhna hi padega.

**Tulna ke liye binary search wala tareeka.** Har A bus ke liye, `b` me `lower_bound` pehli B bus `≥ a[i]` dhoondhta hai; usse pehle wali aakhri B bus `< a[i]` hai. `a[i]` ko dono se compare karo (jab wo hon) aur best rakho. C++ me ye `lower_bound(b.begin(), b.end(), a[i])` hai, Java me haath se likha binary search, kyunki `Arrays.binarySearch` koi bhi milta hua index lautata hai aur value na milne par saavdhaani maangta hai. Ye `O(n log m)` hai, yahan lagbhag `1.7 · 10^6` steps, aur ise `a` ka sorted hona bhi nahi chahiye. Jab dono lists sorted hon to 2-pointer walk saadgi me jeetta hai, aur yahi pattern ye chapter sikhata hai.

> **Note:** Ye loop merge sort ka merge step hai, ek badlaav ke saath: chhoti value ko output me likhne ki jagah ye use doosri se compare karta hai. Jab bhi kisi problem me "2 sorted lists" dikhe, pehle merge walk aazmao.

## Code likho

Loop chhota sa hai, to zyaadatar bugs details me chhupte hain. Pehle sanity checks:

- Kya `best` ek asli pair, `|a[0] - b[0]|`, se shuru hota hai, ya kisi bhi gap se badi value (`10^9` se zyada) se?
- Kya pointer khiskaane se pehle comparison hota hai?
- Kya condition `a[i] < b[j]` `i` ko, yaani chhoti value ko, khiskaati hai?
- Kya barabar times sirf 1 pointer khiskaate hain? (Koi bhi chalega; gap 0 pehle hi darj ho chuka.)
- Kya loop tab rukta hai jab koi bhi pointer apne ant tak pahunche, `i < n && j < m`?
- Kya input tezi se padha jaata hai? 2 · 10^5 numbers ke liye Java me buffered reading chahiye.

**C++.**

```cpp
int i = 0, j = 0;
long long best = llabs(a[0] - b[0]);
while (i < n && j < m) {
    best = min(best, llabs(a[i] - b[j]));
    if (a[i] < b[j]) i++;
    else j++;
}
cout << best << "\n";
```

`llabs` `long long` ka absolute value hai. `int` times ke saath `abs` bhi chal jaata, kyunki gap zyada se zyada `10^9` hai. Yahan `min` standard wala hai; hum apne kisi function ka naam `min` nahi rakhte.

**Java.**

```java
int i = 0, j = 0;
long best = Math.abs(a[0] - b[0]);
while (i < n && j < m) {
    best = Math.min(best, Math.abs(a[i] - b[j]));
    if (a[i] < b[j]) i++;
    else j++;
}
System.out.println(best);
```

`a` aur `b` `long[]` hain, to `Math.abs` aur `Math.min` apne `long` versions lete hain. Input me 2 · 10^5 tak numbers hain, to `In` class unhe `BufferedReader` aur `StringTokenizer` se padhti hai; itne numbers par `Scanner` kai guna dheema hoga.

**Barabar times.** Jab `a[i] == b[j]`, gap 0 hai aur `best` 0 ban jaata hai, jise kabhi haraaya nahi ja sakta. Agla kaunsa pointer khiske, isse fark nahi padta. Hamara code `j` khiskaata hai (`else` branch). Kuch log 0 milte hi jaldi return bhi kar dete hain; wo theek hai, par zaroori nahi.

**Input ke size ke baare me.** Sabse bade tests me har route par `10^5` buses hain, lagbhag 800 KB input. C++ `ios::sync_with_stdio(false)` aur `cin.tie(nullptr)` use karta hai, Java `In` class, aur output 1 number hai. Walk khud ek millisecond se bhi kaafi kam leta hai; har version me input padhna sabse dheema hissa hai.

**Ise brute force se jaancho.** Ek stress script jo 8 tak buses ki random sorted lists banata hai, times 0 se 20 tak, aur walk ko brute force se compare karta hai, upar ke har galat raaste ko kuch hi koshishon me pakad leta hai: chhote times kareebi pairs aur barabari ko aam banate hain, aur alag lambai ki chhoti lists "same index" idea ko turant tod deti hain. Jab walk aur brute force aise kuch hazaar tests par sahmat hon, to invariant wala tark haath ke saath machine se bhi jaancha ja chuka hai.

[[code-tabs]]

Saare 5 programs ek hi loop follow karte hain. C version `stdlib.h` ka `llabs` aur minimum ke liye saada `if` use karta hai. JavaScript version har number `Number` se padhta hai; `10^9` tak ke times JavaScript number me exact hain, to `Math.abs` aur `Math.min` exact jawab dete hain.

## Jaancho aur seekho

Chalo code ko Sample 1 par chalaate hain. Hum 2 pointers ko 2 timetables par chalte aur `best` ko 10 tak girte dekhte hain.

[[visual:smallest-gap-dry-run]]

7 comparisons, `best` 30, 30, 30, 30, 10, 10, 10 jaata hai, aur loop tab khatam hota hai jab route A khatam hota hai.

**Time complexity:** har step 1 pointer ko 1 aage khiskaata hai, `i` zyada se zyada `n` baar aur `j` zyada se zyada `m` baar, to zyada se zyada `n + m - 1` steps: `O(n + m)`. `n = m = 10^5` ke liye ye `2 · 10^5` se kam steps hain, brute force ke `10^10` ke saamne.

**Space complexity:** 2 lists store karne ke liye `O(n + m)`. Walk ko khud `O(1)` aur chahiye: 2 pointers aur `best`. Agar input stream hota, to hum 2 lists ko saath-saath padh sakte the aur har ek ki sirf current bus rakh sakte the.

Dilchasp observations:

- **Sorted list me `x` ki sabse kareeb value `x` ki padosi hai.** Ya aakhri value `≤ x` ya pehli value `≥ x`. Har 2-list "sabse kareeb" problem isi par khada hai.
- **Chhoti value khiskao.** Use yahan se aage ka apna best partner mil chuka; badi ko nahi.
- **Yahan 1 list khatam hone par rukna sahi hai.** Merge ke ulat, bacha hua hissa jawab sudhaar nahi sakta.
- **Sorted hona hi ise linear banata hai.** Unsorted lists par hum pehle sort karte, `O(n log n + m log m)`, aur phir chalte.
- **Invariant proof ko chhota banata hai.** Ye kehna ki har step se pehle kya sach hai, "har chhoda gaya pair kisi pehle compare hue pair se behtar nahi", ek dhundhle "theek lagta hai" ko 2 cases ki jaanch me badal deta hai: `i` khiskaana aur `j` khiskaana.
- **Yahi walk kai sawaalon ka jawab deta hai:** 2 lists ki common values, merge, `d` se kam gap wale pairs ki ginti.

Humne ise kaise jaancha:

- Brute force ne, saare pairs compare karke, har chhota test jaancha.
- Alag lambai ki lists, aur 1 route par 1 bus, "same index" wale hal ko pakadte hain.
- Wo tests jahan A bus ka best partner uske theek pehle wali B bus hai, "sirf agli B bus dekho" ko pakadte hain.
- Samples aur random tests badi value ka pointer khiskaane ko pakadte hain.
- Wo lists jahan poora A poore B se pehle hai, aur ulta bhi, rukne ka niyam dono taraf se jaanchti hain.
- `10^9` tak ke times, aur jawab `10^9`, range jaanchte hain.
- Har route par `10^5` buses `O(n · m)` loop ko pakadti hain.

Aam galtiyan:

- `a[i]` ko sirf `b[i]` se compare karna.
- Sirf agli B bus check karna, pichhli nahi.
- Baad wali bus ka pointer khiskaana.
- `best` ko 0 se shuru karna, taaki wo kabhi na badle.
- Java me 2 lists ko dheeme `Scanner` se padhna.

Is chapter ke related problems: `common-in-two-sorted` (wahi walk, dono lists ki common values print karta hai), `pair-difference-count` (1 list ke andar exact farak wale pairs gino) aur `three-shops-closest-prices` (wahi idea 3 lists ke saath).

Interview follow-ups:

- **Agar ye bhi print karna ho ki kaunsi buses?** Jab `best` sudhre, best pair ke `i` aur `j` rakho. Interviewer ke saath tay karo ki barabari par kaunsa pair print karna hai, jaise sabse pehla.
- **Agar lists sorted na hon?** Dono sort karo, `O(n log n + m log m)`, phir chalo. Ya sirf chhoti list sort karo aur lambi list ki har value ke liye usme binary search karo.
- **Agar 3 routes hon, aur tumhe 3 buses chahiye, har route se 1, jitni kareeb ho sakein?** 3 pointers rakho, 3 current values ka `max - min` napo, aur sabse chhoti value ka pointer khiskao. Ye usi niyam ka 3-list version hai.
- **Agar timetable aadhi raat par ghoom jaaye, taaki 23:59 aur 00:01 2 minute door hon?** Ek route ki pehli bus ko doosre ki aakhri bus se bhi aazmao, din ki lambai jodkar, kyunki sirf 2 ends hi ghoom sakte hain.
- **Agar tumhe `d` tak ke gap wale pairs ki ginti chahiye?** Har A bus ke liye `[a[i] - d, a[i] + d]` me B buses gino, `b` me 2 pointers ke saath jo dono sirf aage chalte hain: baayan pehli `b[j] ≥ a[i] - d` par, daayan aakhri `b[j] ≤ a[i] + d` ke theek baad. Har `i` ke liye unki doori jodo. Phir bhi `O(n + m)`, 64-bit ginti ke saath.
- **Agar bahut se sawaal hon "route B time `t` se kitna kareeb hai?"** `b` me `t` ko binary search karo aur uske 2 padosi check karo: har sawaal `O(log m)`.

**Revision card:** `i = j = 0`; har step par `best = min(best, |a[i] - b[j]|)`, phir chhoti value ka pointer khiskao; jab koi bhi list khatam ho, ruko (bacha hua aur door hai); `O(n + m)`.

**Jab 2 lists sorted hon, unhe saath-saath chalo aur hamesha chhoti value wali ungli khiskao: use wo best partner mil chuka jo use kabhi milega.**
