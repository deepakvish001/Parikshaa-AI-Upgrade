## Samasya

**Ek row me `n` box hain, positive amounts `a[1..n]` ke saath. Front team pehle `x` box leti hai, back team aakhri `y` box leti hai, koi box dono ko nahi jaata (`x + y ≤ n`), aur 2 totals barabar hone chahiye. Aisa sabse bada total print karo.**

```
Input:
5
1 3 1 1 4

Output:
5
```

Front team box 1, 2 aur 3 leti hai: `1 + 3 + 1 = 5`. Back team box 4 aur 5 leti hai: `1 + 4 = 5`. Totals barabar hain, aur har box use ho gaya, to isse bada kuch possible nahi. Hum 5 print karte hain.

## Samasya samjho

Ye ladder problem hai, isliye statement nahi batata ki kaunsa tool use karna hai. Ye jaan-boojhkar hai. Hamara pehla kaam hai statement ko dheere padhna aur kahani ko array ke ek saaf sawaal me badalna.

Front team hamesha ek **prefix** leti hai: box `1..x`. Wo ek box chhodkar agla nahi le sakti, kyunki wo entrance se chalti hai. Back team hamesha ek **suffix** leti hai: box `n - y + 1..n`. To ek split bas numbers ka ek pair `(x, y)` hai, aur totals ye hain

```
front(x) = a[1] + a[2] + ... + a[x]
back(y)  = a[n] + a[n - 1] + ... + a[n - y + 1]
```

Split tab allowed hai jab `x + y ≤ n`, taaki 2 tukde overlap na karein. Wo fair hai jab `front(x) = back(y)`. Hume sabse bada fair total chahiye.

Wo details pakki karte hain jo output tay karti hain:

- **`x = 0` aur `y = 0` hamesha allowed hai**, aur dono totals 0 hain. To jawab kabhi gayab nahi hota; sabse bura case 0 hai.
- **Beech ke box reh sakte hain.** Har box use karna zaroori nahi. Sample 3 me beech ke 3 box rehte hain.
- **Ek box do baar nahi gina ja sakta.** Yahi niyam problem ko dilchasp banata hai. Iske bina `x = y = n` hamesha fair hota (dono totals poori row).
- **Hum total print karte hain, pair `(x, y)` nahi.** To agar 2 split same total dete hain, to farq nahi padta ki humne kaunsa dhoondha.

Hal ka dhaancha, hal jaanne se pehle:

```
read a -> look at prefix totals and suffix totals -> find equal pairs with x + y <= n -> print the largest
```

### Input ke baare me sawaal

- Kitne box? **1 se 2 · 10^5 tak.**
- Ek box me kitne rupaye? **1 se 10^9 rupaye tak. Kabhi 0 nahi aur kabhi negative nahi.** Ye yaad rakho; yahi chaabi banega.
- Ek total kitna bada ho sakta hai? **Lagbhag `10^5 · 10^9 = 10^14` tak.** Iske liye C++ me `long long` aur Java me `long` chahiye. 10^9 ke 3 box bhi 3 · 10^9 banate hain, jo `int` me nahi samaata.

### Output ke baare me sawaal

- Kya hamesha jawab hai? **Haan.** Kuch na lena fair hai.
- Kya `n` bada hone par bhi jawab 0 ho sakta hai? **Haan.** Agar amounts `1 2 4 8 16` jaise hain, to koi prefix total kabhi suffix total ke barabar nahi hota, sirf 0 par ya poori row par.
- Kya kai output sahi ho sakte hain? **Nahi.** Ye ek hi number hai.

> **Note:** Ladder problem me tareeka dhoondhne se pehle wo facts likho jo statement deta hai. Yahan 3 facts kaam ke hain: tukde ek prefix aur ek suffix hain, wo overlap nahi kar sakte, aur har amount positive hai. Har fact code ki ek line banega.

Ab hum task jaante hain. Chalo hal dhoondhte hain.

## Hal tak pahuncho

Pehle kuch cases haath se nikaalte hain.

**Example 1:** `1 3 1 1 4` → `5`.

**Kyun ye example?** Sabse accha split har box use karta hai: team theek beech me milti hain. Jo hal team ke milne wale pal ko check karna bhool jaata hai, wo ise chhod dega.

**Example 2:** `1 2 4` → `0`.

**Kyun ye example?** Totals 7 aur 7 barabar hain, par sirf tab jab dono team teeno 3 box lein. Jo hal team ko cross karne deta hai wo 7 print karta hai. Asli jawab 0 hai.

**Example 3:** `3 1 2 4 1 2` → `3`.

**Kyun ye example?** Aage ek barabar pair 10 aur 10 hai (front 4 box leti hai, back 5), par `4 + 5 = 9 > 6`. To sabse accha asli split chhota hai, aur beech ke box rehte hain.

Example 1 par index 0 se shuru karte hain aur totals ki dono lists likhte hain:

```
x:         0  1  2  3  4  5
front(x):  0  1  4  5  6 10

y:         0  1  2  3  4  5
back(y):   0  4  5  6  9 10
```

Ab `x + y ≤ 5` ke saath barabar values dhoondho:

- `front(0) = back(0) = 0`, `0 + 0 = 0`. Allowed.
- `front(2) = back(1) = 4`, `2 + 1 = 3`. Allowed.
- `front(3) = back(2) = 5`, `3 + 2 = 5`. Allowed. Ye hamara jawab hai.
- `front(4) = back(3) = 6`, `4 + 3 = 7 > 5`. Allowed nahi: box 3 aur 4 dono team ke paas jaate.
- `front(5) = back(5) = 10`, ye bhi allowed nahi.

To jawab 5 hai. 2 lists ko phir dekho: **dono strictly increasing hain.** Ye kismat nahi hai. Har amount kam se kam 1 hai, to har extra box total ko bada karta hai. Statement ka yahi clue tool ki taraf ishaara karta hai. "Positive values" plus "ek tukda left se aur ek tukda right se" **dono siron se two pointers** ki classic setting hai, two pointers wale chapter se.

Observations:

- **Ek split ek pair `(x, y)` hai.** Lagbhag `n^2 / 2` allowed pairs hain.
- **Totals ki dono lists strictly increasing hain**, kyunki har amount positive hai.
- **Har `x` ke liye zyada se zyada 1 `y` hai jisme `back(y) = front(x)`.** Strictly increasing list me koi value repeat nahi hoti.
- **Jab `x` badhta hai, matching `y` bhi sirf badh sakta hai.** Bade front total ko bada back total chahiye.

### Brute force

Seedha tareeka har pair aazmata hai.

```
build front[0..n] and back[0..n]
best = 0
for x = 0 to n:
    for y = 0 to n - x:
        if front[x] == back[y]: best = max(best, front[x])
print best
```

Ye saaf taur par sahi hai: ye har allowed split dekhta hai. Kitna slow hai? Har `x` ke liye ye `y` ki `n - x + 1` values aazmata hai, to kul lagbhag `n^2 / 2` pairs. `n = 2 · 10^5` par ye **2 · 10^10 comparisons** hain. Tez C++ bhi ek second me lagbhag 10^9 simple steps karta hai, to isme lagbhag 20 seconds lagenge, aur limit 1 second hai. Brute force chhote tests ke liye hamara `brute.py` hai, aur hamare tests iske C++ version ko time out karwaate hain.

Beech ka ek kadam bhi hai: har `x` ke liye sorted `back` list par binary search se matching `y` dhoondho. Ye O(n log n) hai aur kaafi tez hai. Par observation "matching `y` sirf badhta hai" kuch aur simple deta hai, bina kisi search ke.

### Optimal

Socho ki 2 team sach me kaam kar rahi hain. Dono total 0 se shuru karti hain. Har pal ek team peeche hoti hai (chhota total) ya dono barabar hoti hain.

**Niyam: jo team peeche hai wo apna agla box leti hai.** Agar barabar hain, to front team ko chalne do (koi bhi choice chalegi). Har baar jab 2 totals barabar hon, hamare paas ek fair split hai, aur hum uska total record karte hain. Kyunki totals sirf badhte hain, aakhri record kiya fair total sabse bada hai.

"Jo team peeche hai wo chale" kabhi fair split kyun nahi chhodta? Maan lo front total `F` hai, back total `B`, aur `F < B`. Kya current back count `y` kisi bade `x'` ke saath fair split `(x', y)` ka hissa ho sakta hai? Shayad. Par kya current front count `x` kisi fair split `(x, y')` ka hissa ho sakta hai? Sirf `back(y') = F < B = back(y)` ke saath, to `y' < y`. Aur har chhote `y'` ko hum pehle hi paar kar chuke, jab back team ke paas kam tha. To `x` khatam ho chuka; front team ko chalana safe hai. Yahi argument ulti taraf bhi chalta hai. To walk har fair pair `(x, y)` se kram me guzarti hai, jaise 2 sorted lists ko merge karna aur barabar values par rukna.

Kab rukna hai? Har move 1 aur box leta hai, to har move ke baad `x + y` theek 1 se badhta hai. Jab `x + y = n`, har box le liya gaya aur koi team aur nahi le sakti. **Wahi hum rukte hain, par us pal totals ko 1 aakhri baar check karna zaroori hai,** kyunki team theek beech me mil sakti hain, jaise Example 1 me.

Example 1, `1 3 1 1 4`, par chalte hain, jahan `front` aur `back` liye gaye box ginte hain:

- Shuru: `fsum = 0`, `bsum = 0`. Barabar, to `best = 0`.
- `fsum ≤ bsum`, front box 1 leti hai: `fsum = 1`.
- `fsum > bsum`, back box 5 leti hai: `bsum = 4`.
- `fsum ≤ bsum`, front box 2 leti hai: `fsum = 4`. Barabar, to `best = 4`.
- Barabar, front box 3 leti hai: `fsum = 5`.
- Back peeche hai, back box 4 leti hai: `bsum = 5`. Barabar, to `best = 5`.
- `front + back = 3 + 2 = 5 = n`. Har box le liya. Ruko.

Hum 5 print karte hain. Fair pal 0, 4 aur 5 the, theek wahi allowed barabar pairs jo humne haath se dhoondhe.

Aur Example 2, `1 2 4`:

- Shuru me 0 par barabar, `best = 0`.
- Front 1 leti hai: `fsum = 1`. Back 4 leti hai: `bsum = 4`. Front 2 leti hai: `fsum = 3`.
- `front + back = 3 = n`. Ruko. `3 ≠ 4`, to `best` 0 hi rehta hai.

Hum kabhi "7 aur 7" wali state tak nahi pahunchte, kyunki uske liye 3 se zyada box chahiye. Badhiya.

**Ye sahi kyun hai?** Walk pairs `(x, y)` ko `x + y = 0, 1, 2, ..., n` ke kram me dekhti hai, har step par ek, hamesha peeche wali team ko chalaate hue. Upar ke argument se, `x + y ≤ n` wala har fair pair dekha jaata hai. Hum har dikhne wala fair total record karte hain, aur totals sirf badhte hain, to aakhri `best` sabse bada fair total hai.

Ab lalchaane wale galat mod.

Pehla hai loop me overlap ka niyam bhool jaana. Ye likhna natural lagta hai: "jab tak front team ke paas box hain aur back team ke paas box hain, loop chalao", yaani `while (front < n && back < n)`. Example 1 par ye loop 5 box par nahi rukta. Ye aage `fsum = 6, bsum = 6` tak jaata hai (box 3 aur 4 ab dono team ke hain) aur aakhir me `10 = 10` tak, dono ke liye poori row. **Par ye galat jawab deta hai!** Ye 5 ki jagah 10 print karta hai. Seekh: rukne ka niyam `front + back == n` hai, wo pal jab team milti hain. Akeli ek team ka khatam hona bahut der hai.

Doosra galat mod hai "sirf move se pehle check" wala loop:

```
while (front + back < n):
    if fsum == bsum: best = fsum
    move the team that is behind
```

Ye saaf dikhta hai, aur Example 2 aur Example 3 pass karta hai. Par Example 1 me fair pal `5 = 5` aakhri move ke turant baad aata hai, jab `front + back` 5 ho jaata hai. Ab loop ki condition false hai, to hum bina check kiye nikal jaate hain. Ye 4 print karta hai. Seekh: jab ek loop state badalta hai aur phir rukta hai, to **aakhri state** ko bhi check chahiye. Check ko ek endless loop ke upar rakho, break se pehle, jaise hamara code karta hai.

> **Note:** Milne wale pointers ke saath hamesha pucho: "Kya wo state jahan wo milte hain, ek valid jawab hai?" Yahan hai (`x + y = n` allowed hai). Doosre problems me nahi hota (same element par 2 pointers). Ise soch-samajhkar tay karo, aur ek test jodo jisme jawab theek milne ke point par ho.

Teesra jaal `int` hai. 10^9 ke 4 box ke saath, 2 box ke baad front total 2 · 10^9 ho jaata hai, jo `2^31 - 1 = 2147483647` se upar hai. Java me `int` wrap hokar negative number ban jaata hai, comparison `fsum <= bsum` bekaar result deta hai, aur program 2000000000 ki jagah 1000000000 print karta hai. Ye is stage ki 10 aam galtiyon me galti 1 hai: overflow. Dono totals ke liye `long long` / `long` use karo.

**C++: dono siron se two pointers, 64-bit totals.**

```cpp
int front = 0, back = 0;
long long fsum = 0, bsum = 0, best = 0;
while (true) {
    if (fsum == bsum) best = fsum;
    if (front + back == n) break;
    if (fsum <= bsum) { fsum += a[front]; front++; }
    else { back++; bsum += a[n - back]; }
}
cout << best << "\n";
```

Yahan array 0-based hai. Front team ka agla box `a[front]` hai. Back team ne `back` box liye hain, to `back++` ke baad uska naya box `a[n - back]` hai: `back = 1` ke saath wo `a[n - 1]` hai, aakhri box. Pointer `front` kabhi `n - back` ko paar nahi karta, kyunki hum `front + back == n` hote hi ruk jaate hain.

**Java: yahi `long` ke saath.**

```java
int front = 0, back = 0;
long fsum = 0, bsum = 0, best = 0;
while (true) {
    if (fsum == bsum) best = fsum;
    if (front + back == n) break;
    if (fsum <= bsum) { fsum += a[front]; front++; }
    else { back++; bsum += a[n - back]; }
}
System.out.println(best);
```

Amounts ko `long[]` me rakho aur `in.nextLong()` se padho, taaki har jod 64 bits me ho.

## Code likho

Agar walk saaf hai, to code chhota hai. Pehle sanity checks:

- Kya `fsum`, `bsum` aur `best` 64-bit hain?
- Kya barabari ka check break se **pehle** chalta hai, taaki milne wali state check ho?
- Kya rukne ka niyam `front + back == n` hai, "ek team khatam" nahi?
- Jab totals barabar hon, kya theek 1 team chalti hai, taaki loop hamesha aage badhe?
- Kya back team ke box ka index sahi hai (`back++` ke baad `a[n - back]`, 0-based)?

[[code-tabs]]

Saare 5 programs ek hi walk karte hain: fair pal check karo, agar har box le liya to ruko, warna peeche wali team ko box do. C, C++ aur Java 64-bit integers use karte hain. JavaScript numbers 2^53 tak exact hain, lagbhag 9 · 10^15, to 10^14 tak ke totals safe hain. Java input `In` reader se padhta hai, kyunki `Scanner` se 2 · 10^5 numbers slow honge.

## Jaancho aur seekho

Example 1 par code chalaate hain aur dekhte hain ki 2 team baari-baari kaise chalti hain.

[[visual:teams-dry-run]]

Front team box 1, 2 aur 3 leti hai, back team box 5 aur 4, aur fair pal 0, 4 aur 5 hain. Walk tab khatam hoti hai jab team milti hain, `best = 5` ke saath.

**Time complexity:** O(n). Har step 1 box leta hai, aur zyada se zyada `n` steps hain. `n = 2 · 10^5` par ye 2 · 10^5 steps hain, brute force ke 2 · 10^10 ke saamne.

**Space complexity:** amounts rakhne ke liye O(n). Walk ko khud sirf kuch variables chahiye.

Dilchasp observations:

- **Positive values totals ko sorted bana deti hain.** Yahi ek fact `n^2` pairs ki search ko ek walk me badal deta hai.
- **"Jo side peeche hai use chalao"** wahi idea hai jo 2 sorted lists merge karne ka. Barabar values milti hain; chhoti values aage badhti hain.
- **Milne ka point ek asli state hai.** Jawab har box use kar sakta hai, to aakhri state check honi chahiye.
- **Non-overlap hi rukne ka niyam hai.** Ye alag filter nahi; ye theek wahi pal hai jab walk khatam hoti hai.

Humne kaise test kiya:

- Brute force ne, har pair aazmakar, har chhota test check kiya.
- Wo tests jinme pehle aadhe aur doosre aadhe me same amounts shuffled kram me hain, jawab ko har box use karwaate hain; wo chhoote hue aakhri check ko pakadte hain.
- Mirror tests, jinme doosra aadha pehle aadhe ka ulta hai, har step par barabar totals rakhte hain, to cross karne wali team bahut bade "fair" totals paati hain; wo overlap bug pakadte hain.
- 10^9 ke amounts wale tests totals ko 2^31 - 1 se paar le jaate hain; wo `int` pakadte hain.
- `n = 2 · 10^5` wale tests all-pairs version se lagbhag 2 · 10^10 comparisons karwaate hain.
- Chhote cases: 1 box (jawab 0), 2 barabar box, aage ya beech me ek bahut bhara box.

Aam galtiyan (tool S4 ke chapter "Two pointers: O(n) with two fingers" se aata hai):

- Team ko cross karne dena (`while front < n and back < n`).
- Barabari sirf move se pehle check karna, aur milne wali state chhod dena.
- Totals ko `int` me rakhna (overflow, is stage ki list ki galti 1).
- Pointer chalaane se pehle back box padhna: `back++` se pehle `bsum += a[n - back]` ke saath pehla padha gaya back box `a[n]` hai, 0-based array ke end se 1 aage.
- Ye sochna ki jawab har box use karega, aur total even hone par `total / 2` print kar dena.

Is chapter ke related problems: `staircase-gift-sets` (ek stretch jo budget ke andar badhta aur sikudta hai), `three-tents-close` (ek left end jo sorted line par right end ke peeche chalta hai), aur `march-past-house-pattern` (fixed length ka stretch jiska count khiskta hai).

Interview follow-ups:

- **Agar amounts 0 ho sakein to?** Tab totals sirf non-decreasing hain, aur ek total repeat ho sakta hai. Wahi walk phir bhi chalti hai: har total jo dono taraf aata hai, uske liye ye sabse chhote `x` aur sabse chhote `y` tak pahunchti hai jo use dete hain, aur agar kisi allowed split ka wo total hai, to ye sabse chhota pair bhi allowed hai. Bharosa karne se pehle `0 1 0 1` par check karo.
- **Agar amounts negative ho sakein to?** Totals sorted nahi rehte, aur walk toot jaati hai. Har prefix total se us sabse chhote `x` tak ka map rakho jo use deta hai, phir har `y` ke liye `back(y)` dhoondho aur `x + y ≤ n` check karo. Ye O(n log n) hai, ya hashing ke saath O(n).
- **Agar hume sabse bade total ke liye sabse kam box wala split chahiye to?** Walk har fair total ko uske sabse chhote `x + y` par paati hai, kyunki dono lists strictly increasing hain; har total ka sirf 1 pair hai.
- **Agar 3 team hon: front, middle aur back, aur teeno 3 barabar hon to?** Tab middle tukda `x` aur `y` se tay hai; prefix sums ke saath walk ke har fair `(x, y)` ko O(1) me test kar sakte ho.
- **Kya array store kiye bina kar sakte ho?** Sirf ek taraf se aane wale stream ke liye nahi, kyunki back team ko aakhri box pehle chahiye. Random access ke saath walk ko sirf O(1) extra memory chahiye.

**Revision card:** dono sums 0 se shuru; chhota wala apna agla item leta hai; jab bhi barabar hon, sum record karo; `front + back == n` par ruko, aakhri check ke baad; 64-bit sums; O(n).

**Jab values positive hon aur tukde dono siron se aayein, to jo side peeche hai use chalao: 2 pointers har barabar pair se guzarte hain, aur jahan wo milte hain wo jagah bhi jawab ka hissa hai.**
