## Samasya

**Ek seedhi sadak par `n` khambon ki positions di hain (-10^9 se 10^9 tak, kisi bhi order me, dohraav allowed). Sadak par padosi 2 khambon ke beech ki sabse badi doori print karo, ya 0 agar sirf 1 khamba hai.**

```
Input:
6
40 5 25 90 60 30

Output:
30
```

Sadak par khambe 5, 25, 30, 40, 60 aur 90 par khade hain. Padosiyon ke beech ke taar 20, 5, 10, 20 aur 30 metre lambe hain. Sabse lamba 30 hai, 60 wale khambe se 90 wale khambe tak.

## Samasya samjho

Turant code par mat koodo. Mukhya shabd **padosi** hai, to pakka karte hain ki iska matlab kya hai.

Sadak par 2 khambe padosi hain agar **unke strictly beech koi doosra khamba nahi khada**. Taar sirf padosiyon ke beech latakta hai. To example me 5 wala khamba aur 30 wala khamba padosi nahi hain, kyunki 25 wala khamba unke beech khada hai. 5 se taar 25 tak jaata hai, aur 25 se 30 tak.

Input ki list us order me hai jisme khambe **lagaaye gaye**, sadak ke order me nahi. Example me list `40 5` se shuru hoti hai, par ye 2 khambe 35 metre door hain aur beech me 2 khambe hain. List me paas-paas hona sadak ke baare me kuch nahi batata.

Ab wo details jo output tay karti hain:

- **Positions negative ho sakti hain.** Chowk se pashchim negative hai. Sadak par `a` aur `b` ki doori `b - a` hai jab `a ≤ b`.
- **2 khambe ek hi jagah khade ho sakte hain.** Wo 0 doori wale padosi hain. Isse jawab kabhi bada nahi hota, par isse kuch tootna bhi nahi chahiye.
- **1 khambe par koi taar nahi.** Jawab 0 hai.
- **Hum 1 number print karte hain:** sabse badi doori.

Hal ka dhaancha, hal jaanne se pehle:

```
read positions -> find all pairs of neighbouring poles -> print the largest distance (0 if none)
```

### Input ke baare me sawaal

- Kitne khambe? **1 se 2 · 10^5 tak.**
- Position kya ho sakti hai? **-10^9 se 10^9 tak.** Har position ke liye 1 box wale count array ke liye bahut chaudi.
- Kya positions dohra sakti hain? **Haan.**
- Kya input sorted hai? **Nahi.**

### Output ke baare me sawaal

- Jawab kitna bada ho sakta hai? **10^9 - (-10^9) = 2 · 10^9 tak.** Sabse bada signed 32-bit integer 2^31 - 1 = 2147483647 hai, lagbhag 2.1 · 10^9. To jawab `int` me **bas samaata** hai. Hamara code phir bhi `long long` / `long` use karta hai, kyunki limits me ek chhota sa badlaav (jaise positions 1.5 · 10^9 tak) `int` ko tod dega, aur surakshit type ki yahan koi keemat nahi.
- Kya hamesha jawab hai? **Haan.** 1 khambe par wo 0 hai.
- Kya kai output sahi ho sakte hain? **Nahi.** Sirf 1 number print hota hai.

> **Note:** Jab jawab 2 inputs ka fark ho, to limits se uski sabse badi value nikaalo: yahan `max - min = 2 · 10^9`. Phir use 2^31 - 1, lagbhag 2.1 · 10^9, se milao. Limit ke paas hona chetaavni hai; usse upar jaane me bahut kam lagta hai.

Ab task pata hai. Chalo hal dhoondhte hain.

## Hal tak pahuncho

Chalo pehle kuch cases haath se nikaalte hain.

**Example 1:** khambe `40 5 25 90 60 30` → `30`.

**Kyun ye example?** List mili-juli hai, to list ke padosi sadak ke padosi nahi. Aur sabse lamba taar sadak par **aakhri** hai, 60 se 90 tak, jo us loop ko pakadta hai jo 1 kadam pehle ruk jaata hai.

**Example 2:** `123` par 1 khamba → `0`.

**Kyun ye example?** Koi joda hai hi nahi. Jo program apna jawab "pehle taar" se shuru karta hai, uske paas dekhne ko pehla taar hi nahi, aur wo crash ho sakta hai.

**Example 3:** khambe `12 12 7 12 7` → `5`.

**Kyun ye example?** Positions dohraati hain. Sadak par 7, 7, 12, 12, 12 hain. 4 taar: 0, 5, 0, 0. Inme se sirf ek asli doori hai, 5. Ye check karta hai ki dohraav bina alag case ke sambhal jaate hain.

Chalo Example 1 ko haath se hal karte hain, jaise list wala lineman karta. Khambe lagne ke order wali list is sawaal ke liye bekaar hai. To wo pehle khambon ko us order me likhta hai jisme sadak par poorab ki taraf chalte hue milte hain, yaani positions ko **sort** karta hai:

```
index:    0   1   2   3   4   5
position: 5  25  30  40  60  90
```

Ab sadak ke padosi is list ke padosi hain. Index 0 se chalo:

- index 0 se 1: 25 - 5 = 20. Ab tak sabse lamba: 20.
- index 1 se 2: 30 - 25 = 5.
- index 2 se 3: 40 - 30 = 10.
- index 3 se 4: 60 - 40 = 20. 20 se lamba nahi.
- index 4 se 5: 90 - 60 = 30. Ab tak sabse lamba: 30.

Jawab 30 hai. 6 khambon ne 5 taar diye: aam taur par **`n` khambe `n - 1` taar dete hain**.

Observations:

- **Sort ke baad `p[i]` ke padosi `p[i - 1]` aur `p[i + 1]` hain.** 2 sorted padosiyon ke beech kuch khada nahi ho sakta.
- **To har taar 1 se `n - 1` tak ke kisi `i` ke liye `p[i] - p[i - 1]` hai,** aur aise theek `n - 1` hain.
- **Sort ke baad `p[i] - p[i - 1] ≥ 0`.** Koi `abs` nahi chahiye.
- **Dohraav 0 ka taar dete hain,** jo jawab ko kabhi nahi harata, to unhe alag case nahi chahiye.
- **Jawab 0 se shuru hota hai,** jo taar na hone par pehle se sahi hai.

Is chapter ki pehli problem ke ginti wale idea ka kya? 0 se 100 tak ke marks ke liye humne 101 boxes banaaye aur unhe order me padha. Yahan har position ke liye box ko 2 · 10^9 + 1 boxes chahiye, -10^9 se 10^9 tak. Ye `int` me lagbhag 8 GB hai, aur akele bits me bhi 250 MB, memory limit se zyada. Aur zyaadatar boxes khaali honge: 2 · 10^9 metre par 2 · 10^5 khambe, ausatan har 10 km par 1 khamba. Ginti ko **chhoti range** chahiye, aur ye range bahut badi hai. To yahan hum sort karte hain. Is chapter me aage, `widest-gap-bucket-method` dikhata hai ki ek mota box, ek bucket jo kai metre dhakta hai, theek isi sawaal ke liye kaam karta hai.

### Brute force

Kya bina sort kiye jawab de sakte hain? Haan, seedha paribhasha se: har khambe ke liye usse poorab ka sabse paas wala khamba dhoondho (sabse chhoti position jo badi ho), aur doori naapo. Wo 2 padosi hain, kyunki sabse paas wala beech me doosre khambe ki jagah nahi chhodta.

```
best = 0
for each position v:
    next = the smallest position w with w > v (if any)
    if next exists: best = max(best, next - v)
print best
```

Ek hi jagah ke khambon par dhyaan chahiye: wo 0 doori wale padosi hain, jo `best` ko kabhi nahi badalte, to **alag** positions aur agli **badi** position dekhna kaafi hai. Yahi hamara `brute.py` hai, aur ye har chhota test check karta hai.

Ye kitna dheema hai? `n` tak ki har position ke liye ye agli badi dhoondhne ko saari positions scan karta hai. Ye `n · n` kadam hain. `n = 2 · 10^5` par ye **4 · 10^10 kadam** hain, C++ me lagbhag 40 second, aur limit 1 second hai.

Dekho brute force baar-baar kya dhoondhta hai: "agli badi position". Sorting ye sawaal har khambe ke liye ek saath hal kar deti hai: sorted list me agli badi position bas agla element hai.

### Optimal

1. Positions sort karo.
2. `best = 0` se shuru karo.
3. `i` ko 1 se `n - 1` tak chalao: `best = max(best, p[i] - p[i - 1])`.
4. `best` print karo.

Chalo isse Example 3 ko index 0 se chalaate hain. Sort karne par khambe `7 7 12 12 12` hain.

- `i = 1`: `7 - 7 = 0`. `best` 0 rehta hai.
- `i = 2`: `12 - 7 = 5`. `best = 5`.
- `i = 3`: `12 - 12 = 0`.
- `i = 4`: `12 - 12 = 0`.

Jawab 5 hai. Dohraav ne 0 ke taar diye aur koi nuksaan nahi kiya. Aur Example 2: `n = 1` par 1 se 0 tak ka loop chalta hi nahi, `best` 0 rehta hai, aur hum 0 print karte hain.

**Ye sahi kyun hai?** Sort ke baad har `i ≥ 1` ke liye `p[i - 1]` aur `p[i]` ke strictly beech koi position nahi, to wo padosi hain aur `p[i] - p[i - 1]` ek asli taar hai. Ulta, sadak ka har padosi joda sorted list me paas-paas aata hai (agar list me unke beech kuch khada hota, to sadak par bhi unke beech khada hota). To loop theek saare taar naapta hai, aur `best` aakhir me sabse lamba hota hai. Ek hi jagah ke khambe 0 doori ke padosi hain, jise loop bhi naapta hai, aur 0 `best` ko kabhi nahi harata.

Ab lalchaane wale galat mod.

Pehla hai sort chhod kar input order me `abs(p[i] - p[i - 1])` naapna. Ye "padosi" jaisa lagta hai, aur `abs` har jode ke andar ka order bhi sambhaal leta hai. Example 1 par input `40 5 25 90 60 30` 35, 20, 65, 30 aur 30 deta hai, to ye 65 print karta hai. **Par isse galat jawab milta hai!** 25 aur 90 list me paas-paas hain, par sadak par 30, 40 aur 60 wale khambe unke beech khade hain, to 25 se 90 tak koi taar nahi jaata. Seekh: list ke padosi tab tak kuch nahi batate jab tak list us cheez se sort na ho jo tum naap rahe ho.

Doosra galat mod loop ki seema hai. Sort ke baad `for (i = 1; i < n - 1; i++)` jaisa loop maasoom lagta hai, par ye aakhri taar, `p[n - 1] - p[n - 2]`, kabhi nahi naapta. Example 1 par wo taar, 60 se 90 tak, hi jawab hai, to ye 20 print karta hai. `n` khambon me `n - 1` taar hain, aur `i` ko `n - 1` tak pahunchna chahiye.

Teesra galat mod shuruaati value hai. Pehle taar se shuru karne ka man karta hai: `best = p[1] - p[0]`, phir `i = 2` se loop. Ye 2 ya zyada khambon par kaam karta hai. Example 2 par sirf 1 khamba hai, `p[1]` maujood nahi, aur Java `ArrayIndexOutOfBoundsException` phenkta hai (C++ chupchaap kachra padhta hai). 0 se shuru karna har `n` ke liye sahi hai, kyunki har taar kam se kam 0 hai. Yahan 0 surakshit shuruaat hai, negative values wali problems ke ulat, kyunki doori kabhi negative nahi hoti.

> **Note:** "Padosiyon ka sabse bada fark" loop ke liye chhote inputs par 3 cheezein check karo: `n = 1` (koi joda nahi, jawab 0), `n = 2` (theek 1 joda, loop ek baar chalna chahiye), aur aisa case jahan jawab **aakhri** joda ho. Ye 3 sabse aam bugs pakadte hain.

**C++: sort karo, phir padosiyon par 1 walk.**

```cpp
vector<long long> p(n);
for (int i = 0; i < n; i++) cin >> p[i];
sort(p.begin(), p.end());
long long best = 0;
for (int i = 1; i < n; i++) {
    long long gap = p[i] - p[i - 1];
    if (gap > best) best = gap;
}
cout << best << "\n";
```

**Java: wahi, `long[]` par.**

```java
long[] p = new long[n];
for (int i = 0; i < n; i++) p[i] = in.nextLong();
Arrays.sort(p);
long best = 0;
for (int i = 1; i < n; i++) {
    long gap = p[i] - p[i - 1];
    if (gap > best) best = gap;
}
System.out.println(best);
```

`long[]` par `Arrays.sort` seedhe numbers sort karta hai. Agar tum `int[]` use karo, to ghataav yahan ab bhi samaata hai, jaisa upar nikaala, par bas mushkil se.

## Code likho

Code se pehle sanity checks:

- Kya tum padosiyon ko dekhne se pehle sort karte ho?
- Kya loop `i` ke liye 1 se lekar `n - 1` tak, aakhri value ko shaamil karke, chalta hai?
- Kya `best` 0 se shuru hota hai, taaki `n = 1` bina `p[1]` chhue 0 print kare?
- Kya fark `p[i] - p[i - 1]` liya jaata hai, jo sort ke baad kabhi negative nahi?
- Kya type 2 · 10^9 ke liye kaafi chauda hai?

[[code-tabs]]

Saare 5 programs sort karte hain aur padosiyon ka sabse bada fark lete hain, 0 se shuru karke. C `long long` values ko `qsort` se sort karta hai, aise comparison ke saath jo `(a > b) - (a < b)` lautaata hai; `a - b` lautaana itni door ki values par overflow karta. JavaScript positions ko `Float64Array` me rakhta hai, jiska `sort` numbers compare karta hai; har position aur har gap 2^53 se bahut neeche ka integer hai, to doubles exact hain.

## Jaancho aur seekho

Chalo code ko Example 1 par chalaate hain aur dekhte hain ki har taar kaise naapa jaata hai.

[[visual:post-gaps-dry-run]]

Sort ke baad 5 taar 20, 5, 10, 20 aur 30 hain. Best sirf do baar badalta hai: pehle taar par 20, aur aakhri par 30. Doosra 20 ise nahi badalta, kyunki wo lamba nahi.

**Time complexity:** sort ke liye O(n log n), saath me walk ke liye O(n). `n = 2 · 10^5` par ye lagbhag 3.6 · 10^6 comparisons hain, brute force ke 4 · 10^10 kadmon ke muqaable.

**Space complexity:** positions ke liye O(n).

Kisi bhi jawab par haath se karne ka ek jaldi sanity check: sadak ke taar jud kar khambon ki line ki kul lambai, `p[n - 1] - p[0]`, dete hain. Example 1 me taar 20 + 5 + 10 + 20 + 30 = 85 hain, aur 90 - 5 = 85. To sabse lamba taar kam se kam ausat, `85 / 5 = 17`, hai, aur zyada se zyada kul, 85. Hamara 30 inke beech hai. Agar tumhara program kabhi `max - min` se upar, ya `(max - min) / (n - 1)` se neeche kuch print kare, to usme bug hai. Wahi neechli seema bucket method ka beej hai.

Dilchasp observations:

- **Sorting "sadak ke padosi" ko "array ke padosi" me badal deti hai.** Poori trick yahi hai.
- **`n` items ke `n - 1` padosi jode hote hain.** Loop ki seemaayein isi se aati hain.
- **Sabse badi doori ke liye 0 surakshit shuruaat hai.** Dooriyaan kabhi negative nahi, aur koi joda na ho to 0 hi jawab hai.
- **2 · 10^9 `int` ke bas andar hai.** Kareebi maamlon me chauda type behtar hai.
- **Count array yahan fit nahi hota,** kyunki positions 2 · 10^9 + 1 values phailti hain. Par lesson ka bucket idea fit hota hai, aur wo sorting ko bhi harata hai; follow-ups dekho.

Humne ise kaise test kiya:

- Alag positions par brute force ne har chhota test check kiya.
- Mile-jule inputs, aur aise inputs jahan list me door ke khambe sadak par paas hain, chhoote hue sort ko pakadte hain.
- Jin inputs me sort ke baad sabse chauda gap aakhri hai, wo `n - 2` par rukne wale loop ko pakadte hain.
- 1 khambe wale inputs `p[1] - p[0]` wali shuruaati value ko pakadte hain.
- Saare khambe 1 jagah, ya kuch jagahon par, wale inputs dohraav aur jawab 0 check karte hain.
- -10^9 se 10^9 tak ka gap sabse bada jawab, 2000000000, check karta hai.
- 2 · 10^5 khambe sort ki speed check karte hain.

Aam galtiyan:

- Input order me padosi naapna.
- Sorted list ka aakhri joda chhodna.
- `p[1] - p[0]` se shuru karke `n = 1` par crash hona.
- Limits thodi chaudi hon to jawab ko 2 · 10^9 ke liye chhote type me rakhna.
- JavaScript me numbers ko text ki tarah sort karna.

Is chapter ki related problems: `gaps-in-ticket-series` (sorted padosiyon par wahi walk, par har gap ke numbers print karna), `widest-gap-bucket-method` (theek yahi sawaal bina sort ke O(n) me), aur `exam-marks-counting-sort` (jab values itni chhoti hon ki sort ki jagah gin sako).

Interview follow-ups:

- **Kya bina sort ke O(n) me kar sakte ho?** Haan, **pigeonhole bucket** idea se. `min` se `max` tak ki range ko `n - 1` barabar buckets me baanto. Strictly andar `n - 2` khambe hain, to kam se kam ek bucket khaali hai, aur sabse chauda gap kam se kam bucket ki chaudaai hai. To ek bucket ke andar ka koi taar jawab nahi ho sakta; sirf ek non-empty bucket ke sabse bade khambe se agle non-empty bucket ke sabse chhote khambe tak ki chhalaang jawab ho sakti hai. Har bucket ka sirf min aur max rakho. Yahi `widest-gap-bucket-method` hai.
- **Agar sabse chhota taar chahiye?** Wahi walk `min` ke saath. Tab dohraav 0 dete hain.
- **Agar sadak ring road jaisa ek gol ghera ho?** 1 aur taar jodo, aakhri khambe se ghoom kar pehle tak: lambai `L` ke ring ke liye `L - p[n - 1] + p[0]`.
- **Agar khambe judte rahein aur har ek ke baad sabse chauda gap batana ho?** Positions ko balanced tree me rakho (C++ me `set`, Java me `TreeSet`) aur gaps ko multiset me. Naya khamba 1 gap ko 2 me tod deta hai.
- **Agar ye bhi print karna ho ki sabse lamba taar kin 2 khambon ko jodta hai?** Jab bhi `best` badle, `p[i - 1]` aur `p[i]` yaad rakho.

**Revision card:** sort karo; `best = 0`; `i = 1 .. n - 1` ke liye `best = max(best, p[i] - p[i - 1])`; `abs` nahi chahiye; `n = 1` par 0; 2 · 10^9 `int` ke bas andar; O(n log n), ya buckets se O(n).

**"Padosi" sorted order ka shabd hai: jo naap rahe ho usse sort karo, aur padosi ka har sawaal array par 1 walk ban jaata hai.**
