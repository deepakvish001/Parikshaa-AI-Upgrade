## Samasya

**`n` votes diye hain, har vote ek member id hai. Har wo id print karo jiske paas `n / 3` se zyada votes hain, badhte order me, ya `-1` agar aisi koi id nahi.**

```
Input:
8
4 7 4 2 7 4 7 9

Output:
4 7
```

8 parchiyan hain. 4 aur 7 me se har ek ke paas 3 parchiyan hain, aur `3 × 3 = 9 > 8`, to dono committee me aate hain. 2 aur 9 me se har ek ke paas 1 parchi hai, bahut kam.

## Samasya samjho

Turant code par mat koodo. Task seedhi ginti jaisa lagta hai, aur hash map ke saath hai bhi. Asli seekh ek alag sawaal hai: **kya hum memory me sirf kuch numbers rakh kar winners dhoondh sakte hain?** Usse pehle, "winner" ka matlab theek se tay karte hain.

Ek id tab **committee me aati hai** jab uski parchiyon ki ginti `n` ke **ek tihaai se zyada** ho. Code me fractions jaal hain, to dono taraf 3 se guna karo:

```
id joins  <=>  3 * (its slips) > n
```

Theek ek tihaai wala nahi aata. `n = 6` par id ko 3 parchiyan chahiye, kyunki `3 × 2 = 6`, 6 se zyada nahi. `n = 7` par bhi 3 parchiyan chahiye (`3 × 3 = 9 > 7`, par `3 × 2 = 6` nahi). `n = 8` par 3 chahiye. `n = 9` par 4 chahiye.

**Kitni ids committee me aa sakti hain?** Zyada se zyada 2. Agar 3 alag ids me se har ek ke paas `n / 3` se zyada parchiyan hon, to milakar unke paas `n / 3 + n / 3 + n / 3 = n` se zyada parchiyan hongi, par parchiyan sirf `n` hain. Ye chhota sa tathya tez tareeke ki chaabi hai, to ise yaad rakho.

Ye raha Sample 1 ek ginti table me:

| id | 4 | 7 | 2 | 9 |
|---|---|---|---|---|
| parchiyan | 3 | 3 | 1 | 1 |
| 3 × parchiyan > 8? | 9 > 8 haan | 9 > 8 haan | 3 nahi | 3 nahi |

Hal ka dhaancha, hal jaane se pehle:

```
read n and the n ids -> find the at most 2 ids with 3 * count > n -> print them sorted, or -1
```

### Input ke sawaal

- Kitni parchiyan? **1 se 10^5 tak.**
- Id kitni badi? **1 se 10^9 tak.** Ye 32-bit `int` me aati hai. Ids labels hain, chhote numbers nahi, to unhe array index ki tarah use nahi kar sakte.
- Kya ids repeat hoti hain? **Bilkul,** yahi to poori baat hai: repeats ek hi insaan ke votes hain.
- Kya 0 kabhi id hai? **Nahi,** har id kam se kam 1 hai. Isse hum 0 ko "abhi koi candidate nahi" ke matlab me use kar sakte hain.
- Parchiyan kisi order me hain? **Kisi bhi order me.** Winners ki parchiyan bikhri ho sakti hain, shuru me ikattha ho sakti hain, ya sab ant me.

### Output ke sawaal

- Jawab me kitni ids ho sakti hain? **0, 1 ya 2.** Kabhi 3 nahi, jaise upar dikhaya.
- Kis order me? **Badhte order me.** Agar 2 winners 1000000000 aur 1 hain, to `1 1000000000` print karo.
- Agar koi nahi aata? **`-1` print karo,** khaali line nahi.
- Theek ek tihaai ka kya? **Kaafi nahi.** `10 20 30 10 20 30` `-1` print karta hai.

> **Note:** "n / 3 se zyada" wala phrase 2 hidden tests ka faisla karta hai. Comparison integers me `3 * count > n` likho. Agar integer division ke saath `count > n / 3` likho, to wo bhi sahi hai (poore numbers ke liye `count > n / 3` aur `count > floor(n / 3)` ek hi baat kehte hain), par `count >= n / 3` galat hai, aur `3 * count >= n` bhi.

Ab hume theek pata hai kya print karna hai. Chalo ise nikaalne ka tareeka dhoondhte hain.

## Hal tak pahuncho

Chalo kuch examples haath se karte hain.

**Example 1:** Sample 1, `4 7 4 2 7 4 7 9` → `4 7`.

**Kyun ye example?** Isme 2 winners hain, jitne ho sakte hain utne, to jo tareeka sirf 1 winner dhoondh sakta hai wo yahan fail hota hai. Winners ki parchiyan ek doosre se aur 2 akeli parchiyon se mili hui hain.

**Example 2:** `10 20 30 10 20 30` → `-1`.

**Kyun ye example?** Har id ke paas theek ek tihaai hai. Ye strict comparison check karta hai: `>=` wala hal `10 20 30` print karta hai, teen ids, jo asli winners ke liye humne namumkin bataya.

**Example 3:** `1 2 3 4` → `-1`.

**Kyun ye example?** Kisi ke paas 1 se zyada parchi nahi, to koi nahi aata. Par voting pass (jo hum jaldi dekhenge) ant me 4 ko "candidate" bana kar chhod deta hai. Jo hal bina gine candidate par bharosa karta hai wo `4` print karta hai.

**Example 4:** `1 2 3 2 2` → `2`.

**Kyun ye example?** 2 ke paas 5 me se 3 parchiyan hain. Ye chhota input voting pass ke andar checks ke order ki ek galti khol deta hai, jaise hum dekhenge.

Chalo Example 1 haath se hal karte hain, pehli parchi se shuru karke, seedhe ginti karke:

- parchi 1 par 4: count(4) = 1.
- parchi 2 par 7: count(7) = 1.
- parchi 3 par 4: count(4) = 2.
- parchi 4 par 2: count(2) = 1.
- parchi 5 par 7: count(7) = 2.
- parchi 6 par 4: count(4) = 3.
- parchi 7 par 7: count(7) = 3.
- parchi 8 par 9: count(9) = 1.

Phir har count ko `n = 8` se compare karo: 4 aur 7 ke liye `3 × 3 = 9 > 8`. Jawab `4 7` hai.

Observations:

- **Zyada se zyada 2 ids jeet sakti hain.** Kisi bhi hal ko sirf 2 naam dhoondhne hain, poori table nahi.
- **Agar har id yaad rakh sakein to ginti aasaan hai.** Mushkil hissa memory hai, time nahi.
- **3 alag ids ki parchiyan imaandaari se "kat-ti" hain.** Agar 3 alag ids wali 3 parchiyan phenk dein, to har id zyada se zyada 1 parchi khoti hai, jabki `n` 3 ghat jaata hai. Winner ek tihaai se zyada me se zyada se zyada 1 khota hai, to wo chhote dher ka bhi winner rehta hai. Tez tareeke ke peeche yahi idea hai.
- **Jawab asli ginti se check hona chahiye.** Jo bhi shortcut candidates ka andaaza lagata hai use doosri nazar chahiye.

### Brute force

Har parchi ke liye poori list dobara scan karke gino ki kitni parchiyon par wahi id hai. Agar `3 × count > n`, to id yaad rakho (ek baar). Sort karo aur print karo.

```
winners = empty
for i = 0 .. n-1:
    count = number of j with v[j] == v[i]
    if 3 * count > n and v[i] not in winners: add v[i]
sort winners, print them or -1
```

Ye saaf taur par sahi hai: ye har aane wali id ki asli ginti nikaalta hai. Ye O(1) extra space leta hai (winners ki list me zyada se zyada 2 ids hain).

Ye kitna dheema hai? `n` parchiyan, aur har ek `n` parchiyan scan karti hai: `n = 10^5` ke liye `n^2 = 10^10` comparisons. C++ version 1 second ki limit ke saamne lagbhag 5 second chalta hai, to bade tests par Time Limit Exceeded milta hai. Chhote inputs ke liye ye achha checker hai.

Barbaadi kahan hai? Id 4 ki ginti 3 baar nikalti hai, uski har parchi ke liye ek baar, aur har ginti saari `n` parchiyan chalti hai.

### Better

Har id ek baar gino. Parchiyon par hash map `count[id]++` ke saath chalo (C++ `unordered_map`, Java `HashMap`), phir map par jao aur `3 × count > n` wali ids rakho. Ya parchiyon ki copy sort karo aur barabar ids ke runs gino, jo O(n log n) hai. Sample 1 ke liye map `{4: 3, 7: 3, 2: 1, 9: 1}` par khatam hota hai, aur 4 aur 7 pass hote hain.

Ye O(n) time (sorting ke saath O(n log n)) aur O(n) extra space hai, aur **yahan har test pass karta hai.** Tests extra memory naap nahi sakte, to agar sirf accepted jawab chahiye, to ye kaafi hai.

Par iske baad interview ka sawaal hamesha aata hai: "Kya tum ise **O(1) extra space** me, votes par 1 ya 2 pass me kar sakte ho?" Yahi lesson wala majority vote idea hai, aur ye problem uska `n / 3` roop hai.

### Optimal

Lesson wala `n / 2` majority vote yaad karo. 1 candidate aur 1 counter rakho. Candidate ki parchi 1 jodti hai; kisi aur ki parchi 1 ghatati hai; jab counter 0 ho, agli parchi naya candidate banti hai. Ye isliye chalta hai kyunki alag parchiyon ke jode kat jaate hain, aur aadhi se zyada parchiyon wali id poori tarah kat nahi sakti.

**`n / 3` ke liye 3 ke groups me kaato.** Kyunki zyada se zyada 2 ids jeet sakti hain, **2 candidates** rakho, `c1` aur `c2`, counters `k1` aur `k2` ke saath. 2 counters ko mez par intezaar karti parchiyon ke 2 dher samjho. Har nayi parchi `x` ke liye:

1. Agar `x == c1`, use dher 1 par rakho: `k1++`.
2. Warna agar `x == c2`, use dher 2 par rakho: `k2++`.
3. Warna agar dher 1 khaali hai (`k1 == 0`), `x` slot 1 le leta hai: `c1 = x`, `k1 = 1`.
4. Warna agar dher 2 khaali hai (`k2 == 0`), `x` slot 2 le leta hai: `c2 = x`, `k2 = 1`.
5. Warna `x` ek teesri, alag id hai: `x` aur har dher se 1 parchi phenko, `k1--`, `k2--`.

Step 5 3 alag ids wali 3 parchiyan phenkta hai. Yahi observations wala imaandaar katna hai. Ant me `c1` aur `c2` hi wo ids hain jo winner **ho sakti** hain. Wo hamesha winner nahi hotin, to hum **verify** karte hain: parchiyan dobara chalo, `c1` aur `c2` ki asli parchiyan gino, aur jiska `3 × count > n` ho use rakho.

```
c1 = 0, k1 = 0, c2 = 0, k2 = 0
for x in votes:
    if x == c1:      k1 += 1
    elif x == c2:    k2 += 1
    elif k1 == 0:    c1 = x; k1 = 1
    elif k2 == 0:    c2 = x; k2 = 1
    else:            k1 -= 1; k2 -= 1
winners = [c for c in (c1, c2) if c != 0 and 3 * count(c) > n]
print sorted winners, or -1
```

Chalo Sample 1, `4 7 4 2 7 4 7 9`, chalte hain:

| parchi | niyam | c1, k1 | c2, k2 |
|---|---|---|---|
| 4 | slot 1 khaali, le lo | 4, 1 | -, 0 |
| 7 | slot 2 khaali, le lo | 4, 1 | 7, 1 |
| 4 | c1 se match | 4, 2 | 7, 1 |
| 2 | teesri id: kaato | 4, 1 | 7, 0 |
| 7 | c2 se match | 4, 1 | 7, 1 |
| 4 | c1 se match | 4, 2 | 7, 1 |
| 7 | c2 se match | 4, 2 | 7, 2 |
| 9 | teesri id: kaato | 4, 1 | 7, 1 |

Candidates 4 aur 7 hain. Verify pass har ek ki 3 asli parchiyan ginta hai, aur `3 × 3 = 9 > 8`, to dono aate hain. Paanchvi row dekho: `k2` 0 tha, par `c2` abhi bhi 7 tha, aur parchi 7 usse match hui. Counter 0 naam nahi mitata; iska matlab sirf itna hai ki agli nayi id slot le sakti hai.

**Ek galat raasta: sirf 1 candidate rakhna.** Lesson ka `n / 2` code haath me hai, to use waise hi chala kar akele candidate ko `n / 3` se check karne ka mann karta hai. Sample 1 par wo pass aise chalta hai: 4 (k=1), 7 (k=0), 4 (k=1), 2 (k=0), 7 (k=1), 4 (k=0), 7 (k=1), 9 (k=0), aur candidate 7 hai. Uski 3 parchiyan hain, to program `7` print karta hai. **Lekin ye galat jawab hai!** Jawab `4 7` hai. Ek slot zyada se zyada ek naam rakh sakta hai, aur winners 2 ho sakte hain. **Seekh: candidates ki ginti possible winners ki ginti ke barabar honi chahiye: `n / 2` ke liye 1, `n / 3` ke liye 2, aur aam taur par `n / k` ke liye `k - 1`.**

**Doosra galat raasta: checks ka order.** Upar ke 5 niyam lagte hain ki kisi bhi order me ja sakte hain. Maan lo hum "kya slot 1 khaali hai?" ko "kya `x` `c2` se match karta hai?" se pehle check karein:

```
if x == c1:      k1 += 1
elif k1 == 0:    c1 = x; k1 = 1     # checked too early
elif x == c2:    k2 += 1
...
```

Example 4, `1 2 3 2 2`, chalao. Parchi 1 slot 1 leti hai. Parchi 2 slot 2 leti hai. Parchi 3 kaat-ti hai: `k1 = 0`, `k2 = 0`. Phir parchi 2: ye `c1 = 1` se match nahi karti, aur slot 1 khaali hai, to ye **slot 1 le leti hai**, jabki ye pehle se `c2` hai. Ab dono slots me 2 hai. Aakhri parchi 2 slot 1 me judti hai. Verify pass `c1 = 2` ki 3 asli parchiyan aur `c2 = 2` ki 3 paata hai, aur program `2 2` print karta hai. **Lekin ye galat jawab hai!** Jawab `2` hai. Aur bura, doosre inputs me ye copy ek slot rok leti hai, aur asli doosre winner ko jagah hi nahi milti. **Seekh: dono "match" checks hamesha dono "khaali slot" niyamon se pehle karo. Jo id pehle se candidate hai use apne dher me jaana chahiye, kabhi doosre slot me nahi.**

Example 2, `10 20 30 10 20 30`, verify pass ka doosra pehlu dikhata hai. 10 slot 1 leta hai, 20 slot 2, aur 30 dono dheron ko 0 tak kaat deta hai. Agla 10 phir bhi `c1 = 10` se match karta hai, kyunki counter 0 naam nahi mitata, aur agla 20 `c2 = 20` se match karta hai. Aakhri 30 dono dheron ko phir 0 tak kaat-ta hai. Pass candidates 10 aur 20 ke saath khatam hota hai, dono ka counter 0. Verify pass har ek ki 2 asli parchiyan ginta hai, aur `3 × 2 = 6`, 6 se zyada nahi, to koi nahi aata aur jawab `-1` hai. Candidates sirf sandigdh the, aur yahan dono begunaah nikle. Ye bhi dekho ki 30 ke paas 10 aur 20 jitni hi parchiyan hain par wo candidate bhi nahi: pass kabhi har ek tihaai wali id ka naam dene ka vaada nahi karta, sirf har us id ka jiske paas ek tihaai se **zyada** hai.

**Teesra galat raasta: verify pass chhod dena.** Voting pass ke baad bache 2 winners jaise lagte hain, to dobara kyun ginein? Example 3, `1 2 3 4`, chalao. Parchi 1 slot 1 leti hai, parchi 2 slot 2, parchi 3 dono ko 0 tak kaat-ti hai, parchi 4 `k1 = 1` ke saath slot 1 leti hai. 0 se upar counter wale har candidate ko print karna `4` deta hai. **Lekin ye galat jawab hai!** Kisi ke paas 1 se zyada parchi nahi, to jawab `-1` hai. Voting pass sirf ek vaada karta hai: **agar** winner hai, to wo `c1` aur `c2` me hai. Jab winner nahi hai tab ye kuch nahi kehta, aur ye bhi nahi ki 2 me se kaun asli hai. **Seekh: voting pass sandigdh dhoondhta hai; ginti wala pass faisla karta hai.**

**Asli winner hamesha kyun bachta hai?** Maan lo `W` ek id hai jiske paas `n / 3` se zyada parchiyan hain. Har katna (niyam 5) 3 alag ids wali 3 parchiyan phenkta hai, to katne zyada se zyada `n / 3` hain, aur har katna `W` ki zyada se zyada 1 parchi hatata hai. `W` ki har parchi jo phenki nahi gayi, us slot ke dher par baithi hai jiska naam `W` hai (niyam 1 se 4 parchi ko sirf uski apni id ke dher par rakhte hain, aur slot ka naam tabhi badalta hai jab uska dher khaali ho). `W` ke paas `n / 3` se zyada parchiyan hain aur wo zyada se zyada `n / 3` khota hai, to ant me `W` ki kam se kam 1 parchi kisi dher par hai, aur us dher ke slot ka naam `W` hai. To `W` `c1` ya `c2` hai.

**Output sahi kyun hai?** Upar ke tark se har winner candidate hai, aur verify pass theek un candidates ko rakhta hai jinki asli ginti `3 × count > n` pass karti hai. To rakhi gayi ids theek winners hain. Unhe sort karo, zyada se zyada 2, aur print karo, ya `-1` print karo.

**C++.**

```cpp
int c1 = 0, k1 = 0, c2 = 0, k2 = 0;
for (int x : votes) {
    if (x == c1) k1++;
    else if (x == c2) k2++;
    else if (k1 == 0) { c1 = x; k1 = 1; }
    else if (k2 == 0) { c2 = x; k2 = 1; }
    else { k1--; k2--; }
}
vector<int> winners;
for (int c : {c1, c2}) {
    if (c == 0) continue;
    long long real = 0;
    for (int x : votes) if (x == c) real++;
    if (3 * real > n) winners.push_back(c);
}
sort(winners.begin(), winners.end());
```

Ids kam se kam 1 hain, to 0 ek safe "koi candidate nahi" value hai: koi parchi kabhi usse match nahi karti, aur `c != 0` khaali slot chhod deta hai. `real` `long long` hai taaki `3 * real` kabhi overflow na ho; `n ≤ 10^5` ke saath `int` bhi chal jaata, par ye aadat tab bachati hai jab `n` bada ho.

**Java.**

```java
int c1 = 0, k1 = 0, c2 = 0, k2 = 0;
for (int x : votes) {
    if (x == c1) k1++;
    else if (x == c2) k2++;
    else if (k1 == 0) { c1 = x; k1 = 1; }
    else if (k2 == 0) { c2 = x; k2 = 1; }
    else { k1--; k2--; }
}
List<Integer> winners = new ArrayList<>();
for (int c : new int[]{c1, c2}) {
    if (c == 0) continue;
    long real = 0;
    for (int x : votes) if (x == c) real++;
    if (3 * real > n) winners.add(c);
}
Collections.sort(winners);
```

Yahan `int` values ko `==` se compare karna safe hai kyunki `votes` ek `int[]` hai aur `c1`, `c2` `int` hain. Agar ids `List<Integer>` me rakho, to `.equals` se compare karo ya pehle unbox karo: do `Integer` objects par `==` references compare karta hai aur 127 se badi ids par fail hota hai.

**Complexity boxes.** Brute force: O(n^2) time, O(1) space. Better: hash map ke saath O(n) time (sorting ke saath O(n log n)), O(n) space. Optimal: 2 passes, O(n) time, O(1) extra space. Hum O(n) time se behtar nahi kar sakte: jo bhi parchi chhodein wahi kisi id ko ek tihaai ke paar le ja sakti hai.

## Code likho

Submit karne se pehle sanity checks:

- Kya 2 "match" checks 2 "khaali slot" checks se pehle hain?
- Kya counter 0 wala slot apna naam rakhta hai, taaki baad ki parchi usse match kar sake?
- Kya verify pass hai jo dono candidates ki asli parchiyan ginta hai?
- Kya comparison strict hai, `3 * count > n`?
- Kya verify pass me na-use hua slot (abhi bhi 0) chhoot jaata hai?
- Kya winners badhte order me print hote hain, aur koi na ho to `-1`?

**Ise brute force ke saamne test karo.** `n` 10 tak aur sirf 3 ya 4 values ke pool se ids wala stress loop upar ki har galti kuch sau tries me pakad leta hai: chhote pools counts ko `n / 3` ke paas laate hain, jo `>=` ko kholta hai, aur katna aur khaali slots aksar karwaate hain, jo checks ka order aur missing verify kholta hai. Random bade pools shaayad hi kabhi aisa karte hain, kyunki tab koi winner nahi hota aur zyada tar galat programs kismat se `-1` print kar dete hain. Isi liye hidden tests me haath se bane order hain, jaise ek parchi pattern jo slot 2 ke candidate ke vote se theek pehle slot 1 khaali kar deta hai.

**Output line ke baare me.** Line ek baar banao: ya to single spaces se jude winners ya `-1`. Peeche ka space aksar checkers ignore karte hain, par missing `-1` ya missing newline nahi.

[[code-tabs]]

Saare 5 reference programs wahi 5 niyam usi order me aur wahi verify pass use karte hain. C version apne zyada se zyada 2 winners ko 1 compare-and-swap se sort karta hai. JavaScript version ids ko seedhe numbers me rakhta hai, jo 10^9 tak har id theek rakhte hain, aur `(a, b) => a - b` se sort karta hai, kyunki default `sort` numbers ko text ki tarah compare karta hai aur 1000000000 ko 9 se pehle rakh deta.

## Jaancho aur seekho

Chalo code ko Sample 1 par chalate hain aur 2 slots dekhte hain: har parchi ya to dher me judti hai, ya khaali slot leti hai, ya har dher se 1 parchi kaat-ti hai. Phir verify pass 2 bache hue gin-ta hai.

[[visual:third-votes-dry-run]]

4 aur 7 2 slots lete hain, parchiyan 2 aur 9 har ek dono dheron se 1 parchi kaat-ti hain, aur pass candidates 4 aur 7 ke saath khatam hota hai. Dono ki 3 asli parchiyan hain, aur `3 × 3 = 9 > 8`, to `4 7` print hota hai.

**Time complexity:** O(n). Voting pass har parchi ek baar dekhta hai, aur verify pass parchiyan zyada se zyada 2 baar aur chalta hai (har candidate ke liye ek baar). `n = 10^5` ke liye ye kuch laakh simple steps hain, brute force ke 10^10 ke saamne.

**Space complexity:** O(1) extra: voting pass me 4 integers aur zyada se zyada 2 winners. Parchiyan khud verify pass ke liye rakhi jaati hain. Agar votes ek aisi stream me aayein jo 2 baar padhi ja sake (jaise ek file), to list bhi nahi chahiye.

Dilchasp observations:

- **Winners ki ginti memory ki seema tay karti hai.** `n / k` se zyada ka matlab zyada se zyada `k - 1` winners, to `k - 1` slots kaafi hain. `n / 2` ke liye 1 slot, `n / 3` ke liye 2.
- **3 alag parchiyon ko kaatna sabke saath imaandaar hai.** Har id zyada se zyada 1 parchi khoti hai, jabki dher 3 se chhota hota hai. Winners chhote dher ke bhi winners rehte hain.
- **Voting pass filter hai, judge nahi.** Ye pakka karta hai ki winners candidates me hain. Ulta pakka nahi kar sakta, isi liye verify pass hai.
- **Zero counter khaali naam nahi hai.** `c2` `k2 = 0` ke saath 7 ho sakta hai, aur parchi 7 phir bhi usse match karti hai. Match checks pehle rakhna hi ise chalata hai.
- **O(1) space interview ka point hai.** Hash map zyada simple hai aur yahan pass hota hai; voting tareeka tab dikhate ho jab constant extra space maanga jaaye.

Humne kaise test kiya:

- Brute force (har id ki seedhi ginti) ne har chhota test check kiya.
- Sabse bade `n` par 2 winners, random order me, blocks me, aur baaki saari parchiyon ke baad ant me rakhe hue.
- Theek ek tihaai wali 3 ids (`n` 3 se divisible) `>=` ko pakadti hain.
- Theek `n / 3 + 1` wali 1 id ke saath theek `n / 3` wali 1 id niyam ka kinaara dono taraf se check karti hai.
- Sab alag parchiyan aur bade pool ki random parchiyan aise candidates chhodti hain jo winners nahi, jo missing verify pass pakadta hai.
- Ek pattern jo slot 2 ke candidate ki parchi se theek pehle slot 1 khaali karta hai galat check order pakadta hai.
- 10^9 ke paas ki ids aur sabse chhoti aur sabse badi id saath me reading aur badhta order check karti hain.
- 10^5 parchiyan O(n^2) wale har-parchi-gino tareeke ko pakadti hain.

Aam galtiyan:

- Verify pass ke bina candidates print karna.
- Ek tihaai se strictly zyada ki jagah `>=` (ya `count >= n / 3`) use karna.
- `n / 2` problem ki tarah 1 candidate rakhna.
- Parchi doosre candidate se match karti hai ya nahi ye check karne se pehle khaali slot check karna, to dono slots me same id aa jaati hai.
- Counter 0 hone par candidate ka naam mita dena.
- 2 winners ko sort karna bhoolna, ya `-1` ki jagah khaali line print karna.

Is chapter ki related problems: `majority-vote-candidate` (1 candidate wala `n / 2` roop), `three-colour-flags` (ek aur one-pass, constant-space tareeka jo 3 tarah ki values sort karta hai) aur `first-missing-positive-shelf` (ek aur problem jahan O(1) extra space wala version interview ka point hai aur extra array bhi pass hota hai).

Interview follow-ups:

- **`n / 4` se zyada, ya aam taur par `n / k` ka kya?** `k - 1` candidates aur counters rakho. Jo parchi kisi se match nahi karti aur khaali slot nahi paati wo saare `k - 1` counters ghatati hai. Har candidate verify karo. Time O(n · k), space O(k).
- **Agar votes ek aisi stream me aayein jo sirf ek baar padhi ja sake?** Tab O(1) space me theek verify nahi kar sakte. Voting pass phir bhi sirf possible winners deta hai; unhe pakka karne ke liye doosra pass ya extra memory chahiye, aur ye bolna chahiye.
- **Agar winner ka hona pakka ho?** `n / 2` ke liye tab verify pass chhoda ja sakta hai. `n / 3` ke liye "kam se kam 1 winner hai" kaafi nahi: tumhe abhi bhi nahi pata ki 2 candidates me se kaun asli hai, to phir bhi gino.
- **Agar har winner ke votes ki ginti bhi chahiye?** Verify pass unhe pehle se ginta hai; ids ke saath print kar do.
- **Kya voting pass parallel me ho sakta hai?** Haan: parchiyan baanto, har hisse par pass chalao, phir candidate lists ko unhi niyamon se weights ke saath merge karo (counter `k` wala candidate `k` parchiyon ki tarah kaam karta hai). Verify pass ek seedhi parallel ginti hai.

**Revision card:** `n / 3` ke liye zyada se zyada 2 winners; `(c1, k1)`, `(c2, k2)` rakho; pehle match, phir khaali slots, warna dono kaato; phir `c1` aur `c2` dobara gino aur `3 × count > n` rakho; sorted ya `-1` print karo; O(n) time, O(1) extra space.

**Majority vote kabhi saabit nahi karta ki kaun jeeta: wo sirf batata hai ki kaun jeet sakta tha, aur faisla doosri imaandaar ginti karti hai.**
