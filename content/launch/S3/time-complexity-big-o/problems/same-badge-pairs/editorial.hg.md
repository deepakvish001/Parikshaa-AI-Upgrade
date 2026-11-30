## Samasya

**Imran ke science fair me `n` visitors hain, aur visitor `i` ke badge par school code `b_i` likha hai. Positions ke un jodon `i < j` ko gino jinke liye `b_i = b_j`.**

```
Input:
6
4 2 4 9 4 2

Output:
4
```

Badge 4 ko 3 visitors pehente hain: positions 1, 3 aur 5. Wo 3 jode banate hain: (1, 3), (1, 5) aur (3, 5). Badge 2 ko 2 visitors pehente hain, positions 2 aur 6, aur wo 1 jodi banate hain. Badge 9 ko 1 visitor pehenta hai, to wo koi jodi nahi banata. Jawab 3 + 1 = 4 hai.

Seedha hal har visitor ko har doosre visitor se compare karta hai. Wo sahi hai, par `n = 2·10^5` ke liye wo lagbhag 2·10^10 comparisons karta hai. Is samasya me hum un comparisons ko ek counting array se badlenge, aur ye bhi dekhenge ki wo array memory me kitna padta hai. Time aur memory dono milkar is chapter ka vishay hain.

## Samasya samjho

Turant hal par mat koodo. Pehle statement dheere padho aur sawaal poochho; isse chhoti galti ka mauka kam hota hai.

> **Note:** Interview me values ki range ke baare me poochho, sirf ye nahi ki wo kitni hain. Yahan badge codes zyada se zyada 10^6 hain. Yahi ek baat saadha array mumkin banati hai.

Statement ko tod kar dekho:

- **Jodi matlab 2 alag visitors.** Koi visitor khud ke saath jodi nahi banata, aur (3, 5) wahi jodi hai jo (5, 3). Hum sirf `i < j` ginte hain.
- **Same badge matlab barabar numbers.** Code 4 wale do visitors match karte hain. Codes 4 aur 9 nahi.
- **Hum jode ginte hain, schools nahi.** Agar 3 visitors ek badge share karte hain, to wo 3 jode hain, 1 nahi.
- **Ek number print karna hai.**

Hal pata nahi, par dhaancha pata hai:

```
count = number of (i, j) with i < j and b[i] == b[j]
```

### Input ke sawaal

- `n` kitna bada ho sakta hai? **2·10^5 tak.** To O(n²) loop khatre me hai, jaisa hum dekhenge.
- Badge code kitna bada ho sakta hai? **1 aur 10^6 ke beech.** Ye `int` me aata hai. Ye itna chhota bhi hai ki array index ki tarah use ho sake.
- Kya saare visitors ka ek hi badge ho sakta hai? **Haan.** Sabse bada jawab isi case me aata hai.
- Kya saare badges alag ho sakte hain? **Haan.** Tab jawab 0 hai.

### Jawab ke size ke sawaal

Sabse bada jawab tab aata hai jab saare `n` visitors ek badge share karein. Tab har jodi match karti hai. `n` cheezon ke jodon ki ginti `n(n − 1)/2` hai. `n = 2·10^5` ke liye ye 200000 · 199999 / 2 = 19999900000 hai, lagbhag 2·10^10.

32-bit `int` zyada se zyada 2147483647 rakhta hai, lagbhag 2.1·10^9. Jawab isse lagbhag 10 guna ho sakta hai. Isliye jawab ko C++ me `long long` aur Java me `long` chahiye. Python me koi chinta nahi. JavaScript me saadha `Number` 2^53 tak exact hai, lagbhag 9·10^15, isliye 2·10^10 safe hai.

## Hal tak pahuncho

Chalo kuch examples haath se karte hain.

**Example 1:** `4 2 4 9 4 2` → 4.

**Kyun ye example?** Ye sample hai. Isme ek badge 3 baar, ek badge 2 baar aur ek badge ek baar hai. Yahi teen cases matter karte hain: 3 ka group 3 jode deta hai, 2 ka group 1 jodi deta hai, aur 1 ka group kuch nahi deta.

**Example 2:** `1000000 1 1000000 7 1000000` → 3.

**Kyun ye example?** Isme sabse chhota code 1 aur sabse bada code 10^6 hai. Agar tum 10^6 + 1 ki jagah 10^6 size ka array banao, to index 10^6 uske bahar padta hai. C++ me ye chupchaap memory error hai; Java me exception.

**Example 3:** `11 22 33 44` → 0.

**Kyun ye example?** Saare badges alag hain. Har group ka size 1 hai, aur size 1 ka group 0 jodna chahiye. Jo formula har group ke liye 1 jodta hai, wo yahan 4 print karta hai.

**Example 4:** `3 3 3 3 3` → 10.

**Kyun ye example?** Saare 5 visitors 1 badge share karte hain. Tab har jodi match karti hai, aur 5 · 4 / 2 = 10 jode hain. Sabse bade jawab ka roop yahi hai.

**Example 5:** `5 5 5 8 8 8` → 6.

**Kyun ye example?** Ek hi size ke do groups. 3 ka har group 3 jode deta hai, to jawab 3 + 3 = 6 hai. Ye dikhata hai ki alag groups ke andar ke jode bas jud jaate hain.

### Brute force

Seedha tareeka har jodi compare karta hai:

```
count = 0
for i = 0 to n - 1:
    for j = i + 1 to n - 1:
        if b[i] == b[j]:
            count = count + 1
```

Ye sahi hai, aur iske against test karna achha hai. Par ye kitne comparisons karta hai? Andar wali line har jodi ke liye ek baar chalti hai, to `n(n − 1)/2` baar.

- `n = 1000` ke liye: 499500 comparisons. Turant.
- `n = 10^4` ke liye: lagbhag 5·10^7. Lagbhag aadha second.
- `n = 2·10^5` ke liye: 19999900000, lagbhag 2·10^10. Lagbhag 10^8 simple steps per second par ye lagbhag 200 seconds hai.

C++ ke liye time limit 1 second hai. To ye TLE hai, aur comparison ko tez karne se kuch nahi hota. Dikkat comparisons ki ginti hai, unki speed nahi.

> **Note:** Double loop ka ek jaldi test: sabse bade `n` ka square lo aur 2 se divide karo. Yahan ye 2·10^10 hai. 10^8 se kaafi upar kuch bhi lagbhag 1 second me pass nahi hoga. Ye tum loop likhne se pehle sirf constraints se tay kar sakte ho.

### Ek behtar idea: pehle sort karo

Agar hum badges sort karein, to barabar badges ek doosre ke paas aa jaate hain. Sample `2 2 4 4 4 9` ban jaata hai. Ab hum left se right ek baar chal kar barabar values ke har run ko naap sakte hain: 2 ka run, 3 ka run aur 1 ka run. Lambai `f` ka har run `f(f − 1)/2` jode deta hai.

Sorting O(n log n) leti hai. `n = 2·10^5` ke liye ye lagbhag 2·10^5 · 18, yaani lagbhag 3.6·10^6 steps hai. Ye aaram se pass hota hai. Ye O(n²) se O(n log n) tak asli sudhaar hai, aur ye tab bhi chalta agar codes 10^9 jitne bade hote.

Chalo ise Example 5, `5 5 5 8 8 8`, par check karte hain. Ye pehle se sorted hai. Walk teen 5s ka run aur phir teen 8s ka run dekhta hai. Har run 3 · 2 / 2 = 3 jode deta hai, to jawab 6 hai. Walk har badge ko sirf usse theek pehle wale se compare karta hai, isliye sorting ke baad use sirf `n − 1` comparisons chahiye, `n(n − 1)/2` nahi.

Par is samasya me codes chhote hain, zyada se zyada 10^6. To hum bina sorting ke aur bhi behtar kar sakte hain.

### Optimal

Idea wahi "pehle classify, phir count" hai. Hume parwah nahi ki kaunsa visitor kaunsa badge pehenta hai. Hume sirf ye chahiye ki har badge kitne visitors pehente hain.

**Kadam 1: gino.** 10^6 + 1 size ka array `f` banao, 0 se bhara hua. Badge `x` wale har visitor ke liye `f[x]` me 1 jodo. Ek pass ke baad `f[v]` badge `v` wale visitors ki ginti hai. Ise frequency array kehte hain.

Sample `4 2 4 9 4 2` ke liye:

- `f[2]` = 2
- `f[4]` = 3
- `f[9]` = 1
- baaki har `f[v]` = 0

**Kadam 2: har group ke andar ke jode jodo.** Match karne wali jodi ke dono visitors ek hi group me hone chahiye. Aur ek hi group ke 2 visitors hamesha match karte hain. To:

- Har matching jodi theek 1 group ki hai: uske badge ka group.
- Size `f` ke group ke andar, `f(f − 1)/2` jodon me se har ek match karta hai.

To jawab saare badges `v` par `f(f − 1)/2` ka jod hai.

`f(f − 1)/2` kyun? `f` visitors me se har ek baaki `f − 1` ke saath jodi bana sakta hai. Isse `f(f − 1)` ordered jode milte hain. Har unordered jodi us list me do baar aati hai, ek baar (x, y) ki tarah aur ek baar (y, x) ki tarah. To hum 2 se divide karte hain. Division exact hai, kyunki `f` aur `f − 1` me se ek even hai.

Sample par: badge 2 deta hai 2 · 1 / 2 = 1, badge 4 deta hai 3 · 2 / 2 = 3, aur badge 9 deta hai 1 · 0 / 2 = 0. Jawab 1 + 3 + 0 = 4. Match karta hai.

Chalo Example 2 bhi karte hain, `1000000 1 1000000 7 1000000`. Pehle pass ke baad `f[1]` = 1, `f[7]` = 1 aur `f[1000000]` = 3. Pehle do me se har ek 0 jodta hai. Aakhri wala 3 · 2 / 2 = 3 jodta hai. Jawab 3 hai. Yahan doosre loop ko index 10^6 tak poora chalna padta hai, kyunki akela group wahin hai.

Dhyan do ki size 0 ya 1 ka group khud hi 0 jodta hai. To loop har `v` ke liye `f(f − 1)/2` jod sakta hai, ya `f[v] < 2` wali values chhod sakta hai. Dono same jawab dete hain. References unhe chhod dete hain, bas isliye ki dry run sirf matter karne wale groups dikhaye.

**Koshish: har badge ke liye `f²` jodna.**

**Lekin ye galat jawab deta hai!** Square `f · f` ordered jode (x, y) ginta hai, aur har visitor ko khud ke saath bhi ginta hai. 3 ke group ke liye ye 3 ki jagah 9 jodta hai. Sample par ye 4 ki jagah 4 + 9 + 1 = 14 print karta hai. Saare alag badges par ye 0 ki jagah `n` print karta hai.

Isi galti ka chhota roop hai `f(f + 1)/2`. Ye jodon `i ≤ j` ki ginti hai, to har visitor phir se ek baar khud ke saath jodi banata hai. Ye har visitor ke liye 1 jodta hai, to jawab plus `n` print karta hai. Sample par ye 4 + 6 = 10 hai.

> **Note:** "Jode" ke liye hamesha size 1 ke group ka case check karo. Akela visitor koi jodi nahi banata, to term 0 honi chahiye. `f(f − 1)/2` 0 deta hai. `f²` 1 deta hai aur `f(f + 1)/2` 1 deta hai. Ye ek check dono galtiyan pakad leta hai.

**Koshish: total ko `int` me rakhna.**

**Lekin ye galat jawab deta hai!** Values `f[v]` `int` me aati hain: wo zyada se zyada 2·10^5 hain. Dikkat `f[v] * (f[v] - 1)` me hai. Agar `f[v]` `int` hai, to ye product 32 bits me nikalta hai. Ye pehli baar `f = 46342` par 2147483647 ke paar jaata hai, jahan asli product 2147534622 hai. 46342 baar pehne gaye ek badge ke saath ek `int` program ne −1073716337 print kiya. 2·10^5 baar pehne gaye ek badge ke saath usne 19999900000 ki jagah 672547168 print kiya.

To C++ me `1LL * f[v] * (f[v] - 1) / 2` aur Java me `(long) f[v] * (f[v] - 1) / 2` likho, aur total ko `long long` ya `long` me rakho. Cast pehle factor par hona chahiye. `(long long)(f[v] * (f[v] - 1))` overflow ho jaane ke baad cast karta hai.

### Kitni memory?

Array me 10^6 + 1 entries hain. Ek `int` 4 bytes ka hai, to ye lagbhag 4 MB hai. Memory limit 256 MB hai, to ye chhota hai. C++ me array ko `static` ya global banao: stack par 4 MB ka local array program crash kar sakta hai, kyunki stack aksar sirf 1 se 8 MB ka hota hai. Java me `new int[1000001]` heap par hai, jo theek hai. Python me 10^6 + 1 chhote numbers ki list lagbhag 8 MB leti hai, ye bhi theek. JavaScript me `Int32Array` 4 MB leta hai.

Ise input se compare karo. Hum 10^6 + 1 counters rakhte hain, tab bhi jab `n` 1 ho. Yahi array ki keemat hai: memory values ki range par nirbhar hai, is par nahi ki values kitni hain. Agar codes 10^9 jitne bade ho sakte, to 10^9 + 1 ints ke array ko lagbhag 4 GB chahiye hota. Tab tum sort karte, ya hash map use karte, jo baad ke chapter me aata hai.

## Code likho

Agar do kadam, gino aur jodo, saaf hain, to ye hissa aasaan hai. Pehle sanity checks:

- Kya array ka size 10^6 + 1 hai, taaki index 10^6 valid ho?
- Kya C++ aur C me array `static` ya global hai?
- Kya har term `f(f − 1)/2` hai, `f²` nahi aur `f(f + 1)/2` nahi?
- Kya product 64 bits me hota hai: C++ me `1LL * f[v] * ...`, Java me `(long) f[v] * ...`?
- Kya total `long long` / `long` hai?
- Kya input tez hai? 2·10^5 numbers: C++ me `ios::sync_with_stdio(false)` aur `cin.tie(nullptr)` lo. Java me `BufferedReader` ke upar `StreamTokenizer` lo, `Scanner` kabhi nahi. `StreamTokenizer` numbers ko `double` me rakhta hai, jo yahan exact hai, kyunki codes zyada se zyada 10^6 hain.

[[code-tabs]]

References sabse bada badge `top` bhi yaad rakhte hain aur doosre loop ko wahin rok dete hain. Speed ke liye iski zaroorat nahi: 10^6 steps ka loop tez hai. Ye bas chhote inputs par loop ko chhota rakhta hai.

## Jaancho aur seekho

Chalo code ko sample `4 2 4 9 4 2` par chalate hain aur array aur total dekhte hain.

[[visual:badge-pairs-dry-run]]

Pehla loop `f[4]` ko 1 karta hai, phir `f[2]` ko 1, phir `f[4]` ko 2, `f[9]` ko 1, `f[4]` ko 3 aur `f[2]` ko 2. Phir doosra loop badges ko kram se dekhta hai. `v = 2` par wo 2 · 1 / 2 = 1 jodta hai. `v = 4` par wo 3 · 2 / 2 = 3 jodta hai, to total 4 hai. Badge 9 ka `f[9]` = 1 hai aur wo kuch nahi jodta. Program 4 print karta hai.

Ab visual ke bina sabse bade test ke baare me socho: 2·10^5 visitors, sabka badge 7. Pehla loop 2·10^5 baar chalta hai aur `f[7]` = 200000 par khatam hota hai. Doosra loop 7 badges dekhta hai aur ek baar 200000 · 199999 / 2 = 19999900000 jodta hai. Brute force ne yahi number paane ke liye 19999900000 comparisons kiye hote.

**Time complexity:** O(n + B), jahan B = 10^6 sabse bada mumkin badge hai. Pehla loop `n` steps hai. Doosra loop zyada se zyada 10^6 steps hai. Milkar ye zyada se zyada lagbhag 1.2·10^6 steps hai.

**Space complexity:** O(B): 10^6 + 1 ints ka array, lagbhag 4 MB.

Dilchasp baatein:

- **Chhoti value range values ko indexes bana deti hai.** Kyunki codes zyada se zyada 10^6 hain, code khud batata hai ki kahan ginna hai. Na search, na sorting.
- **Time ko memory se khareeda ja sakta hai.** Brute force lagbhag koi extra memory nahi aur 2·10^10 steps leta hai. Frequency array 4 MB aur lagbhag 10^6 steps leta hai. Yahan ye sauda bahut achha hai.
- **Wahi formula baar-baar aata hai.** `k(k − 1)/2` ne `even-sum-pairs` me even aur odd jode gine the; yahan ye har badge group ke andar ke jode ginta hai.

Aam galtiyan:

- Saare jodon par double loop: `n = 2·10^5` par TLE.
- `int` total ya `int` product: jab koi badge 46342 baar aaye tab wrap hota hai.
- `f²` ya `f(f + 1)/2`: dono visitor ko khud ke saath jodte hain.
- 10^6 + 1 ki jagah 10^6 size ka array: index 10^6 range ke bahar hai.
- C++ me 4 MB ka local array: stack overflow kar sakta hai.

Is chapter ke related problems: `even-sum-pairs` (wahi ginti sirf 2 groups ke saath, even aur odd) aur `loop-shape-counter` (ye ginna ki double loop kitni baar chalta hai, jo yahan theek `n(n − 1)/2` hai).

Interview follow-ups:

- **Alag badges wale jode gino.** Saare jode minus matching jode: `n(n − 1)/2` minus jawab. Sample ke liye ye 15 − 4 = 11 hai.
- **Kya ek pass me kar sakte ho?** Haan. Visitors ko kram se dekho. `f[x]` me 1 jodne se pehle, maujooda `f[x]` ko jawab me jodo: naya visitor same badge wale har pehle visitor ke saath jodi banata hai. Size `f` ka group tab 0 + 1 + 2 + ... + (f − 1) jodta hai, jo theek `f(f − 1)/2` hai. Ye version har visitor ke baad "ab tak kitne jode?" ka jawab bhi deta hai.
- **Same badge wale triples gino.** Size `f` ka har group `f(f − 1)(f − 2)/6` triples deta hai. `f = 2·10^5` ke liye ye lagbhag 1.3·10^15 hai, 64 bits me abhi bhi theek, par product `f(f − 1)(f − 2)` division se pehle lagbhag 8·10^15 hai. Wo bhi aata hai, kyunki 2^63 lagbhag 9.2·10^18 hai.
- **Agar codes 10^9 tak jaayein to?** Array ko lagbhag 4 GB chahiye hoga. Codes sort karo aur runs O(n log n) me gino, ya code se ginti tak ka hash map use karo.

**Revision card:** barabar values wale jode: har value ko 10^6 + 1 size ke frequency array (lagbhag 4 MB) se gino, phir har value ke liye 64 bits me `f(f − 1)/2` jodo. O(n + 10^6) time. Kabhi `f²` ya `f(f + 1)/2` nahi; kabhi `int` product nahi (wo `f = 46342` se wrap hota hai). Double loop O(n²) hai, `n = 2·10^5` par lagbhag 2·10^10 steps.

**Jab values chhoti hon, to har value ko uska apna index banne do: ek pass ginne ke liye, ek pass jodne ke liye.**
