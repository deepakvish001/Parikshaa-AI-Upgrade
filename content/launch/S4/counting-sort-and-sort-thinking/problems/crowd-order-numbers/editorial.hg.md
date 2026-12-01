## Samasya

**`n` order slips ke item codes diye hain. Saare codes is order me print karo ki har code ki kitni slips hain (zyada slips pehle), aur barabar count par code khud (chhota pehle). Har code har slip ke liye ek baar print hota hai.**

```
Input:
8
4 7 4 2 7 9 4 2

Output:
4 4 4 2 2 7 7 9
```

Code 4 3 slips par hai, to uski 3 slips upar jaati hain. Codes 2 aur 7 me se har ek ki 2 slips hain, ek tie, to chhota code 2 pehle jaata hai. Code 9 ki 1 slip hai aur wo sabse neeche jaata hai.

## Samasya samjho

Turant code par mat koodo. Output ek sort jaisa dikhta hai, par ye ek aise number se sort hai jo **input me hai hi nahi**: har code ka count. To problem ke 2 hisse hain, aur unke naam rakh lena faayde ka hai.

- **Hissa 1, ginti:** har alag code ke liye, kitni slips use le jaati hain. Ye counts koi nahi deta. Hume khud banane hain.
- **Hissa 2, order:** alag codes ko 2 keys se order karo. Pehli key count hai, **bade se chhote**. Doosri key, jo sirf tie par use hoti hai, code hai, **chhote se bade**.
- **Hissa 3, printing:** har code utni baar print hota hai jitna uska count, to output me theek `n` numbers hain, har slip ka ek.

Ye raha Sample 1 ek count table me:

| code | 2 | 4 | 7 | 9 |
|---|---|---|---|---|
| slips | 2 | 3 | 2 | 1 |

Count se bade se chhote sort karo: 4 (3 slips), phir 2 aur 7 (har ek ki 2 slips), phir 9 (1 slip). 2 aur 7 ka tie code se toot-ta hai, to 2 7 se pehle aata hai.

**Mary ko ye order kyun chahiye?** Upar ka stack ek nazar me batata hai ki sabse zyada kya bika, aur kitna: pehla block sabse busy item hai, aur uski oonchai uska count hai. Har slip rakhne se, sirf har item ki 1 line nahi, stack ko abhi bhi cash box se slip-dar-slip milaaya ja sakta hai. Tie ka niyam ek jaisi bikri par har din stack ek jaisa rakhta hai, to ek hi slips jamaane wale 2 log ek hi dher banate hain.

**Dhyan do ki 2 keys ulti dishaon me jaati hain.** Count bade se chhote sort hota hai aur code chhote se bade. Zyaadatar hal yahi detail galat karte hain, aur isi wajah se seedha "descending sort" kaafi nahi.

> **Note:** Interview me code likhne se pehle poora order 1 vaakya me bolo: "count descending, phir value ascending, har value count baar repeat". Phir poochho ki kya values numbers ki tarah compare hoti hain. Yahan hoti hain, to 9 10 se pehle aata hai.

Hal ka dhaancha, hal jaane se pehle:

```
read n and a[1..n] -> count every code -> order the codes by (count desc, code asc) -> print each code count times
```

### Input ke sawaal

- Kitni slips? **1 se 2 · 10^5 tak.**
- Code kitna bada? **1 se 10^9 tak.** To code se indexed count array namumkin hai: use `10^9` cells chahiye honge.
- Kya slips kisi order me hain? **Nahi,** wo usi order me aati hain jisme orders aaye.
- Kya code repeat ho sakta hai? **Haan.** Yahi to poori baat hai.

### Output ke sawaal

- Kitne numbers? **Theek `n`,** input jitne, 1 line me.
- Kya 1 code ki slips saath rehti hain? **Haan,** uski saari slips 1 block me khadi hoti hain.
- Agar saare codes alag hon? **Har count 1 hai,** to codes badhte order me nikalte hain.
- Agar saare codes same hon? **Output input hi hai,** us code ki `n` copies.
- Kya output unique hai? **Haan.** 2 keys alag codes ke har pair ka order tay karti hain.

Ab task pata hai. Chalo hal dhoondhte hain.

## Hal tak pahuncho

Chalo kuch examples haath se karte hain.

**Example 1:** Sample 1, `4 7 4 2 7 9 4 2` → `4 4 4 2 2 7 7 9`.

**Kyun ye example?** Isme ek saaf vijeta hai (4, 3 slips ke saath), 2 codes ke beech ek tie (2 aur 7), aur ek code jiski akeli slip hai. Input order mila-jula hai, to 1 code ki slips shuru me saath nahi hain.

**Example 2:** `10 9 10 9 100 3` → `9 9 10 10 3 100`.

**Kyun ye example?** Isme 2 ties hain, aur dono alag lambai ke codes ke beech. Numbers ki tarah 9 10 se chhota hai aur 3 100 se chhota hai. Text ki tarah `"10"` `"9"` se pehle aata hai aur `"100"` `"3"` se pehle, kyunki text pehle character se compare hota hai. Jo hal codes ko kabhi numbers nahi banata wo yahan fail hota hai.

**Example 3:** `1 2 2 3 3 3` → `3 3 3 2 2 1`.

**Kyun ye example?** Zyada aane wala code bada bhi hai, to jawab seedhe sorted order ka ulta hai. Jo hal sirf code se sort karta hai, ya bhool jaata hai ki kaunsi key pehle aati hai, wo pakda jaata hai.

**Example 4:** `5` → `5`.

**Kyun ye example?** Sabse chhota case: 1 slip, 1 code, count 1. Jo loops "agli slip" dekhte hain unhe ant ke bahar nahi bhaagna chahiye.

Chalo index 0 se shuru karte hain aur Example 1 haath se karte hain. Pehle counts. Slips par chalo aur tally rakho:

- slip 1, code 4: tally 4 → 1.
- slip 2, code 7: tally 7 → 1.
- slip 3, code 4: tally 4 → 2.
- slip 4, code 2: tally 2 → 1.
- slip 5, code 7: tally 7 → 2.
- slip 6, code 9: tally 9 → 1.
- slip 7, code 4: tally 4 → 3.
- slip 8, code 2: tally 2 → 2.

To groups `(code 4, 3 slips)`, `(code 7, 2)`, `(code 2, 2)`, `(code 9, 1)` hain. Unhe order karo: sabse bada count pehle, 4. Phir 2 slips par 7 aur 2 ke beech tie: chhota code, 2, phir 7. Phir 9. Har code ko uske count jitni baar print karo: `4 4 4 2 2 7 7 9`.

Observations:

- **Counts pehli key hain, to kisi bhi order se pehle unka hona zaroori hai.** Ginti ek alag kadam hai.
- **Sirf alag codes ko order karna hai.** Agar `g` alag codes hain, to doosra kadam `g` groups sort karta hai, `n` slips nahi. `g` `n` jitna bada (sab alag) ya 1 jitna chhota ho sakta hai.
- **Haath ki tally ek frequency table hai.** Code me ye code se count tak ka hash map ho sakta hai, ya kuch aur bhi aasan, jaisa hum dekhenge.
- **Printing bas har group ko phailaana hai.** Ek group `(code, count)` code ki `count` copies ban jaata hai.

**Pehle ek galat raasta.** Slips ko code se sort karke print karne ka man karta hai: `2 2 4 4 4 7 7 9`. 1 code ki saari slips saath aa jaati hain, jo grouping jaisa dikhta hai. **Lekin ye galat jawab hai!** Jawab 4 ki 3 slips se shuru hota hai, 2 ki 2 slips se nahi. Code se sort karna groups ko code order me rakhta hai; problem unhe count order me chahti hai. **Seekh: grouping aur ordering 2 alag kaam hain. Value se sort barabar values ko group karta hai, par groups ka order us key se aana chahiye jo problem poochhti hai.**

Phir bhi, us galat raaste me kuch kaam ka hai. `2 2 4 4 4 7 7 9` ko phir dekho: barabar codes ek doosre ke bagal me **runs** me khade hain. Har run ki lambai us code ka count hai. To codes sort karna unhe ginne ka ek tareeka hai, bina kisi hash map ke.

### Brute force

Sabse seedha sahi idea definition ke peeche seedha chalta hai. Har slip ke liye, saari slips scan karke gino ki kitni slips ka code same hai. Phir slips ko pair `(-count, code)` se sort karo:

```
for each slip i:
    cnt[i] = number of slips j with a[j] == a[i]
sort the slips by (-cnt[i], a[i])
print the codes in that order
```

`-cnt[i]` kyun? Pair sort karna chhote pehle hisse pehle rakhta hai. 3 ka count -3 ban jaata hai, jo -2 se chhota hai, to 3 slips wala code 2 wale se pehle aata hai. Isse "count bade se chhote" ek aam badhte sort me badal jaata hai, jabki code, doosra hissa, badhta hi rehta hai. Ek hi code ki slips ka pair same hai, to wo ek doosre ke bagal me aa jaati hain.

Ye saaf sahi hai. Ye kitna dheema hai? Ginti `n` slips me se har ek ke liye `n` steps karti hai: `n²` steps. `n = 2 · 10^5` par ye `4 · 10^10` comparisons hain. Hamare tests me C++ version 1 second ki limit ke against 16 seconds se zyada chalta hai. Chhote tests ke liye ye achha checker hai.

Barbaadi kahan hai? Code 4 ki har slip 4s ko phir se shuru se ginti hai. Ek code ka count sirf ek baar nikalna hai, aur codes sort karna runs par 1 pass me saare counts nikaal deta hai.

### Optimal

Ginne ke liye ek baar sort karo, phir groups sort karo.

**Step 1: codes sort karo.** Ab barabar codes runs me khade hain.

**Step 2: runs ko groups me kaato.** Sorted list par 2 indexes se chalo. `i` wahan hai jahan run shuru hota hai. Jab tak `a[j] == a[i]`, `j` aage badhao. Run `a[i..j - 1]` hai, uska count `j - i` hai, aur uska code `a[i]`. Group save karo, phir `i = j` karo aur dohraao.

**Step 3: groups sort karo.** Count bade se chhote, aur barabar count par code chhote se bade. Har group ko `(-count, code)` ki tarah rakho aur default pair order theek yahi karta hai.

**Step 4: print karo.** Order me har group ke liye uska code `count` baar print karo.

Chalo Example 1 chalate hain. Sorted: `2 2 4 4 4 7 7 9`.

| run | indexes | code | count | aise rakha |
|---|---|---|---|---|
| 1 | 0..1 | 2 | 2 | (-2, 2) |
| 2 | 2..4 | 4 | 3 | (-3, 4) |
| 3 | 5..6 | 7 | 2 | (-2, 7) |
| 4 | 7..7 | 9 | 1 | (-1, 9) |

Rakhe hue pairs sort karne par: `(-3, 4) (-2, 2) (-2, 7) (-1, 9)`. Print: 4 teen baar, 2 do baar, 7 do baar, 9 ek baar: `4 4 4 2 2 7 7 9`.

Aur Example 2, `10 9 10 9 100 3`. Numbers ki tarah sorted: `3 9 9 10 10 100`. Runs: `(-1, 3) (-2, 9) (-2, 10) (-1, 100)`. Sorted: `(-2, 9) (-2, 10) (-1, 3) (-1, 100)`. Print: `9 9 10 10 3 100`. Pair ke andar code number ki tarah compare hota hai, to 9 bina extra dhyan ke 10 se pehle hai.

**Hash map ki jagah ginne ke liye sort kyun?** Dono chalte hain. Hash map (C++ me `unordered_map`, Java me `HashMap`, Python me `dict`) average `O(n)` me ginta hai, aur phir bhi tumhe `g` groups sort karne hain. Pehle codes sort karna `O(n log n)` leta hai, worst case me group sort jitna hi, to dono tarah total `O(n log n)` hai. Yahan sorting ke 2 chhote faayde hain: ise koi extra structure nahi chahiye, aur iska running time is par nahi tika ki hash function codes ko kitna achha failaata hai. Ye is chapter ka idea bhi hai: sort ke baad barabar values neighbours hoti hain, aur repeats ke bahut se sawaal runs par chalna ban jaate hain.

**Teesra tareeka, 2 sorts aur stability ke saath.** 2 keys se sort ki ek classic trick hai: pehle **doosri** key se sort karo, phir **pehli** key se **stable** sort karo. Stable sort barabar pehli key wale items me pehle ka order rakhta hai, to doosri key tie-break ki tarah bach jaati hai. Yahan iska matlab: slips ko code se sort karo, phir unhe count bade se chhote stable-sort karo (har slip ko uske code ka count chahiye, jo runs dete hain). Barabar count wali slips apna code order rakhti hain, to tie par chhota code pehle rehta hai, aur ek code ki slips saath rehti hain. Python ka `sorted` aur C++ ka `stable_sort` stable hain. Ye chalta hai aur jaanna achha hai, kyunki spreadsheets aur databases kai columns se theek isi tarah sort karte hain. Par ye `n` slips do baar sort karta hai, jabki group tareeka `n` codes ek baar aur doosri baar sirf `g` groups sort karta hai, aur ye ek stability ke vaade par tika hai jo khona aasan hai. Hum groups use karte hain.

**C++.**

```cpp
sort(a.begin(), a.end());
vector<pair<int, long long>> groups;   // (-count, code)
int i = 0;
while (i < n) {
    int j = i;
    while (j < n && a[j] == a[i]) j++;
    groups.push_back({-(j - i), a[i]});
    i = j;
}
sort(groups.begin(), groups.end());
for (auto &g : groups) {
    int c = -g.first;
    // print g.second, c times
}
```

Andar ka `while` `j` ko 1 run par chalata hai, aur phir `i = j` agle run par koodta hai. Har index ko `j` ek baar dekhta hai, to poora chalna `O(n)` hai, chahe 2 loops hon.

**Java.**

```java
Arrays.sort(a);
final long B = 1000000001L;
long[] groups = new long[n];
int g = 0, i = 0;
while (i < n) {
    int j = i;
    while (j < n && a[j] == a[i]) j++;
    groups[g++] = (long) (n - (j - i)) * B + a[i];
    i = j;
}
long[] sortedGroups = Arrays.copyOf(groups, g);
Arrays.sort(sortedGroups);
for (long code : sortedGroups) {
    int c = n - (int) (code / B);
    long v = code % B;
    // print v, c times
}
```

Java me koi fast pair type nahi, to har group 1 `long` me pack hota hai: `(n - count) * B + code`, jahan `B = 10^9 + 1`, kisi bhi code se bada. Bada count chhota `n - count` deta hai, to wo pehle sort hota hai. Barabar count par code wala hissa faisla karta hai, chhota pehle. Count `n - code / B` se aur code `code % B` se wapas aata hai. Sabse badi value lagbhag `2 · 10^5 · 10^9 = 2 · 10^14` hai, jo `long` me aati hai par `int` me nahi, to `long` ka cast multiplication se pehle aana chahiye.

> **Note:** "Jo key descending chahiye use negate karo" mili-juli dishaon ki standard trick hai. C++ me `-count` rakho; Java me `n - count` pack karo; Python me `key=lambda g: (-g[0], g[1])` se sort karo. `b.count - a.count` lautaane wala comparator likhna bhi chalta hai, par galat wala ulat dena aasan hai, aur keys ki lambi chain me negation padhna aasan hai.

**Doosra galat raasta.** Koi comparator "count descending" likhta hai aur phir aadat se poora pair descending sort kar deta hai: Java me `count * B + code` sort karke array ko ant se chalta hai. Example 1 par ye `4 4 4 7 7 2 2 9` print karta hai. **Lekin ye galat jawab hai!** 2 aur 7 ke tie par bada code pehle aaya. Sorted list ulatna **har** key ulat deta hai, sirf pehli nahi. **Seekh: jab keys alag dishaon me jaayein, to har key ki disha saaf likho. Ant me ulatna tabhi sahi hai jab har key ulatni ho.**

**Ye sahi kyun hai?** Step 1 ke baad har code ki slips theek 1 run banati hain, to step 2 har alag code ka theek 1 group uske sahi count ke saath banata hai. Step 3 groups ko `(-count, code)` se order karta hai, jo theek "count bade se chhote, phir code chhote se bade" hai, aur kinhi 2 groups ka code same nahi, to order poori tarah tay hai. Step 4 har code `count` baar print karta hai, to har slip ek baar aati hai.

**Complexity ke dabbe.** Brute force `O(n²)` hai. Codes sort karna `O(n log n)`, runs par chalna `O(n)`, `g ≤ n` groups sort karna `O(g log g)`, aur printing `O(n)`. Kya ye `O(n)` ho sakta hai? Counts ke liye hash map aur phir groups ka count se counting sort (counts zyada se zyada `n` hain, chhoti range) ke saath, haan, average me. Ise follow-ups me dekhte hain. Code se hi indexed count array nahi chalega, kyunki codes `10^9` tak jaate hain.

## Code likho

Agar upar ki run table saaf hai, to code chhota hai. Pehle sanity checks:

- Kya runs kaatne se pehle list **numbers ki tarah** sort hui?
- Kya run loop `j < n` par rukta hai, taaki aakhri run save ho?
- Kya har group ka count `j - i` aur code `a[i]` hai?
- Kya group sort bada count pehle aur, tie par, chhota code pehle rakhta hai?
- Kya har code `count` baar print hota hai, taaki output me `n` numbers hon?
- Java me, kya `(long) (n - count) * B + code` `long` me nikalta hai?

**Input aur output size ke baare me.** Sabse bade tests me input me `2 · 10^5` codes aur output me wahi `2 · 10^5` hain, har taraf lagbhag 800 KB. C++ `ios::sync_with_stdio(false)` aur `cin.tie(nullptr)` use karta hai, aur output 1 `string` me banata hai. Java chhoti `In` class se padhta hai (ek `BufferedReader` aur ek `StringTokenizer`) aur line `StringBuilder` me banata hai. C++ me har group ke liye code ko `to_string` se ek baar text banana aur phir `count` baar jodna kaam bachata hai jab code bahut baar repeat ho.

**Brute force ke against test karo.** Brute force scan karke ginta hai aur saaf sahi hai. 1 se 3 tak ke codes wali 10 tak slips ki random lists me bahut ties hote hain, aur 9 aur 10 jaise 1-digit aur 2-digit codes milaane wali lists number comparison check karti hain. Aise inputs par dono outputs compare karne wala loop ulta tie ya bhoola repeat kuch hi koshishon me pakad leta hai.

[[code-tabs]]

C++ aur Java code ek hi steps follow karte hain: sort, runs kaato, groups sort karo, print. Python reference codes ko integers ki tarah sort karta hai aur groups ko key `(-count, code)` se sort karta hai. C version groups ko Java ki tarah pack karta hai aur `qsort` se sort karta hai. JavaScript codes ko `Float64Array` me sort karta hai, jiska sort numeric hai, plain array sort ke ulat, jo default se text compare karta hai.

## Jaancho aur seekho

Chalo code ko Sample 1 par chalate hain. Hum sorted codes ko runs me bantte dekhte hain, aur phir groups ko order me stack par jaate.

[[visual:canteen-slips-dry-run]]

Sorted list `2 2 4 4 4 7 7 9` 4 runs deti hai. Group sort ke baad 3 slips wala code 4 pehle jaata hai, phir har ek 2 slips wale 2 aur 7, phir 9. Stack `4 4 4 2 2 7 7 9` hai.

**Time complexity:** 2 sorts ke liye `O(n log n)`, plus runs par chalne aur printing ke liye `O(n)`. `n = 2 · 10^5` ke liye ye kuch million steps hain, brute force ke `4 · 10^10` ke against.

**Space complexity:** sorted codes, groups aur output ke liye `O(n)`.

Dilchasp observations:

- **Sorting ginti ka auzaar hai.** Sort ke baad barabar values runs me khadi hoti hain, aur run ki lambai count hai. Hash map ki zaroorat nahi.
- **Jis key se sort karte ho wo input me na ho, ye mumkin hai.** Yahan wo count hai, jo pehle nikalna padta hai.
- **2 keys, 2 dishaayein.** Jo key bade se chhote jaati hai use negate karo (`-count`), aur seedha badhta sort baaki kar deta hai.
- **Pehle group, ant me phailaao.** `g` groups sort karo, `n` slips nahi, aur unhe `n` numbers me sirf print karte waqt phailaao.
- **Numbers text nahi hain.** Codes integers ki tarah padho; text ki tarah `"10"` `"9"` se pehle sort hota hai.

**Galat hal kya print karte hain.** Sample 1 par, jo hal har code ek baar print karta hai wo `4 2 7 9` deta hai: sahi order, par 8 ki jagah 4 numbers. Dono keys descending wala hal `4 4 4 7 7 2 2 9` deta hai. Sample 3, `10 9 10 9 100 3`, par jo hal codes ko text ki tarah compare karta hai wo `10 10 9 9 100 3` deta hai, kyunki text ki tarah `"10" < "9"` aur `"100" < "3"`. Aur brute force sahi jawab deta hai, par sabse bade tests par use 16 seconds se zyada chahiye. Hamare hidden tests me barabar counts wale 9, 10, 99, 100, 999 aur 1000 jaise codes hain, to text comparison wahan fail hota hai chahe samples sanyog se pass ho jaayein.

Humne kaise test kiya:

- Brute force ne, scan karke ginte hue, har chhota test check kiya.
- 1 slip, 2 barabar slips aur 2 alag slips sabse chhote runs test karti hain.
- Saare alag codes check karte hain ki har count 1 ho aur codes badhte nikle.
- Saare same codes `2 · 10^5` slips ka ek akela group check karte hain.
- Jahan bada code zyada aata hai aise codes key ka order check karte hain.
- 99 aur 100 jaise alag lambai ke codes par barabar counts codes ko text ki tarah compare karna pakadte hain.
- Same count wale bahut se codes ulta tie-break pakadte hain.
- `2 · 10^5` slips `O(n²)` ginti pakadti hain.

Aam galtiyan:

- Har slip ki jagah har code ek baar print karna.
- Groups ko sirf code se, ya sirf count se sort karna.
- Poori sorted list ulatna, jo tie-break bhi ulat deta hai.
- Codes ko strings ki tarah compare karna.
- Aakhri run bhool jaana kyunki loop use save karne se pehle khatam ho jaata hai.
- Java me `(n - count) * B` ko `int` me nikalna, jo wrap ho jaata hai.

Is chapter ke related problems: `k-lightest-parcels-positions` (phir 2 keys, weight aur position, dono badhte), `dense-rank-scoreboard` (sort ke baad barabar scores ke runs par chalna) aur `exam-marks-counting-sort` (jab values chhoti hon, count array pehle sort ki jagah le leta hai).

Interview follow-ups:

- **Kya `O(n)` me kar sakte ho?** Average `O(n)` me hash map se gino. Counts 1 aur `n` ke beech hain, to codes ko count ke hisaab se buckets me daalo, count `c` ke liye bucket `c`, aur buckets ko `n` se neeche 1 tak chalo. Bucket ke andar codes ko abhi bhi order chahiye, to har bucket sort karo; worst case me total `O(n log n)` rehta hai, par kam alag codes hon to ye fast hai.
- **Agar count se sirf top `k` codes chahiye?** Gino, phir size `k` ke heap se `O(g log k)` me `k` sabse achhe groups lo, ya `nth_element` se.
- **Agar ties pehli baar aane ka order rakhein?** Har code ki pehli slip ka index record karo aur use doosri key bana do, `(-count, firstIndex)`.
- **Agar codes numbers ki jagah words hon?** Wahi steps strings ke saath chalte hain; sort barabar words ko runs me rakhta hai, aur tie-break words ka dictionary order ban jaata hai.
- **Agar codes chhote hon, maan lo 1 se 1000?** Tab count array `cnt[1..1000]` pehle sort ki jagah le leta hai: ginne ke liye 1 pass, aur groups `cnt[v] > 0` wale codes hain, pehle se badhte code order me. Bas count se sort bachta hai, zyada se zyada 1000 groups par.
- **Agar slips din bhar aati rahein?** Counts ka hash map rakho aur har slip par update karo; order tabhi dobara banao jab stack chahiye.

**Revision card:** codes sort karo; runs ko `(-count, code)` groups me kaato (Java: `(n - count) · B + code` `long` ki tarah); groups sort karo; har code `count` baar print karo; `O(n log n)`; kabhi har code ek baar print mat karo, kabhi poora order mat ulto, kabhi codes ko text ki tarah compare mat karo.

**Jab sort ki key aisi cheez ho jo pehle ginni pade, to kachchi values sort karo taaki counts runs ki tarah dikhein, aur phir runs ko us key se sort karo jo poochhi gayi.**
