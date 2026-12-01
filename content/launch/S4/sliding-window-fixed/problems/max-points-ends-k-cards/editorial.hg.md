## Samasya

**`n` cards ki ek line di hai, points `p[1..n]` ke saath (kuch negative ho sakte hain), aur ek number `k`. Theek `k` cards lo, har baar jo bacha hai uske baayein sire ya daayein sire se. Liye gaye cards ka sabse bada mumkin jod print karo.**

```
Input:
7 3
8 -2 -1 7 4 6 -3

Output:
11
```

Meena baayein se 8 leti hai. Phir daayein se -3 leti hai, jisse 6 khul jaata hai, aur 6 bhi le leti hai. Uska score `8 + (-3) + 6 = 11` hai. Siron se 3 cards lene ka koi aur tareeka isse zyada score nahi deta.

## Samasya samjho

Turant code par mat koodo. Game choices ki ek series jaisa dikhta hai, baayan ya daayan, 3 baar, 1000 baar, aur ye bahut saare cases lagte hain. Pehle dekhte hain ki kisi bhi series ka aakhri nateeja kaisa dikhta hai.

Jab bhi Meena baayein se leti hai, line ka baayan kinaara 1 card daayein khisakta hai. Jab bhi wo daayein se leti hai, daayan kinaara 1 card baayein khisakta hai. To `k` picks ke baad, agar unme se `i` baayein se the:

- usne **pehle `i` cards** liye, `p[1..i]`,
- aur **aakhri `k - i` cards**, `p[n - k + i + 1..n]`.

Picks ka kram maayne nahi rakhta, sirf ye ki har side se kitne aaye. Baayan, daayan, baayan wahi cards deta hai jo baayan, baayan, daayan. To sirf **`k + 1` mumkin nateeje** hain: `i = 0, 1, ..., k`.

Ab tasveer palto. Table par kya bachta hai? 2 liye gaye hisson ke beech ke cards: `p[i + 1..i + n - k]`. Ye **`m = n - k` lagaatar cards ka 1 block** hai. Aur

```
score = (sum of all cards) - (sum of the block left on the table)
```

Total fixed hai. To sabse accha score **`m` cards ke sabse chhote jod wale block ko chhodne** se aata hai. Line me fixed length ka block, sabse chhote jod ke liye scan kiya gaya: ye ek **fixed-size sliding window** hai, size `n - k` ki, `k` ki nahi.

Kitne blocks? `m` cards ka block position 1 se `n - m + 1 = k + 1` tak shuru ho sakta hai, wahi `k + 1` nateeje jo humne gine, har `i` ke liye ek.

Hal ka dhaancha, hal jaanne se pehle:

```
read p -> total = sum of all -> slide a window of m = n - k -> keep the smallest sum -> print total - smallest
```

> **Note:** Jab tumhe line ke 2 siron se cheezein leni hon, to jo bachta hai use dekho. Liya gaya hissa 2 tukde hai, bacha hissa line me 1 block hai, aur 1 block theek wahi hai jo sliding window sambhaalti hai.

### Input ke baare me sawaal

- Kitne cards? **1 se 2 · 10^5 tak.**
- Kitne lene hain? **1 se `n` tak.** `k = n` allowed hai: Meena sab le leti hai, aur bache block ki **length 0** hai.
- Points kitne bade? **-10^9 se 10^9 tak.** Penalty cards negative hain, aur unhe lena pad sakta hai.
- Score kitna bada ho sakta hai? **Size me `n · 10^9 = 2 · 10^14` tak.** Iske liye C++ me `long long` aur Java me `long` chahiye. 10^9 ke 3 cards hi 3 · 10^9 bana dete hain.

### Output ke baare me sawaal

- Kya hamesha jawab hai? **Haan.** `k ≤ n`, to picks hamesha mumkin hain.
- Kya score negative ho sakta hai? **Haan,** jab `k` cards lene ke har tareeke me penalties baaki se bhaari hon.
- Kya Meena koi pick chhod sakti hai? **Nahi.** Theek `k` cards, chahe wo nuksaan karein.

Har sawaal code me dikhta hai: 64-bit type, `k = n` par khaali block, aur ye baat ki window ka size `n - k` hai.

Ab task pata hai. Chalo hal dhoondhte hain.

## Hal tak pahuncho

Chalo pehle kuch cases haath se nikaalte hain.

**Example 1:** `n = 7, k = 3`, cards `8 -2 -1 7 4 6 -3` → `11`.

**Kyun ye example?** Sabse accha jawab sides milaata hai: 1 card baayein se aur 2 daayein se. Lagaatar sabse acche 3 cards, `7 4 6` 17 ke saath, beech me baithe hain jahan Meena pahunch nahi sakti. Aur har baar bada sira lene par sirf 5 milta hai.

**Example 2:** `n = 4, k = 4`, cards `3 -5 2 1` → `1`.

**Kyun ye example?** `k = n`: har card liya jaata hai, penalty card bhi, aur table par kuch nahi bachta. Bacha block khaali hai. Jo code length 0 ka block nahi sambhaal sakta wo yahan toot ta hai.

**Example 3:** `n = 5, k = 2`, cards `1 9 2 3 4` → `10`.

**Kyun ye example?** 9 card 1 ke peeche chhupa hai. Bada sira 4 hai, phir 3, jo 7 deta hai. Pehle chhota 1 lene se 9 ka raasta khulta hai, aur 10 milta hai.

Chalo Example 1 par index 0 se shuru karke har split ki list banate hain. Yahan `i` baayein se liye gaye cards ki sankhya hai:

- `i = 0`: daayein ke 3 cards `4 + 6 + (-3) = 7`.
- `i = 1`: baayein `8`, daayein ke 2 cards `6 + (-3)`, total `11`.
- `i = 2`: baayein `8 + (-2)`, daayein ka 1 card `-3`, total `3`.
- `i = 3`: baayein ke 3 cards `8 + (-2) + (-1) = 5`.

Sabse bada 11 hai, `i = 1` par. Ab yahi 4 cases doosri taraf se. Saare 7 cards ka total `8 - 2 - 1 + 7 + 4 + 6 - 3 = 19` hai, aur `m = 7 - 3 = 4` cards bachte hain. 0-based positions me bache blocks ye hain:

- cards 0 se 3, `8 -2 -1 7`: `12`, score `19 - 12 = 7`.
- cards 1 se 4, `-2 -1 7 4`: `8`, score `19 - 8 = 11`.
- cards 2 se 5, `-1 7 4 6`: `16`, score `19 - 16 = 3`.
- cards 3 se 6, `7 4 6 -3`: `14`, score `19 - 14 = 5`.

Scores 7, 11, 3, 5 splits se 1 ke badle 1 match karte hain: 0-based index `s` par shuru hone wala block wahi hai jo tab bachta hai jab baayein se `s` cards liye gaye. Sabse chhota block, 8, sabse accha score deta hai, 11.

Observations:

- **Sirf har side ki ginti maayne rakhti hai,** kram nahi. Isse `k + 1` nateeje bachte hain.
- **Jo bachta hai wo `n - k` cards ka 1 block hai.** Uski shuruaat baayein se liye gaye cards ki sankhya hai.
- **Sabse accha score = total - sabse chhota block.** Ek cheez ko maximise karna uske complement ko minimise karna hai.
- **`k = n` par block khaali hai.** Uska jod 0 hai, aur jawab total hai.

### Brute force

Seedha tareeka har split aazmata hai aur liye gaye cards shuru se jodta hai.

```
best = -infinity
for i = 0 to k:
    s = 0
    for j = 0 to i - 1:          s = s + p[j]     // left part
    for j = n - (k - i) to n - 1: s = s + p[j]    // right part
    best = max(best, s)
print best
```

Ye saaf taur par sahi hai: saare `k + 1` nateeje aazmata hai aur har ek ke theek wahi cards jodta hai.

Ye kitna dheema hai? `k + 1` me se har split `k` cards jodta hai, to lagbhag `k^2` jod. `k = 10^5` ke liye ye **10^10 jod** hai, aur `k = 2 · 10^5` ke liye 4 · 10^10. Limit 1 second hai, jo 10^8 ke kuch guna simple kadam allow karti hai. Hamare bade tests `k` ko 10^5 aur usse zyada rakhte hain, to ye sach me time out hota hai.

> **Note:** Yahan brute force ki cost `k` par nirbhar hai, `n` par nahi. Bahut bade `n` par chhote `k` wala test use bilkul nuksaan nahi karta. Use pakadne ke liye bade tests ko bada `k` chahiye.

### Optimal

Hume `m = n - k` lagaatar cards ka sabse chhota jod chahiye. Padosi blocks `m - 1` cards share karte hain, to hum slide karte hain: 0-based index `i` par khatam hone wala block `i - m + 1` se `i` tak hai. `i - 1` par khatam hone wale block se `i` par khatam hone wale block par jaate waqt, card `i` andar aata hai aur card `i - m` bahar jaata hai:

```
win = win + p[i] - p[i - m]
```

Pehla block cards `0..m-1` hai, seedhe loop se bana. Phir `i` `m` se `n - 1` tak chalta hai. Isse `1 + (n - m) = k + 1` blocks milte hain, jitne humne socha tha.

`m = 0` ka kya? Pehla loop 0 baar chalta hai, to `win = 0` aur `low = 0`. Slide loop me `p[i] - p[i - 0]` hamesha 0 hai, to `win` 0 rehta hai. Jawab `total - 0 = total` hai. Yahi code `k = n` ko bina special case ke sambhaal leta hai, jab tak wo 0 se neeche ka index kabhi nahi padhta.

Chalo Example 1 chalate hain. `total = 19`, `m = 4`. Pehla block `8 - 2 - 1 + 7 = 12` hai, to `low = 12`.

- `i = 4`: andar `p[4] = 4`, bahar `p[0] = 8`. `win = 12 + 4 - 8 = 8`. Chhota, `low = 8`.
- `i = 5`: andar `p[5] = 6`, bahar `p[1] = -2`. `win = 8 + 6 + 2 = 16`. Chhota nahi.
- `i = 6`: andar `p[6] = -3`, bahar `p[2] = -1`. `win = 16 - 3 + 1 = 14`. Chhota nahi.

`low = 8`, aur hum `19 - 8 = 11` print karte hain. Block ke jod 12, 8, 16, 14 bilkul wahi hain jo humne haath se jode the.

Example 3 ko ek doosra, chhota run dena chahiye, kyunki wahan greedy ka jaal aur window milte hain. Cards `1 9 2 3 4` hain, `k = 2`, to `m = 3` cards bachte hain aur `total = 19`. Pehla block `1 + 9 + 2 = 12` hai, to `low = 12`.

- `i = 3`: andar `p[3] = 3`, bahar `p[0] = 1`. `win = 12 + 3 - 1 = 14`. Chhota nahi.
- `i = 4`: andar `p[4] = 4`, bahar `p[1] = 9`. `win = 14 + 4 - 9 = 9`. Chhota, `low = 9`.

Hum `19 - 9 = 10` print karte hain. Sabse chhota block `2 3 4` hai, aakhri 3 cards, to Meena pehle 2 cards rakhti hai, `1` aur `9`. Dekho window kya "dekhti" hai: wo kabhi nahi poochti ki kaunsa sire ka card bada hai. Wo sirf poochti hai ki beech ka kaunsa block peeche chhodna sabse sasta hai, aur us sawaal me koi jaal nahi.

**Ye sahi kyun hai?** `k` picks ki koi bhi series baayein se kuch `i` cards aur daayein se `k - i` leti hai, aur theek wahi `m` cards ka block chhodti hai jo 0-based `i` par shuru hota hai. `k + 1` me se har block is tarah chhoda ja sakta hai. To mumkin scores theek saare blocks par `total - block` hain, aur sabse bada total minus sabse chhota block hai. Slide har block ko ek baar dekhti hai, aur `low` sabse chhota rakhta hai.

Ab lalchaane wale galat mod.

Pehla hai **greedy: har baar bada sira lo.** Sahi lagta hai, kyunki har pick us waqt sabse acchi dikhti hai. Example 1 par ye 8 leta hai (8 vs -3), phir -2 (-2 vs -3), phir -1, aur score 5. **Par ye galat jawab deta hai!** Sahi jawab 11 hai. Greedy 2 sire ke cards se aage kabhi nahi dekhta, to ye nahi dekh sakta ki bura -3 lene se 6 khulta hai. Example 3 doosri side par yahi jaal dikhata hai: chhota 1 ek 9 chhupata hai. Seekh: jab abhi ki choice ye badalti hai ki baad me tum kahan pahunch sakte ho, to local best kaafi nahi. Yahan "complement dekho" wali chaal game ko ek seedhe scan me badal deti hai.

Doosra galat mod hai **size `k` ki window slide karna**. Chapter windows ke baare me hai, samasya `k` kehti hai, to `k` slide karo. Ye lagaatar sabse acche `k` cards print karta hai, Example 1 par 17, `7 4 6` se. Par Meena siron se leti hai, aur ye 3 cards beech me hain. Window ko jo **bachta** hai use dhakna chahiye, to uska size `n - k` hai.

Teesra galat mod hai **`k = n` bhool jaana**. Block sum likhne ka ek aam tareeka inclusive prefix use karta hai, `pre[i] = p[0] + ... + p[i]`, aur formula `pre[s + m - 1] - pre[s - 1]`. `m = 0` aur `s = 0` par ye `pre[-1]` padhta hai. Java me ye crash hai; C++ me ye kachra padhta hai. Apne window code ko hamesha samasya ki sabse chhoti window se test karo, yahan 0.

> **Note:** Window ka size 0 ho sakta hai. Submit karne se pehle apna code dimaag me `m = 0` ke saath chalao: kaunse loops chalte hain, kaunse indices padhe jaate hain? `win += p[i] - p[i - m]` jaisi slide, `0..m-1` par pehle loop ke saath, ise muft me sambhaal leti hai.

**C++: total, phir `n - k` ka sabse chhota block, `long long` me.**

```cpp
long long total = 0;
for (int i = 0; i < n; i++) total += p[i];
int m = n - k;
long long win = 0;
for (int i = 0; i < m; i++) win += p[i];
long long low = win;
for (int i = m; i < n; i++) {
    win += p[i] - p[i - m];
    if (win < low) low = win;
}
cout << total - low << "\n";
```

`k = n` par `m` 0 hai: pehla loop kuch nahi karta, slide wahi card jodti aur hataati hai, aur `low` 0 rehta hai.

**Java: yahi `long` ke saath.**

```java
long total = 0;
for (int i = 0; i < n; i++) total += p[i];
int m = n - k;
long win = 0;
for (int i = 0; i < m; i++) win += p[i];
long low = win;
for (int i = m; i < n; i++) {
    win += p[i] - p[i - m];
    if (win < low) low = win;
}
System.out.println(total - low);
```

`p` ko `long[]` me rakho, taaki `p[i] - p[i - m]` aur har jod 64 bits me ho.

## Code likho

Agar "jo bachta hai use dekho" wala idea saaf hai, to code bahut chhota hai. Pehle sanity checks:

- Kya window ka size `n - k` hai, `k` nahi?
- Kya hum **sabse chhota** window sum rakhte hain, aur `total - smallest` print karte hain?
- Kya pehla block `0..m-1` dhakta hai, aur kya slide `i = m` se shuru hoti hai?
- Kya code `m = 0` ke saath chalta hai, index -1 padhe bina?
- Kya `total`, `win` aur `low` 64-bit hain?

[[code-tabs]]

Saare 5 programs total ko 1 pass me jodte hain, pehla block banate hain, phir har card par 1 jod aur 1 ghataav se use slide karte hain. C++, Java aur C 64-bit integers use karte hain. JavaScript numbers 2^53 tak exact hain, lagbhag 9 · 10^15, to 2 · 10^14 ke jod safe hain. Java input `In` reader se padhta hai, kyunki `Scanner` se 2 · 10^5 numbers dheeme honge.

## Jaancho aur seekho

Chalo code ko Example 1 par chalate hain aur bache block ko slide hote dekhte hain.

[[visual:left-over-block-dry-run]]

Total 19 hai. 4 cards ke blocks ka jod 12, 8, 16 aur 14 hai. Sabse chhota 8 hai, to score 11 hai.

**Time complexity:** O(n). Total ke liye 1 pass, pehle block ke liye `m` kadam, aur `k` slide ke kadam. `n = 2 · 10^5` ke liye ye lagbhag 4 · 10^5 kadam hai, jabki `k = 10^5` par brute force ke 10^10.

**Space complexity:** cards rakhne ke liye O(n). Window ko sirf `win` aur `low` chahiye.

Dilchasp observations:

- **2 siron se lena = 1 block chhodna.** Complement choices ke game ko ek window scan me badal deta hai.
- **Window ka size `n - k` hai.** Samasya me sirf ye mat padho ki kya liya jaata hai, ye bhi padho ki kya bachta hai.
- **Khaali window ek asli case hai.** `k = n` par block ki length 0 aur jod 0 hai.
- **Greedy isliye fail hota hai kyunki ek pick agle options badal deti hai.** Chhota card bade ko chhupa sakta hai.

Humne ise kaise test kiya:

- Brute force ne, jo har split aazmata hai, har chhota test check kiya.
- Jin tests me ek sire par khaali cards ke peeche bada card chhupa hai wo greedy ko pakadte hain.
- Jin tests me lagaatar sabse acche `k` cards beech me hain wo size `k` ki window ko pakadte hain.
- `k = n` wale tests, chhote aur bade, us code ko pakadte hain jo khaali block nahi sambhaal sakta.
- Size me 2^31 se bade scores wale tests 32-bit total ko pakadte hain.
- `n = 2 · 10^5` aur 10^5 se upar `k` wale tests brute force se 10^10 ya usse zyada jod karwaate hain.

Aam galtiyan:

- Har baari bada sira lena.
- `n - k` ki jagah size `k` ki window slide karna.
- Sabse chhoti ki jagah sabse badi window rakhna.
- `k = n` par `pre[-1]` ya 0 se neeche ka koi aur index padhna.
- Jod ko `int` me rakhna.

Is chapter ki related problems: `window-sums-printout` (har window ka jod print karo, yahi slide), `calm-k-minutes-trick` (banaayi gayi values par window, plus ek fixed hissa) aur `two-windows-max-total` (2 windows jo overlap nahi kar sakti).

Interview follow-ups:

- **Agar ye bhi print karna ho ki baayein se kitne cards aaye?** Sabse chhote block ka start index hi wo sankhya hai. `low` update karte waqt use rakh lo.
- **Agar daayein se liya gaya har card 1 extra point le le?** Baayein se `i` cards ke saath score `total - block - (k - i)` hai, aur `i` block ki shuruaat hai. Slide phir bhi chalti hai: har block ke saath start index rakho aur `total - win - (k - start)` compare karo.
- **Agar line ek circle ho?** Tab liye gaye cards circle me `k` ka 1 block hain. Do baar likhi line par `k` ki window slide karo, aur sabse badi rakho.
- **Agar ek hi line par bahut saare sawaal hon, har ek ka apna `k`?** Prefix sums ek baar banao. Phir har query apne `k + 1` splits ko O(1) per split me scan karti hai.

**Revision card:** liye gaye cards = prefix + suffix; bacha = `m = n - k` ka 1 block; `m` slide karo, sabse chhota rakho; jawab `total - smallest`; `m = 0` `total` deta hai; O(n), 64-bit.

**Jab choice dono siron par ho, to beech me jo bachta hai use dekho: 2 tukdon ka complement 1 window hai, aur window slide karna aasaan hai.**
