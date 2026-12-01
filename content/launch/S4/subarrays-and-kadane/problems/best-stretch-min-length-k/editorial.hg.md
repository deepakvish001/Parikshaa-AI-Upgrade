## Samasya

**Ek hostel mess ke rozana nateeje `p[1..n]` aur ek number `k` diya hai, lagaatar kam se kam `k` dinon ke daur ka sabse bada total print karo.**

```
Input:
8 3
-4 -5 -4 8 3 -4 2 -3

Output:
9
```

Din 4 aur 5 `8 + 3 = 11` banaate hain, kisi bhi lambai ka sabse achha block, par wo sirf 2 din hain aur `k = 3`. Kam se kam 3 dinon ka sabse achha daur din 4 se 7 hai: `8 + 3 - 4 + 2 = 9`. Isme 4 din hain, `k` se zyada, aur ye allowed hai.

## Samasya samjho

Turant code par mat koodo. Ye lesson ke maximum subarray problem jaisa dikhta hai, 1 extra niyam ke saath. Par wo 1 niyam plain Kadane ko tod deta hai, aur galti se use kisi doosre niyam se badal dena aasaan hai. To chalo dheere padhte hain.

- **Daur lagaatar dinon ka block hai.** Din 3, 4, 5 ek daur hain. Din 3, 5 nahi.
- **Kam se kam `k` din.** `k` dinon ka daur allowed hai, aur `k + 1`, `k + 2`, ..., saare `n` dinon tak ka bhi. **Ye zaroori hai:** "kam se kam `k`" ka matlab "theek `k`" nahi. Lamba daur jeet sakta hai.
- **Total daur ke nateejon ka seedha jod hai.** Ghaate apne minus sign ke saath ginte hain.
- **Jawab negative ho sakta hai.** Agar `k` ya zyada dinon ka har daur ghaate me hai, to hum sabse chhota ghaata print karte hain. Khaali daur allowed nahi, aur `k` se chhota daur bhi nahi.
- **Sirf total print hota hai,** din nahi.

Chalo un 2 numbers ke naam rakhte hain jo daur ko batate hain: uska pehla din `a` aur aakhri din `b`. Isme `b - a + 1` din hain, to "kam se kam `k` din" ka matlab `b - a + 1 ≥ k`, yaani `a ≤ b - k + 1`. Fixed aakhri din `b` ke liye shuruaat din 1 se `b - k + 1` tak koi bhi din ho sakti hai.

> **Note:** Interview me lambai ka niyam numbers ke saath bol kar kaho: "`k = 3` ke saath, din 7 par khatam hone wala daur zyada se zyada din 5 par shuru ho sakta hai". Is problem ki off-by-one galtiyan "`b` se `k` pehle" kehne se aati hain, bina check kiye ki uska matlab `b - k` hai ya `b - k + 1`.

Hal ka dhaancha, hal jaane se pehle:

```
read n, k and p[1..n] -> build prefix sums -> 1 pass over the last day -> print 1 number
```

### Input ke sawaal

- Kitne din? **1 se 2 · 10^5 tak.**
- `k` kya hai? **1 se `n` tak.** `k = 1` par problem plain maximum subarray hai. `k = n` par akela daur saare din hain.
- Nateeja kitna bada? **-10^9 se 10^9 tak.** Ye 0 ho sakta hai aur negative bhi.
- Kya har din ghaata ho sakta hai? **Haan.** Sample 2 aisa hi hai.
- Kya hamesha jawab hai? **Haan,** kyunki `k ≤ n`, saare `n` dinon ka daur hamesha chalta hai.

### Output ke sawaal

- Kitne numbers? **Theek 1.**
- Kya ye negative ho sakta hai? **Haan.** Sample 3 negative hai jabki akela din 1 munafa hai.
- Ye kitna bada ho sakta hai? Daur me zyada se zyada `2 · 10^5` din hain, har ek zyada se zyada `10^9`, to size me `2 · 10^14` tak. `int` sirf `2,147,483,647` tak rakhta hai; `10^9` ke 3 din hi use paar kar jaate hain. **Prefix sums aur jawab ko 64 bits chahiye:** C++ me `long long`, Java me `long`.

Ab task pata hai. Chalo hal dhoondhte hain.

## Hal tak pahuncho

Chalo kuch haath se hal karte hain.

**Example 1:** Sample 1, `p = -4 -5 -4 8 3 -4 2 -3`, `k = 3` → `9`.

**Kyun ye example?** Kisi bhi lambai ka sabse achha block, `8 + 3 = 11`, bahut chhota hai. Theek 3 dinon ka sabse achha block `8 + 3 - 4 = 7` hai. Asli jawab, 9, me 4 din hain. To 1 example 2 alag galat jawab dikhata hai: plain Kadane 11 print karta hai aur "theek `k`" 7.

**Example 2:** Sample 2, `p = -4 -1 -3 -2`, `k = 2` → `-4`.

**Kyun ye example?** Har din ghaata hai. Kam se kam 2 dinon ka sabse achha daur `-1 - 3 = -4` hai. Jo hal apna jawab 0 se shuru karta hai wo 0 print karta hai, kisi bhi daur ka nahi wala total.

**Example 3:** Sample 3, `p = 5 -8 2`, `k = 3` → `-1`.

**Kyun ye example?** `k = n`, to akela daur poori list hai. Jawab negative hai jabki akela din 1 5 kamaata hai: niyam humein din 2 ka ghaata lene par majboor karta hai.

**Example 4:** `p = 1 1 1 1 1 1 1`, `k = 2` → `7`.

**Kyun ye example?** Har din munafa hai, to sabse achha daur saare 7 din hain, `k` se kahin lamba. "Theek `k`" yahan 2 print karta hai, jo is galat padhai ko bahut saaf dikhata hai.

Chalo Example 1 haath se hal karte hain, pehle din se. Har din par khatam hone wale kam se kam 3 dinon ke daur:

- Din 3 par khatam: sirf din 1 se 3, `-4 - 5 - 4 = -13`.
- Din 4 par khatam: din 2 se 4 `-5 - 4 + 8 = -1` dete hain; din 1 se 4 `-5` dete hain. Best `-1`.
- Din 5 par khatam: din 3 se 5 `-4 + 8 + 3 = 7` dete hain; lambe wale `-5` aur phir `-4` jodte hain. Best `7`.
- Din 6 par khatam: din 4 se 6 `8 + 3 - 4 = 7` dete hain; din 3 se 6 `3` dete hain. Best `7`.
- Din 7 par khatam: din 5 se 7 `3 - 4 + 2 = 1` dete hain; din 4 se 7 `9` dete hain; din 3 se 7 `5` dete hain. Best `9`.
- Din 8 par khatam: din 6 se 8 `-5` dete hain; din 4 se 8 `6` dete hain. Best `6`.

Sabse bada `9` hai, din 4 se 7.

Dekho humne har aakhri din ke liye kya kiya: har allowed shuruaat dekhi aur sabse achhi li. Prefix sums un har total ko 1 subtraction bana dete hain. Maan lo `pre[0] = 0` aur `pre[i] = p[1] + ... + p[i]`. Example 1 ke liye:

| i | 0 | 1 | 2 | 3 | 4 | 5 | 6 | 7 | 8 |
|---|---|---|---|---|---|---|---|---|---|
| p[i] | - | -4 | -5 | -4 | 8 | 3 | -4 | 2 | -3 |
| pre[i] | 0 | -4 | -9 | -13 | -5 | -2 | -6 | -4 | -7 |

Din `a` se din `b` tak ke daur ka total `pre[b] - pre[a - 1]` hai. Din 4 se 7: `pre[7] - pre[3] = -4 - (-13) = 9`.

Observations:

- **Fixed aakhri din `b` ke liye, sabse achha daur sabse chhota allowed `pre[a - 1]` ghataata hai.** `pre[b]` fixed hai, to chhoti ghataayi gayi value matlab bada total.
- **Allowed `a - 1` values `0, 1, ..., b - k` hain.** Ye "din `b - k + 1` tak shuru karo" niyam hai, `j = a - 1` ke liye likha hua.
- **Jab `b` 1 badhta hai, allowed list me theek 1 nayi value judti hai: `pre[b - k]`.** List se kabhi kuch nahi nikalta, kyunki lamba daur hamesha allowed hai.
- **To sabse chhoti allowed value 1 variable me rakh sakte hain,** har din 1 `min` se update karke.

**Pehle ek galat mod.** Lesson ka Kadane O(n) me sabse achha block dhoondhta hai. To haath likhta hai: "Kadane chalao, aur agar sabse achha block `k` se chhota hai, to use badhao". Example 1 par Kadane `8 + 3 = 11` dhoondhta hai (din 4 se 5). Use 3 din tak badhao: ya din 3 (`-4`, total 7) ya din 6 (`-4`, total 7). Humein 7 milta hai. **Par ye galat jawab deta hai!** Jawab 9 hai, aur ye din 4 se 7 use karta hai: ye 2 din badhata hai, jinme ek ghaata hai, taaki din 7 ka munafa mil sake. Kadane block ko din-ba-din badhana ek andaaza hai, aur yahan andaaza jaldi ruk jaata hai. **Seekh: lambai ke niyam wala sabse achha block "bina niyam ka sabse achha block, phir theek kiya hua" nahi hai. Niyam har aakhri din ke liye search ke andar hona chahiye.**

Kadane bas lambai saath me kyun nahi le ja sakta? Kadane har din 1 block rakhta hai, wahan khatam hone wala sabse achha, aur baaki phenk deta hai. Lambai ke niyam ke saath, jo block aaj bura hai wahi kal akela kaafi lamba ho sakta hai. Example 1 me din 5 par Kadane `8 + 3 = 11` (2 din) rakhta hai aur `-4 + 8 + 3 = 7` (3 din) bhool jaata hai, jabki din 5 par sirf 3 din wala block allowed hai. Har din ek number kaafi jaankari nahi, jab tak niyam us number ke matlab me hi na bana ho, jo neeche ke dono tareeke karte hain.

**Doosra galat mod.** "Kam se kam `k`" sliding window problem jaisa lagta hai, to haath theek `k` dinon ki window likhta hai: `p[i]` jodo, `p[i - k]` hatao, sabse achhi window rakho. Example 1 par 3 dinon ki sabse achhi window din 4 se 6 (ya 3 se 5) hai, 7 ke saath. **Par ye galat jawab deta hai!** Jawab 9 hai, 4 dinon ka daur. Example 4 par farak bahut bada hai: 7 ke saamne 2. **Seekh: lambai ka niyam theek padho. "Kam se kam `k`" shuruaat ko `b - k + 1` ke baayein azaadi se chalne deta hai, aur fixed window theek wahi azaadi phenk deti hai.**

**Teesra galat mod, chhota sa.** Neeche wale tez tareeke me sabse nayi allowed value `pre[b - k]` ki jagah `pre[b - k + 1]` likh dena aasaan hai. Example 1 par `b = 5` ke liye ye `pre[5] - pre[3] = -2 + 13 = 11` allow karta hai, din 4 se 5, sirf 2 din. Ye 11 print karta hai. **Par ye galat jawab deta hai!** `pre[b] - pre[j]` din `j + 1` se `b` cover karta hai, jo `b - j` din hain. Kam se kam `k` din ke liye humein `b - j ≥ k` chahiye, to `j ≤ b - k`. **Seekh: jab prefix difference par lambai ka niyam ho, lambai `b - j` likho aur inequality hal karo, `k` ya `k - 1` ka andaaza lagaane ki jagah.**

### Brute force

Seedha tareeka har shuruaat aur har ant try karta hai, running sum ke saath:

```
best = -infinity
for a = 1 .. n:
    run = 0
    for b = a .. n:
        run += p[b]
        if b - a + 1 >= k: best = max(best, run)
print best
```

Ye saaf taur par sahi hai: ye har daur theek ek baar dekhta hai, aur daur ko `best` me tabhi aane deta hai jab usme kam se kam `k` din hon. `best` ko minus infinity se shuru karna sab-ghaate wale inputs ko sahi rakhta hai. Isko 64-bit `run` aur `best` chahiye.

Ye kitna dheema hai? Shuruaat aur ant ke lagbhag `n^2 / 2` jode hain. `n = 2 · 10^5` ke liye ye `2 · 10^10` steps hain. Jab `k` bada ho to ginti ghatti hai, par jab `k` chhota ho, jaise kai tests me, to ye `2 · 10^10` ke paas rehti hai. Hamare tests me C++ version sabse bade input par lagbhag 20 second leta hai, 1 second ki limit ke saamne. Kuch hazaar dinon ke liye ye achha checker hai.

Barbaadi kahan hai? Har aakhri din `b` ke liye brute force har shuruaat dobara dekhta hai, jabki `b + 1` ke allowed shuruaaton ka set `b` wala set plus 1 nayi shuruaat hai. Sirf sabse achhi shuruaat maayne rakhti hai, aur 1 se badhne wale set ka best 1 comparison se rakha ja sakta hai.

### Optimal

Prefix sums banao, phir aakhri din `i` ko `k` se `n` tak 2 numbers ke saath chalao:

- `low`: `j = 0, 1, ..., i - k` ke liye sabse chhota `pre[j]`.
- `best`: ab tak dekha sabse achha total.

```
low = pre[0]
best = -infinity
for i = k .. n:
    low = min(low, pre[i - k])
    best = max(best, pre[i] - low)
print best
```

`i = k` par allowed list sirf `pre[0]` hai, to `low = pre[0] = 0` aur pehla candidate din 1 se `k` hai. Har agla `i` list me `pre[i - k]` jodta hai.

Chalo Example 1 `k = 3` ke saath chalate hain:

| i (aakhri din) | 3 | 4 | 5 | 6 | 7 | 8 |
|---|---|---|---|---|---|---|
| nayi allowed pre[i - k] | pre[0] = 0 | pre[1] = -4 | pre[2] = -9 | pre[3] = -13 | pre[4] = -5 | pre[5] = -2 |
| low | 0 | -4 | -9 | -13 | -13 | -13 |
| pre[i] | -13 | -5 | -2 | -6 | -4 | -7 |
| pre[i] - low | -13 | -1 | 7 | 7 | 9 | 6 |
| best | -13 | -1 | 7 | 7 | 9 | 9 |

Jawab 9 hai. Ye `i = 7` par `low = -13 = pre[3]` ke saath aata hai, to daur din 4 se 7 hai, jaisa haath se mila. `pre[i] - low` row ki har value haath wale run ke "din `i` par khatam hone wala best" se milti hai.

Example 2, `p = -4 -1 -3 -2`, `k = 2`: `pre = 0 -4 -5 -8 -10`. `i = 2` par: `low = 0`, candidate `-5`. `i = 3` par: `low = min(0, -4) = -4`, candidate `-8 - (-4) = -4`. `i = 4` par: `low = min(-4, -5) = -5`, candidate `-10 - (-5) = -5`. Best `-4`. Kyunki `best` minus infinity se shuru hua, pehla candidate `-5` le liya gaya, aur kisi cheez ne 0 andar nahi ghusaaya.

Example 3, `p = 5 -8 2`, `k = 3`: loop ek baar chalta hai, `i = 3`, `low = pre[0] = 0`, aur jawab `pre[3] = -1` hai.

> **Note:** `low` `pre[0]` se shuru hota hai, aur loop `low` use karne se pehle `pre[i - k]` jodta hai. `i = k` par `min` `pre[0]` dobara jodta hai, jo nuksaan nahi karta. Zaroori ye hai ki jab `pre[i]` use ho tab `pre[i - k + 1]`, ..., `pre[i - 1]` kabhi `low` me na hon: wo `k` se chhote daur bana dete.

**Ye sahi kyun hai?** Ek aakhri din `i` fix karo. Din `i` par khatam hone wala har allowed daur kisi `j` ke liye din `j + 1` se `i` hai, `0 ≤ j ≤ i - k` ke saath, aur uska total `pre[i] - pre[j]` hai. Inme sabse bada `pre[i]` minus aisa sabse chhota `pre[j]` hai, jo us pal theek `low` hai, kyunki `low` `pre[0..i - k]` ka minimum rakhta hai aur kuch nahi. Loop `k` se `n` tak saare aakhri dinon par best leta hai, aur `k` se pehle ke aakhri din ke peeche `k` din ho hi nahi sakte. To `best` saare allowed dauron ka sabse bada total hai.

**Ek aur tareeka: window plus sabse achha extension.** Ek doosra O(n) tareeka hai jo Kadane seedha use karta hai. Din `i` par khatam hone wala har allowed daur theek `k` dinon ki window `i - k + 1..i` hai, plus shayad uske pehle ke kuch din, jo din `i - k` par khatam hote hain. Sabse achhe "pehle ke kuch din" ya to kuch nahi (0) hain ya din `i - k` par khatam hone wala sabse achha block, jo Kadane `ext[j] = max(p[j], ext[j - 1] + p[j])` se nikaalta hai. To:

```
best ending on day i = (pre[i] - pre[i - k]) + max(0, ext[i - k])
```

Example 1 par `i = 7` pe: window din 5 se 7 hai, `3 - 4 + 2 = 1`, aur `ext[4]` din 4 par khatam hone wala sabse achha block hai, jo `8` hai (akela din 4). To total `1 + 8 = 9` hai. Dono tareeke same jawab dete hain. Hum running minimum use karte hain kyunki usme extra array nahi chahiye aur uski sahi hone ki wajah 1 line hai, par doosra nazariya jaanna achha hai: ye dikhata hai ki "kam se kam `k`" matlab "theek `k`" plus ek optional Kadane poonch.

Yahan `max(0, ...)` sahi hai, aur ye "0 se shuru" wala bug nahi. Extension optional hai, to kuch na jodna ek asli choice hai. `k` dinon ki window hamesha hoti hai, to total kabhi khaali daur nahi hota.

**C++.**

```cpp
vector<long long> pre(n + 1, 0);
for (int i = 0; i < n; i++) pre[i + 1] = pre[i] + p[i];
long long low = pre[0];
long long best = LLONG_MIN;
for (int i = k; i <= n; i++) {
    low = std::min(low, pre[i - k]);
    best = std::max(best, pre[i] - low);
}
```

`best` `LLONG_MIN` se shuru hota hai, sabse chhota `long long`. Loop kam se kam ek baar chalta hai kyunki `k ≤ n`, to `LLONG_MIN` hamesha ek asli total se badal jaata hai aur kabhi print nahi hota. `pre[i] - low` overflow nahi ho sakta: dono size me zyada se zyada `2 · 10^14` hain.

**Java.**

```java
long[] pre = new long[n + 1];
for (int i = 0; i < n; i++) pre[i + 1] = pre[i] + p[i];
long low = pre[0];
long best = Long.MIN_VALUE;
for (int i = k; i <= n; i++) {
    low = Math.min(low, pre[i - k]);
    best = Math.max(best, pre[i] - low);
}
```

`new long[n + 1]` zeros se bhara shuru hota hai, to `pre[0] = 0` muft me milta hai. `Long.MIN_VALUE` minus infinity ka kaam karta hai. Java me `int` prefix overflow par crash nahi karta; wo wrap hokar chupchaap galat differences deta.

**Complexity ke dabbe.** Brute force O(n^2) hai. Sorting dinon ka kram bigaad degi, to madad nahi kar sakti. Answer par binary search "kam se kam `k` dinon ka sabse achha average" variant ke liye chalta hai, par seedhe sum ke liye hum behtar kar sakte hain. O(n) ka matlab prefix sums ke baad har din O(1), jo running minimum deta hai. Isse behtar nahi ho sakta, kyunki har nateeja padhna hi hai.

## Code likho

Agar inequality `j ≤ i - k` saaf hai, to code chhota hai. Pehle sanity checks:

- Kya `pre` size `n + 1` ka hai, `pre[0] = 0` ke saath, aur kya ye 64-bit hai?
- Kya loop `i` ko `k` se `n` tak chalata hai, dono shaamil?
- Kya nayi allowed value `pre[i - k]` hai, `pre[i - k + 1]` nahi?
- Kya `pre[i] - low` use hone se pehle `low` update hota hai?
- Kya `best` `LLONG_MIN` / `Long.MIN_VALUE` (ya pehle candidate) se shuru hota hai, kabhi 0 se nahi?
- Kya `k = n` chalta hai? Loop ek baar chalta hai, `low = 0` ke saath, aur `pre[n]` print karta hai.

**Input size ke baare me.** Sabse bade tests me 2 · 10^5 din hain, to C++ `ios::sync_with_stdio(false)` aur `cin.tie(nullptr)` use karta hai, aur Java chhoti `In` class (ek `BufferedReader` ek `StringTokenizer` ke saath). Output 1 number hai.

**Brute force ke saamne test karo.** Ek chhota stress test `n` 10 tak, `k` 1 se `n` tak aur nateeje `-5..5` me random inputs banata hai, dono programs chalata hai, aur pehle farak par rukta hai. Ye "theek `k`" aur `pre[i - k + 1]` wali chook kuch koshishon me dhoondh leta hai. "0 se shuru" ye tab dhoondhta hai jab wo aisa input banaye jahan `k` dinon ka har daur ghaate me ho, jo `k` ke `n` ke paas hone par aksar hota hai. Ye `int` prefix nahi dhoondhega, kyunki chhoti values chhote sums deti hain, isiliye hidden tests me `10^9` ke din hain.

**Overflow kaisa dikhta hai.** `10^9` ke 3 din aur `k = 1` ke saath sahi jawab `3000000000` hai. `int` prefix wala Java hal `2000000000` print karta hai: `pre[3]` `-1294967296` par wrap hota hai, to 3 din wala daur ghaata lagta hai, aur uski jagah 2 din wala daur jeetta hai. Na kuch crash hota hai na koi chetaavni.

[[code-tabs]]

C++ aur Java code kadam-dar-kadam milte hain: `n`, `k` aur nateeje padho, `pre` banao, phir ek `min` aur ek `max` ke saath 1 loop. C version `min` aur `max` ki jagah `if` statements ke saath wahi hai. JavaScript numbers ko 64-bit floats me rakhta hai, jo lagbhag `9 · 10^15` tak poore numbers ke liye theek hain; hamare prefix sums size me `2 · 10^14` se neeche rehte hain, to plain numbers safe hain.

## Jaancho aur seekho

Chalo code Sample 1 par chalate hain. 3 se 8 tak har aakhri din ke liye hum `pre[i]`, sabse chhota usable prefix `low`, us din khatam hone wala sabse achha daur, aur ab tak ka best dekhte hain.

[[visual:min-length-dry-run]]

Best din 3 par -13 se din 5 par 7 tak, aur din 7 par 9 tak badhta hai. `low` -13 tak tab pahunchta hai jab daur din 4 se shuru ho sakta hai, aur wahin rehta hai.

**Time complexity:** O(n): `pre` banane ke liye 1 pass aur aakhri din ke liye 1 pass, har din O(1) kaam. `n = 2 · 10^5` ke liye ye lagbhag `4 · 10^5` simple steps hain, brute force ke lagbhag `2 · 10^10` ke saamne.

**Space complexity:** `pre` ke liye O(n). Ye O(k) tak gir sakta hai: sirf ek running prefix aur aakhri `k` prefixes ek chhote ring buffer me rakho, kyunki `pre[i - k]` sabse purani value hai jo loop ko kabhi chahiye.

Dilchasp observations:

- **Lambai ki neeche ki limit ek deri ban jaati hai.** Candidate shuruaat `pre[i - k]` minimum me tab judti hai jab ant uske `k` steps aage pahunchta hai. `k = 1` par koi deri nahi aur tareeka prefix sums ke saath plain "best block" hai.
- **Neeche ki limit kabhi koi shuruaat nahi hataati.** Isiliye ek akela running minimum kaafi hai. Upar ki limit purani shuruaatein hataati, aur tab running minimum kaafi nahi hota.
- **"Kam se kam `k`" = "theek `k`" + ek optional poonch.** Kadane wala nazariya ye saaf dikhata hai.
- **Jawab minus infinity se shuru hota hai, 0 se nahi.** Khaali daur allowed nahi, aur chhota daur allowed nahi, to 0 safe farsh nahi.
- **`k = n` par jawab total hai.** Jo tareeka wahan `pre[n]` print na kare usme bug hai.

Humne kaise test kiya:

- Brute force ne, har shuruaat aur ant try karke, har chhota test check kiya.
- Inputs jahan sabse achha daur `k` se kahin lamba hai "theek `k`" pakadte hain.
- Ghaaton ke beech `k - 1` dinon ki mazboot run wale inputs `pre[i - k + 1]` pakadte hain; `k = 1` ke saath sab-ghaate wale inputs wahi chook pakadte hain, kyunki tab wo khaali daur allow karti hai.
- Sab-ghaate wale inputs, `k = 1`, `k = 2` aur `k = n` ke saath, `best` ko 0 se shuru karna pakadte hain.
- `k = 1` aur `k = n` loop ke dono siron ko check karte hain.
- `10^9` ke din (unme se 7 · 10^4 tak, totals `7 · 10^13` tak) `int` prefix pakadte hain.
- Chhote `k` ke saath 2 · 10^5 din O(n^2) brute force pakadte hain.

Aam galtiyan:

- Sliding window se "theek `k` din" hal karna.
- `pre[i - k + 1]` use karna, jo `k - 1` din allow karta hai.
- `best` ko 0 se shuru karna, taaki sab-ghaate wala input 0 print kare.
- Loop `i = k + 1` ya `i = 1` se shuru karna, jo din 1 se `k` ka daur chhod deta hai ya `pre` ko negative index par padhta hai.
- `pre` ko 32-bit `int` me rakhna.
- Plain Kadane chalakar baad me lambai "theek" karna.

Is chapter ke related problems: `circular-ring-best-sum` (ring par sabse achha block, complement trick se), `longest-best-stretch` (sabse achha sum aur us tak pahunchne wala sabse lamba block) aur `best-stretch-one-deletion` (sabse achha block jab 1 din hataaya ja sake).

Interview follow-ups:

- **Sabse achhe daur ke din bhi kaise print karoge?** Wo index rakho jahan `low` mila, `jLow`, aur jab `i` par `best` sudhre, `(jLow + 1, i)` store karo.
- **Agar daur me zyada se zyada `m` din bhi hone chahiye?** Ab purani shuruaatein allowed list se nikalti hain: sirf `i - m ≤ j ≤ i - k` wale `j` allowed hain. Window minimum monotonic deque se rakho, phir bhi O(n).
- **Agar sawaal kam se kam `k` dinon ka sabse achha average ho?** Average `x` par binary search: har din se `x` ghatao, aur poochho "kya kam se kam `k` dinon ka koi daur hai jiska total ≥ 0 ho?", jo yahi problem hai. Isme O(n log(range)) lagta hai.
- **Agar din ek ring banayein?** Kam se kam `k` dinon ka wrap daur sab kuch minus zyada se zyada `n - k` dinon ka seedha block hai, to tumhe upar ki lambai limit ke saath sabse chhota block chahiye, jo phir deque maangta hai.
- **Agar `k` `n` se bada ho sakta ho?** Tab koi daur nahi hota. Interviewer se tay karo ki kya print karna hai, jaise ek khaas message, aur loop se pehle `k > n` check karo.

**Revision card:** `pre[0..n]`; `i = k..n` ke liye: `low = min(low, pre[i - k])`, `best = max(best, pre[i] - low)`; `best` minus infinity se shuru karo; 64-bit; `j ≤ i - k`, `i - k + 1` nahi; "kam se kam" "theek" nahi hai.

**Jab block ki ek minimum lambai ho, har ant ke liye sabse achhi shuruaat rakho, aur har shuruaat ko race me tabhi aane do jab ant usse `k` din aage nikal jaaye.**
