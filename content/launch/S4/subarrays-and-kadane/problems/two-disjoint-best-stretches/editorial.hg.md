## Samasya

**Ek mela stall ki rozana kamaai `a[1..n]` di hai. 2 club lagataar dinon ka har ek 1 block chunte hain, har block kam se kam 1 din lamba, aur 2 blocks ek bhi din share nahi kar sakte. 2 blocks milkar jo sabse bada total kama sakte hain, wo print karo.**

```
Input:
6
3 -2 4 -7 5 -1

Output:
10
```

Maths club din 1 se 3 leta hai aur `3 - 2 + 4 = 5` kamata hai. Art club din 5 leta hai aur `5` kamata hai. Milkar wo `10` kamate hain. Din 4 aur 6 ghaate ke din hain, to un dinon stall band rehta hai.

## Samasya samjho

Turant code par mat koodo. Ye lesson wale seedhe "best block" problem jaisa dikhta hai, par 2 blocks ke saath, aur statement ke chhote shabd bahut kuch badal dete hain. To chalo ise dheere padhte hain.

- **Input** `n` numbers ki 1 row hai. Number positive (munaafa), 0, ya negative (ghaata) ho sakta hai.
- **Block** lagataar dinon ki ek run hai, jaise din 3 se 7. Ye subarray hai, subsequence nahi: club din 3, 5 aur 9 chun kar beech ke din chhod nahi sakta.
- **Theek 2 blocks hain.** Har ek me **kam se kam 1 din** hai. Club ye nahi keh sakta ki "hum kuch nahi chunte".
- **2 blocks ek din share nahi kar sakte.** Wo chhoo sakte hain: ek block din 4 par khatam ho aur doosra din 5 se shuru. Unke beech band din bhi ho sakte hain.
- **Jawab** 2 block totals ka jod hai.

Ye raha Sample 1 ek row me:

| din | 1 | 2 | 3 | 4 | 5 | 6 |
|---|---|---|---|---|---|---|
| a | 3 | -2 | 4 | -7 | 5 | -1 |
| club | Maths | Maths | Maths | band | Art | band |

Dhyaan do ki Maths club din 2 rakhta hai, 2 ka ghaata. Kyun? Kyunki din 2 din 1 aur din 3 ko jodta hai. Use hataane se Maths block 2 blocks me toot jaata, aur ek club ka sirf 1 block ho sakta hai. 3 aur 4 ko jodne ke liye 2 dena achha sauda hai.

> **Note:** Interview me ek line likhne se pehle ye 3 cheezein poochho: "Kya block khaali ho sakta hai?", "Kya 2 blocks chhoo sakte hain ya overlap kar sakte hain?" aur "Kya numbers negative ho sakte hain?". Har jawab code badalta hai. Yahan jawab hain: nahi, chhoo sakte hain par overlap nahi, aur haan.

Hal ka dhaancha, hal jaane se pehle:

```
read n and a[1..n] -> some passes over the array -> print 1 number
```

### Input ke sawaal

- Kitne din? **2 se 2 · 10^5 tak.** Hamesha kam se kam 2 din hain, to 1 din ke 2 blocks hamesha fit hote hain.
- Kamaai kitni badi? **-10^9 se 10^9 tak.** Ye 0 ho sakti hai, aur negative bhi.
- Kya har din ghaata ho sakta hai? **Haan.** Tab bhi dono club chalte hain, aur jawab negative hota hai.
- Kya har din munaafa ho sakta hai? **Haan.** Tab 2 blocks milkar har din ko dhak lete hain, aur jawab saare dinon ka total hai.

### Output ke sawaal

- Kitne numbers? **1.**
- Kya jawab negative ho sakta hai? **Haan,** jab achhe din bahut kam hon. Ye 0 bhi ho sakta hai.
- Ye kitna bada ho sakta hai? 2 blocks milkar zyada se zyada `n` din rakhte hain, har ek size me 10^9 tak, to jawab size me zyada se zyada `2 · 10^5 · 10^9 = 2 · 10^14` hai. `int` sirf `2,147,483,647` tak rakhta hai, lagbhag `2.1 · 10^9`. 10^9 ke bas 3 din use paar kar jaate hain. **Iske liye 64 bits chahiye:** C++ me `long long`, Java me `long`.

Ab hum task jaante hain. Chalo hal dhoondhte hain.

## Hal tak pahuncho

Chalo kuch inputs haath se hal karte hain.

**Example 1:** Sample 1, `3 -2 4 -7 5 -1` → `10`.

**Kyun ye example?** Isme munaafe aur ghaate mile-jule hain, ek block jise apne andar ek chhota ghaata rakhna padta hai (din 2), aur 2 band din. Ye itna chhota hai ki dimaag me aa jaaye, aur iska sabse achha joda pehli nazar me saaf nahi.

**Example 2:** `-4 -2 -7 -3` → `-5`.

**Kyun ye example?** Har din ghaata hai. Jawab alag dinon ke 2 sabse chhote ghaate hain, `-2` aur `-3`. Jo code apna best 0 se shuru karta hai wo yahan 0 print karta hai, jo asli choice nahi hai: club ko kam se kam 1 din chalana hai.

**Example 3:** `6 -1 6` → `12`.

**Kyun ye example?** Sabse achha akela block saare 3 din hai, `6 - 1 + 6 = 11`. Par 2 blocks ke saath hum din 2 chhod sakte hain: `6` aur `6` 12 dete hain. Yahi example greedy idea ko todta hai, jaise hum dekhenge.

**Example 4:** `-5 10 -5 -5 -5` → `5`.

**Kyun ye example?** Sirf 1 achha din hai. Ek club use leta hai. Doosre club ko ek ghaata lena hi padega, aur sabse chhota ghaata `-5` hai. To jawab `10 - 5 = 5` hai, `20` nahi. Jo hal dono club ko din 2 use karne deta hai wo 20 print karta hai.

Chalo Example 1 se shuru karte hain aur cheezein haath se aazmate hain, index 0 se. Code 0-based indexes use karta hai, to din 1 index 0 hai; neeche hum bhi indexes use karte hain: `a = [3, -2, 4, -7, 5, -1]`.

Pehle club ka block doosre club ke block ke shuru hone se pehle khatam hona chahiye. To kahin unke beech ek line hai. Chalo har line aazmate hain:

- Index 0 ke baad line: left side `[3]`, right side `[-2, 4, -7, 5, -1]`. Left par sabse achha 3 hai. Right par sabse achha 5 hai (`[5]`, ya `[4]` sirf 4 deta hai, `[4, -7, 5]` 2 deta hai). Total `3 + 5 = 8`.
- Index 1 ke baad line: left `[3, -2]`, sabse achha 3. Right `[4, -7, 5, -1]`, sabse achha 5. Total 8.
- Index 2 ke baad line: left `[3, -2, 4]`, sabse achha `3 - 2 + 4 = 5`. Right `[-7, 5, -1]`, sabse achha 5. Total 10.
- Index 3 ke baad line: left `[3, -2, 4, -7]`, sabse achha abhi bhi 5. Right `[5, -1]`, sabse achha 5. Total 10.
- Index 4 ke baad line: left ka sabse achha 5 (`-7` aur `5` jodne se `3 - 2 + 4 - 7 + 5 = 3` milta hai, bura). Right `[-1]`, sabse achha -1. Total 4.

Sabse bada 10 hai. Ye mel khata hai.

Observations:

- **Blocks ke har sahi jode ke beech ek line hoti hai.** Agar pehla block index `e` par khatam ho aur doosra index `s > e` par shuru ho, to `e ≤ k < s` ke saath index `k` ke baad ki koi bhi line unhe alag karti hai. To "har line aazmao" har jode ko dhak leta hai.
- **Fixed line ke liye 2 sides independent hain.** Is line ke saath sabse achha joda hai "left par sabse achha block" plus "right par sabse achha block". Left ki choice right ki choice ko kisi tarah nahi rokti.
- **"Ek side par sabse achha block" seedha Kadane problem hai.** Hum ise ek array ke liye O(n) me hal karna pehle se jaante hain.
- **Line right jaane par left ka sabse achha sirf badh sakta hai.** Left side ko zyada din milte hain, to chunne ko zyada blocks. Line left jaane par right side ke liye bhi yahi sach hai.

**Pehle ek galat raasta.** Lesson ne sikhaaya ki sabse achha akela block kaise dhoondhein. Seedha idea: pehle club ko sabse achha akela block do, phir doosre club ko bache dinon me se sabse achha block. Example 3, `6 -1 6`, par sabse achha akela block saare 3 din hai, total 11. Doosre club ke liye koi din bacha hi nahi! Agar doosre club ko "kuch nahi" lene bhi dein, to total 11 hai. **Lekin ye galat jawab hai!** Jawab 12 hai. Ek halka case: `5 -2 5 -20 -1`. Sabse achha akela block `5 -2 5` hai, 8 ke saath. Bache din `-20` aur `-1` hain, aur unme sabse achha `-1` hai. Greedy kehta hai `8 - 1 = 7`. Sahi jawab `5 + 5 = 10` hai: sabse achhe block ko do hisson me kaato aur `-2` chhod do. **Seekh: sabse achhe 2 blocks "sabse achha block, plus bache hue me sabse achha" nahi hote. Jab 2 choices ek doosre par asar daalti hain, to unhe saath chuno. Jo cheez unhe jodti hai (yahan unke beech ki line) use fix karo aur har side ko akele optimise karo.**

**Ek doosra galat raasta.** Koi left-aur-right passes likhta hai, par `best inside 0..i` ko `best inside i..n-1` se jodta hai. Dono ranges me index `i` hai. Example 4, `-5 10 -5 -5 -5`, par index 1 wali line left best 10 aur right best 10 deti hai, total 20. **Lekin ye galat jawab hai!** Dono club ne din 2 use kiya. Sahi jawab 5 hai. **Seekh: jab 2 ranges ek element share nahi kar sakti, to kinaare check karo: ek side `0..i` hai aur doosri `i + 1..n - 1`.**

### Brute force

Seedha tareeka observations ke peeche chalta hai: har line aazmao, aur har line ke liye har side par Kadane chalao.

```
ans = -infinity
for k = 0 .. n - 2:                  # the line is after index k
    bestL = Kadane on a[0..k]
    bestR = Kadane on a[k+1..n-1]
    ans = max(ans, bestL + bestR)
print ans
```

Ye sahi hai kyunki blocks ke har jode ke beech koi line hai, aur us line ke liye sabse achha joda theek `bestL + bestR` hai.

Ye kitna dheema hai? `n - 1` lines me se har ek ke liye Kadane saare `n` din ek baar chalta hai (left par `k + 1`, right par `n - k - 1`). `n = 2 · 10^5` ke liye ye lagbhag `n^2 = 4 · 10^10` steps hai. 10^9 simple steps per second par bhi ye 40 second hai, 1 second ki limit ke saamne. Hamare tests me C++ version rokne se pehle 20 second se zyada chalta hai. Chhote inputs ke liye ye achha checker hai.

Isse bhi seedha brute force blocks ka har joda aazmata hai: 4 nested loops, lagbhag `n^4 / 24` jode. Ye sahi hai aur saaf taur par bahut dheema, par `n ≤ 30` par ye sabse surakshit checker hai.

O(n^2) version me barbaadi kahan hai? Left side dekho. Line `k` ke liye hum `a[0..k]` par Kadane chalate hain. Line `k + 1` ke liye hum `a[0..k+1]` par Kadane chalate hain, jo pichhli run ka har step dohraata hai aur 1 aur jodta hai. **Kadane pehle se ek left-se-right scan hai. Index `k` ke baad uska best-so-far theek `a[0..k]` ke andar sabse achha block hai.** To 1 run har line ka left jawab ek saath de deta hai. Right side wahi scan hai, doosre sire se chalaaya hua.

### Optimal

Chalo 2 arrays ke naam rakhte hain.

- `left[i]` = indexes `0..i` ke andar sabse achha block.
- `right[i]` = indexes `i..n-1` ke andar sabse achha block.

Tab jawab `k = 0..n-2` par sabse bada `left[k] + right[k + 1]` hai.

**Right end se Kadane chala kar `right` bharna.** Maan lo `run` wo sabse achha block hai jo index `i` se **shuru** hota hai. Aisa block ya to bas `a[i]` hai, ya `a[i]` ke baad `i + 1` se shuru hone wala sabse achha block. Hum tabhi badhaate hain jab usse fayda ho, yaani jab `i + 1` wala `run` positive ho:

```
run = a[i] + max(run, 0)
right[i] = max(right[i + 1], run)      # the best block inside i..n-1 starts at i, or later
```

Ye lesson ka "naye sire se shuru karo ya badhaao" niyam hai, ulta karke. Index `n - 1` se pehle `run` 0 se shuru hota hai, to `i = n - 1` par ye `a[n - 1]` ban jaata hai, aur `right[n - 1] = a[n - 1]`.

**Left side, chalte-chalte.** Hume `left` array ki bhi zaroorat nahi. `i` ko 0 se `n - 2` tak chalao, `cur` (index `i` par khatam hone wala sabse achha block) aur `leftBest` (`0..i` ke andar sabse achha block) rakho:

```
cur = a[i] + max(cur, 0)
leftBest = max(leftBest, cur)
ans = max(ans, leftBest + right[i + 1])
```

Chalo ise Example 1, `a = [3, -2, 4, -7, 5, -1]`, par chalate hain. Pehle right se:

| i | 5 | 4 | 3 | 2 | 1 | 0 |
|---|---|---|---|---|---|---|
| a[i] | -1 | 5 | -7 | 4 | -2 | 3 |
| run | -1 | 5 | -2 | 4 | 2 | 5 |
| right[i] | -1 | 5 | 5 | 5 | 5 | 5 |

`i = 4` par index 5 wala `run` -1 hai, jo positive nahi, to hum naye sire se shuru karte hain: `run = 5`. `i = 3` par `run = -7 + 5 = -2`. `i = 2` par -2 wala `run` rakhne layak nahi, to `run = 4`. `i = 1` par `run = -2 + 4 = 2`. `i = 0` par `run = 3 + 2 = 5`.

Phir left se:

| i | 0 | 1 | 2 | 3 | 4 |
|---|---|---|---|---|---|
| cur | 3 | 1 | 5 | -2 | 5 |
| leftBest | 3 | 3 | 5 | 5 | 5 |
| right[i + 1] | 5 | 5 | 5 | 5 | -1 |
| jod | 8 | 8 | 10 | 10 | 4 |
| ans | 8 | 8 | 10 | 10 | 10 |

Jawab 10 hai, haath wali run jaisa. Table ke 5 jod theek wahi 5 lines hain jo humne haath se aazmaayi thi.

Example 2, `-4 -2 -7 -3`. Right se, `run` -3, -7, -2, -4 hai (har baar pichhla `run` negative hai, to har index naye sire se shuru hota hai), aur `right` index 3 se 0 tak padhne par -3, -3, -2, -2 hai, to `right = [-2, -2, -3, -3]`. Left se, `leftBest` -4, -2, -2 hai, aur jod hain `-4 + right[1] = -6`, `-2 + right[2] = -5`, `-2 + right[3] = -5`. Jawab -5 hai. Kahin bhi 0 nahi aata, kyunki koi block khaali nahi.

Example 3, `6 -1 6`: `right = [11, 6, 6]`. Left se, `leftBest` `i = 0` par 6 aur `i = 1` par 6 hai (`cur = -1 + 6 = 5`). Jod hain `6 + 6 = 12` aur `6 + 6 = 12`. Jawab 12 hai, aur kisi ko 11 wale "sabse achhe akele block" ke baare me jaanna nahi pada.

> **Note:** `leftBest` aur `ans` ko sabse chhoti mumkin value se shuru karo, C++ me `LLONG_MIN` aur Java me `Long.MIN_VALUE`, kabhi 0 se nahi. 0 se shuru karna chupchaap 0 ka ek khaali block bana deta hai, aur poore-ghaate wale input par wahi khaali block jeet jaata hai. `LLONG_MIN` me jodna overflow karega, isliye hum `leftBest` ko kisi bhi jod se pehle update karte hain: `leftBest + right[i + 1]` tabhi chalta hai jab `leftBest` me asli total aa chuka ho.

**C++.**

```cpp
vector<long long> right(n);
long long run = 0;
for (int i = n - 1; i >= 0; i--) {
    run = a[i] + max(run, 0LL);
    right[i] = (i == n - 1) ? run : max(right[i + 1], run);
}
long long cur = 0, leftBest = LLONG_MIN, ans = LLONG_MIN;
for (int i = 0; i + 1 < n; i++) {
    cur = a[i] + max(cur, 0LL);
    leftBest = max(leftBest, cur);
    ans = max(ans, leftBest + right[i + 1]);
}
```

`max(run, 0LL)` ko `LL` chahiye: `max` dono arguments ek hi type ke chahta hai, aur seedha `0` ek `int` hai. Left loop `n - 2` par rukta hai kyunki `right[i + 1]` hona chahiye; doosre club ko line ke baad kam se kam 1 din chahiye.

**Java.**

```java
long[] right = new long[n];
long run = 0;
for (int i = n - 1; i >= 0; i--) {
    run = a[i] + Math.max(run, 0L);
    right[i] = (i == n - 1) ? run : Math.max(right[i + 1], run);
}
long cur = 0, leftBest = Long.MIN_VALUE, ans = Long.MIN_VALUE;
for (int i = 0; i + 1 < n; i++) {
    cur = a[i] + Math.max(cur, 0L);
    leftBest = Math.max(leftBest, cur);
    ans = Math.max(ans, leftBest + right[i + 1]);
}
```

Array `a` bhi `long[]` hai. Agar `a` `int[]` hota, to bhi `a[i] + Math.max(run, 0L)` `long` me hi nikalta, kyunki ek side `long` hai, par `int run` likh dena aasan galti hai. Shuru se har total `long` rakhna ye sawaal hi hata deta hai.

**Ye sahi kyun hai?** Koi bhi sahi joda lo: kisi line `k` ke liye `0..k` ke andar pehla block aur `k + 1..n-1` ke andar doosra block. Uska total zyada se zyada `leftBest(k) + right[k + 1]` hai, kyunki dono apni side par sabse achhe hain. To `ans` har asli jode jitna bada to hai hi. Aur hum jo bhi value compare karte hain wo ek asli joda hai: `leftBest(k)` `0..k` ke andar kisi block ka total hai, `right[k + 1]` `k + 1..n-1` ke andar kisi block ka, aur wo 2 blocks ek din share nahi karte. To `ans` theek sabse achha joda hai.

**Complexity ke dabbe.** Brute force O(n^2) hai. Behtar kya ho sakta hai? Sorting bekaar hai, kyunki dinon ka kram hi poori baat hai. Binary search ko kuch monotone chahiye; `leftBest` monotone hai, par use search karne ki zaroorat nahi, hum use kram se padh sakte hain. O(n) ka matlab hai constant number of passes, har index par O(1) kaam, aur hamare paas yahi hai: right se 1 pass aur left se 1. Isse behtar nahi ho sakta, kyunki har kamaai kam se kam ek baar padhni padegi.

**Dekhne ka ek aur tareeka, 4 states ke saath.** Left se chalo aur 4 numbers rakho, "index `i` par khatam hone wala ab tak ka sabse achha total", 4 halaton ke liye: pehle block ke andar, pehle block ke baad (blocks ke beech), doosre block ke andar, aur doosre block ke baad. Har naya din har state ko 1 `max` se aage badhata hai. Ye bhi O(n) me chalta hai, aur `right` array ke bina O(1) memory leta hai. Ye ek chhoti dynamic programming table jaisa hi idea hai, aur 3 ya `k` blocks tak achhe se badhta hai. 2-pass version samjhaane aur check karne me aasan hai, isliye yahan wahi use karte hain.

## Code likho

Agar upar ki 2 tables saaf hain, to code chhota hai. Pehle sanity checks:

- Kya right pass `n - 1` se neeche 0 tak jaata hai, aur kya `right[n - 1]` `a[n - 1]` ke barabar hai?
- Kya `run` `max(run, 0)` se reset hota hai, taaki negative poonchh gir jaaye, aur kya `right[i]` `right[i + 1]` aur `run` ka `max` hai?
- Kya left loop `i = n - 2` par rukta hai, taaki `right[i + 1]` maujood ho?
- Kya 2 sides `0..i` aur `i + 1..n-1` use karti hain, bina kisi share index ke?
- Kya `leftBest` aur `ans` `LLONG_MIN` (ya `Long.MIN_VALUE`) se shuru hote hain, 0 se nahi?
- Kya `a`, `run`, `cur`, `leftBest`, `right` aur `ans` sab 64-bit hain?

**Input ke size ke baare me.** Sabse bade tests me 2 · 10^5 numbers hain, jo lagbhag 840 KB input tak jaata hai. C++ `ios::sync_with_stdio(false)` aur `cin.tie(nullptr)` use karta hai, aur Java chhoti `In` class (`StringTokenizer` ke saath ek `BufferedReader`). Output 1 number hai, to wahan tez karne ko kuch nahi.

**Ise brute force ke saath test karo.** Ek chhota stress loop har Kadane variant ka sabse achha dost hai: `n` 2 se 8 aur values -5 se 5 ke random arrays banao, tez code aur O(n^3) brute force chalao, aur pehle farak par ruko. Chhoti values bahut se ties aur bahut si negative runs banati hain, jahan kinaare ki galtiyan chhupti hain. Aisa loop "share din" bug aur "0 se shuru" bug kuch hi koshishon me pakad leta hai. Ye `int` overflow nahi pakdega, kyunki chhoti values chhote totals deti hain; uske liye jaan-boojh kar 10^9 wala test chahiye, aur hidden tests me wo hai.

[[code-tabs]]

C++, Java aur Python code line-by-line milte hain: `n` aur kamaai padho, right end se `right` bharo, phir `cur`, `leftBest` aur `ans` ke saath left se chalo. C version wahi hai, seedhe arrays aur ek chhote `max2` helper ke saath. JavaScript numbers ko 64-bit floats me rakhta hai, jo lagbhag 9 · 10^15 tak har poora number theek rakhte hain; hamare totals size me 2 · 10^14 se neeche rehte hain, to seedhe numbers surakshit hain, aur `-Infinity` `LLONG_MIN` ka kaam karta hai.

## Jaancho aur seekho

Chalo code ko Sample 1 par chalate hain. Pehle right pass index 5 se index 0 tak `right` bharta hai. Phir left pass har line aazmata hai aur sabse achha jod rakhta hai.

[[visual:two-clubs-dry-run]]

`right` `[5, 5, 5, 5, 5, -1]` banta hai. Left se, index 0 se 4 ke baad ki lines ke jod 8, 8, 10, 10 aur 4 hain, to program 10 print karta hai.

**Time complexity:** O(n). Right pass aur left pass dono har index ko ek baar O(1) kaam ke saath chhoote hain. `n = 2 · 10^5` ke liye ye lagbhag `4 · 10^5` simple steps hai, brute force ke lagbhag `4 · 10^10` ke saamne.

**Space complexity:** `a` aur `right` arrays ke liye O(n). Pichhle hisse wali 4-state chaal extra memory ko O(1) tak le aati hai.

Dilchasp observations:

- **Jodne wali cheez fix karo, phir baanto.** 2 blocks sirf "pehla doosre ke shuru hone se pehle khatam hota hai" se jude hain. Unke beech ki line fix karna 1 mushkil problem ko 2 aasan, independent problems me badal deta hai.
- **Kadane har prefix ka jawab muft me deta hai.** Index `i` ke baad uska best-so-far `a[0..i]` ka jawab hai. Use doosre sire se chalao aur har suffix ka jawab bhi mil jaata hai. Bahut se "2 hisson" wale problems yahi passes ka joda hain.
- **Jab choices ek doosre par asar daalein, greedy fail hota hai.** Pehle sabse achha block lena behtar jode ko tod deta hai. Jab sabse achhi 1 cheez aur sabse achhi 2 cheezein alag hon, to 2 ko saath chuno.
- **Khaali allowed nahi, isliye 0 galat hai.** "Kam se kam 1 din" `max(0, ...)` ko ek bekhatar default se bug bana deta hai. Poore-ghaate wala input ise turant dikhata hai.
- **Kinaare sahi-galat tay karte hain.** `0..i` ke saath `i..n-1` ek din share karta hai; `0..i` ke saath `i + 1..n-1` nahi. Poora farak ek index ka hai.

Humne ise kaise test kiya:

- O(n^3) brute force ne har sample, minimal, edge, random small aur output edge test check kiya.
- Poore-ghaate wale inputs, ghaate ke 2 din aur ghaate ke 2 · 10^5 din samet, best ko 0 se shuru karna pakadte hain.
- Ghaaton ke beech 1 bada din (1 peak wale bade test samet) dono club ko ek hi din use karne dena pakadta hai.
- Ghaaton ke beech pattern `V, -1, V`, aur `6 -1 6`, greedy "sabse achha block, phir baaki me sabse achha" pakadte hain.
- Dono blocks door ke sire par, beech me ghaate, pehla aur aakhri index check karte hain.
- 10^9 ke 4 din, aur 10^9 aur -10^9 ke 7 · 10^4 din, totals ko 2^31 - 1 se bahut aage le jaate hain, jo `int` pakadta hai.
- Random, wave aur trap data ke 2 · 10^5 din O(n^2) split-by-split hal pakadte hain.

Aam galtiyan:

- `best inside 0..i` ko `best inside i..n-1` se jodna, taaki 1 din dono club ke liye gine.
- Pehle sabse achha akela block lena aur phir baaki me sabse achha.
- `best`, `leftBest` ya `ans` ko 0 se shuru karna, taaki khaali block ghus jaaye.
- Totals ko 32-bit `int` me rakhna.
- Left loop ko `i = n - 1` tak jaane dena, taaki `right[i + 1]` end ke paar padhe.
- Har split par Kadane dobara chalana, jo O(n^2) hai.

Is chapter ke related problems: `circular-ring-best-sum` (ring par sabse achha block, jahan lipta hua block "total minus sabse bura block" hai), `best-stretch-one-deletion` (Kadane me ek aur state: zyada se zyada 1 din hata kar sabse achha block, phir se ek left aur ek right view) aur `alternating-sign-stretch` (2 states wala Kadane, jahan agle din ka sign is par tika hai ki block kahan shuru hua).

Interview follow-ups:

- **Agar `k` club hon to?** Ek table `best[j][i]` rakho = `0..i` ke andar `j` blocks ka sabse achha total, aur doosri table me "`j`-va block `i` par khatam hota hai". Har din har `j` ko O(1) me aage badhata hai, to poora kaam O(n · k) hai.
- **Agar 2 blocks ke beech kam se kam `g` band din hone chahiye to?** `leftBest(i)` ko `right[i + 1]` ki jagah `right[i + g + 1]` se jodo. Loop `g` din pehle rukta hai.
- **Agar hume 2 blocks ka sabse bada farak chahiye, pehla minus doosra?** Left par sabse achha block aur right par sabse bura block rakho (minimum ke liye Kadane), aur ulta bhi, phir 2 kramon me se sabse achha lo.
- **Agar stall ek gol chakkar me chale, to din `n` din 1 ke bagal me ho?** Tab ring par 2 blocks ko 2 "sabse bure" blocks ke complement ki tarah dekha ja sakta hai, ya problem ko har mumkin jagah se kaata jaata hai; poochho ki kya block lipat sakta hai.
- **Kya ye O(1) extra memory me ho sakta hai?** Haan, 4-state chaal se: block 1 ke andar, beech me, block 2 ke andar, aur block 2 ke baad ab tak ka sabse achha total.

**Revision card:** `right[i]` = `i..n-1` ke andar sabse achha block (right se Kadane); left se `leftBest` = `0..i` ke andar sabse achha block rakho; jawab = `leftBest + right[i + 1]` ka max; O(n); bests `LLONG_MIN` se shuru, totals 64-bit; kabhi din share mat karo, kabhi pehle sabse achha block mat lo.

**Jab 2 choices overlap nahi kar sakti, unke beech ki line fix karo: tab har side ek aisa problem hai jo tum pehle se jaante ho.**
