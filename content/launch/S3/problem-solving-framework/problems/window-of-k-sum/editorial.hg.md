## Samasya

**`n` values (har ek size me 2·10^9 tak, positive ya negative) aur ek length `k` di hai. `k` lagaataar values ka sabse bada sum print karo aur wo pehli position jahan us sum wala daur shuru hota hai.**

```
Input:
8 3
2 -1 5 -3 6 -2 4 0

Output:
8 3
```

3 dinon ke daur din 1 se 6 tak shuru hote hain aur unka jod 6, 1, 8, 1, 8 aur 2 hai. Sabse bada total 8 hai. Ye do baar aata hai, din 3 aur din 5 se shuru hokar, aur hum pehla wala, din 3, report karte hain.

## Samasya samjho

Ye chapter ki aakhri problem hai, to chalo dhyaan se saare 4 steps use karte hain: samjho, plan banao, code likho, jaancho. Step 1: koi code nahi. Kaam ko dobara kehte hain aur har limit padhte hain.

**Apne shabdon me kaho.** Dinon ko 1 se gino. **Window** lagaataar `k` dinon ka ek block hai, jo kisi din `l` se shuru hota hai jahan `1 ≤ l ≤ n - k + 1`. Theek `n - k + 1` windows hain. Hume sabse bada window sum chahiye, aur us sum wali windows me se sabse chhota `l`.

Pakka karne ke liye sample me windows ginte hain. `n = 8` aur `k = 3` ke saath 8 - 3 + 1 = 6 windows hain: din 1 se 3, 2 se 4, 3 se 5, 4 se 6, 5 se 7 aur 6 se 8. Aakhri window din 6 se shuru hokar theek din 8 par khatam hoti hai. Jo loop sirf `n - k` baar chalta hai wo ise chhod dega, aur kisi doosre input par best window theek wahi aakhri ho sakti hai. Hamare output-edge tests me aisa case hai.

Us restatement ka har hissa ek faisla chhupata hai:

- "theek `k` din": "zyaada se zyaada `k`" nahi. Chhota daur allowed nahi hai, chahe uska sum bada ho.
- "sabse bada sum": ye **negative** ho sakta hai. Agar har din negative hai, to jawab sabse kam buri window hai, 0 nahi.
- "sabse chhota `l`": ties left ki taraf tootte hain.

> **Note:** Tie ka rule abhi apne restatement me likh lo. Code me ye 1 character banta hai: `>` best sum wali pehli window rakhta hai, `>=` aakhri. Ise step 1 me tay karna step 4 me ek galat jawab bachata hai.

### Input ke sawaal

- Kitne din? **`1 ≤ k ≤ n ≤ 200000`.** To `k = n` (sirf 1 window) aur `k = 1` (har din ek window) dono allowed hain.
- Value kitni badi? **`-2·10^9 ≤ value ≤ 2·10^9`.** 1 value `int` me fit hoti hai, jiski limit 2147483647 hai. Lekin 2·10^9 ki sirf 2 values ka sum 4·10^9 hai, jo fit nahi hota. Sabse bada mumkin window sum size me 200000 · 2·10^9 = 4·10^14 hai. Iske liye C++ me `long long` aur Java me `long` chahiye. Dono lagbhag 9.22·10^18 tak jaate hain, to kaafi jagah hai.
- Negative values? **Haan.** Har window sum negative ho sakta hai.

### Output ke sawaal

- Kya print hota hai? **2 numbers:** best sum aur wo din jahan uski sabse pehli window shuru hoti hai.
- Kya sum negative ho sakta hai? **Haan**, aur tab use negative hi print karna hai.

Ab kaam saaf hai. Chalo plan banate hain.

## Hal tak pahuncho

Step 2: examples, edge cases, brute force, aur use tez banane wala observation.

**Example 1:** `2 -1 5 -3 6 -2 4 0`, `k = 3` ke saath → `8 3`.

**Kyun ye example?** Isme best sum ka tie hai (din 3 aur 5 par). Ye check karta hai ki hum **pehli** window rakhte hain, to `>=` din 5 print karke fail hoga.

**Example 2:** `-5 -1 -3 -8`, `k = 2` ke saath → `-4 2`.

**Kyun ye example?** Har value negative hai, to har window sum bhi negative hai: -6, -4 aur -11. Jawab -4 hai, 0 nahi. Jo program apna "ab tak ka best" 0 se shuru karta hai wo yahan `0 1` print karta hai.

**Example 3:** `2000000000 2000000000 -2000000000`, `k = 2` ke saath → `4000000000 1`.

**Kyun ye example?** Pehli window ka jod 4000000000 hai, 2147483647 se zyaada. Har value `int` me fit hoti hai, par unka sum nahi.

**Limits se edge cases:**

- `n = k = 1`: 1 window, 1 value: jawab wahi value aur din 1.
- `k = 1`: sabse badi akeli value, uski pehli position par.
- `k = n`: sirf 1 window, poori list, din 1 se.
- Saari values barabar: har window tie karti hai, to start 1 hona chahiye.
- -2147483648 se neeche ke sums, jaise -2·10^9 ki 2 values.

### Brute force

Brute force definition hi hai: har start `l` ke liye `l` se `k` values jodo, aur best rakho.

```
best = none
for l from 1 to n - k + 1:
    s = a[l] + a[l + 1] + ... + a[l + k - 1]
    if best is none or s > best:
        best = s, start = l
print best, start
```

Ye pakka sahi hai. Kitna tez? `n - k + 1` windows hain, aur har ek me `k` additions, to kaam `(n - k + 1) · k` hai. Jab `k` bahut chhota ya `n` ke kareeb ho to ye chhota hai, lekin jab `k` lagbhag `n / 2` ho to sabse bada. `n = 200000` aur `k = 100000` ke liye ye lagbhag 100000 · 100000 = 10^10 additions hain. Ye lagbhag 10 seconds ya zyaada hai, 1 second ki limit se bahut aage. Ise chhote tests ke checker ki tarah rakhte hain.

`n = 200000` ke liye ispar numbers lagaate hain. `k = 1` ke saath 1 value ki 200000 windows hain: 200000 additions, turant. `k = 200000` ke saath 200000 values ki 1 window hai: phir 200000 additions. `k = 100000` ke saath 100000 values wali 100001 windows hain: lagbhag 10^10 additions. Wahi program 2 inputs ke liye turant hai aur 3rd ke liye bekaar. Jo test set sirf bahut chhoti aur poori windows try karta hai wo kabhi nahi pakdega.

> **Note:** Brute force ka andaaza lagaate waqt har parameter ki sabse buri value try karo, sirf sabse badi nahi. Yahan sabse bada `k` sasta hai (1 window), aur beech wala `k` mehnga.

### Optimal

Chalo dekhte hain ki 2 padosi windows ke beech kya badalta hai. `k = 3` ke saath Example 1 lo:

```
window at day 1: 2 + (-1) + 5          = 6
window at day 2:     (-1) + 5 + (-3)   = 1
```

Dono 2 windows 2 values share karti hain, `-1` aur `5`. 1 din right khisakne par 1 value left se jaati hai (2) aur 1 value right se aati hai (-3).

**Observation: agla window sum purana sum hai, minus jaane wali value, plus aane wali value.** 0-based positions me, jab window ka right sira position `i` par jaata hai, to `a[i - k]` jaata hai aur `a[i]` aata hai:

```
s = s - a[i - k] + a[i]
```

Check karo: 6 - 2 + (-3) = 1. Match karta hai.

To pehli window ek baar jodte hain, `k` steps me, aur phir har doosri window ki keemat 1 subtraction aur 1 addition hai. Poora kaam O(n) hai. Ise **sliding window** kehte hain: window array par khisakti hai aur hum uska sum dobara nikaalne ki jagah update karte hain.

```
s = a[0] + a[1] + ... + a[k - 1]
best = s, start = 1
for i from k to n - 1:
    s = s + a[i] - a[i - k]
    if s > best:
        best = s, start = i - k + 2
print best, start
```

`i - k + 2` kahan se aata hai? 0-based position `i` par khatam hone wali window 0-based position `i - k + 1` se shuru hoti hai. Din 1 se gine jaate hain, to 1 aur jodte hain: `i - k + 2`. Pehle slide, `i = k`, ke liye start din 2 hai, jo sahi hai.

**Ye sahi kyun hai?** Hum 1 vaada nibhaate hain: `i` par khatam hone wali window sambhaalne ke baad, `s` us window ka sum hai, aur `best`, `start` ab tak ki best window batate hain, ties me sabse pehli. Pehli window ke baad ye sach hai. Observation se har slide `s` ko agli window ka exact sum banata hai. Aur `best` sirf tab badalta hai jab `s` strictly bada ho, to tie par pehla start rehta hai. Aakhri window ke baad vaada saari windows ko cover karta hai.

Formula `s = s - a[i - k] + a[i]` ke saath Example 1 chalate hain. Pehli window: 2 - 1 + 5 = 6, din 1 par best 6. Agla: 6 - 2 + (-3) = 1. Agla: 1 - (-1) + 6 = 8, din 3 par naya best. Agla: 8 - 5 + (-2) = 1. Agla: 1 - (-3) + 4 = 8, tie, strictly bada nahi, to din 3 rehta hai. Aakhri: 8 - 6 + 0 = 2. Jawab `8 3` hai.

Ek doosra O(n) raasta bhi jaanne layak hai: **prefix sums**. `p[0] = 0` aur `p[j] = a[0] + ... + a[j - 1]` lo. Tab 0-based position `l` se shuru hone wali window ka sum `p[l + k] - p[l]` hai. `p` 1 pass me banao, phir saari `n - k + 1` windows me se har ek ko 1 subtraction se check karo. Ye utna hi tez hai aur 1 aur array leta hai. Sliding window wahi idea hai jisme prefix array 1 running variable me samet diya gaya hai. Prefix sums tab jeette hain jab ek hi array par bahut saare alag window sawaal poochne hon; 1 fix `k` ke liye sliding window chhota hai.

Ab galat mod.

**Galat mod 1: C++ me brute force.** 10^10 steps ke liye "C++ tez hai" kaafi nahi. Jo numbers ye print karta wo sahi hain; bas ye unhe samay par print hi nahi kar paata. Hamari machine par `n = 200000` aur `k = 100000` wale test par C++ brute force ne 1 second ki limit ke saamne lagbhag 3.3 seconds liye. Verdict Time Limit Exceeded hai.

**Galat mod 2: `int` sums.** Har value `int` me fit hoti hai, to `int s` theek lagta hai. Sums ke liye ye jaal hai. Example 3 par pehli window 2000000000 + 2000000000 = 4000000000 hai, jo Java me wrap hokar -294967296 banti hai. Agli window `a[2] - a[0] = -4000000000` nikaalti hai, jo bhi wrap hokar +294967296 banta hai, to `s` 0 ho jaata hai. Wo 0, -294967296 se behtar lagta hai, aur program `4000000000 1` ki jagah `0 2` print karta hai. C++ me signed `int` overflow undefined behaviour hai, jo aur bura hai. Fix: `s` aur `best` ke liye C++ me `long long` aur Java me `long`. C++ me subtraction `a[i] - a[i - k]` bhi `long long` me honi chahiye, to array bhi `long long` me rakho.

**Galat mod 3: `best = 0`.** Best ko 0 se shuru karna un problems ki aadat hai jahan sums kabhi negative nahi hote. **Lekin ye galat jawab deta hai!** Example 2 par har window sum negative hai, koi window kabhi 0 ko nahi harati, aur program `0 1` print karta hai, aisa sum jo kisi window ka nahi. Fix hai `best` ko pehli window ke sum se shuru karna, jo hamesha ek asli jawab hai. `LLONG_MIN` se shuru karna bhi chalta hai, lekin tab pehli window ko baaki sab ki tarah compare karna padta hai.

> **Note:** "Best ko pehle asli candidate se shuru karo" har maximum ke liye safe aadat hai. Use input me na hone wali value hara nahi sakti, aur use kisi khaas sentinel ki zaroorat nahi.

**C++.** `vector<long long> a(n)`, `long long s, best`, aur fast I/O lines. Loop 5 lines ka hai.

**Java.** `long[] a`, `long s, best`, `BufferedReader` aur `StringTokenizer` se padho. `Long.parseLong` har value padhta hai.

**Python.** Pehli window ke liye `sum(a[:k])`, phir wahi loop. Integers ki koi size limit nahi, to galat mod 2 ho hi nahi sakta.

**JavaScript.** Size me sabse bada sum 4·10^14 hai, 2^53 (lagbhag 9·10^15) se neeche, to plain numbers exact hain. `BigInt` ki zaroorat nahi.

## Code likho

Step 3 code hai. Type karne se pehle checks:

- Kya `s` aur `best` 64-bit (`long long`, `long`) hain, aur kya subtraction 64 bits me hoti hai?
- Kya `best` pehli window ke sum se shuru hota hai, 0 se nahi?
- Kya loop `i` ko `k` se `n - 1` tak chalata hai, `a[i - k]` hatakar aur `a[i]` jodkar?
- Kya update `s > best` (strict) hai, taaki ties pehla start rakhein?
- Kya start 1 se gine din ki tarah print hota hai: `i - k + 2`?

[[code-tabs]]

Teeno 3 references wahi 8 lines hain. Farak sirf type names aur input padhne ke tareeke me hai.

## Jaancho aur seekho

Step 4 jaanch hai. Chalo Example 1 par window ko khisakte dekhte hain.

[[visual:window-dry-run]]

Pehli window, din 1 se 3, ka jod 6 hai, aur ab tak yahi best hai. Din 2 se 4 par khisakna 2 hatata hai aur -3 jodta hai: 1. Din 3 se 5 par khisakna -1 hatata hai aur 6 jodta hai: 8, din 3 se naya best. Din 4 se 6, 5 hatate hain aur -2 jodte hain: 1. Din 5 se 7, -3 hatate hain aur 4 jodte hain: 8, sirf tie, to best din 3 par rehta hai. Din 6 se 8, 6 hatate hain aur 0 jodte hain: 2. Output `8 3` hai.

Step 2 ke edge cases, haath se:

- `k = 1` ke saath `3 -1 3 2 3`: windows akeli values hain; sabse badi 3 hai, pehli baar din 1 par: `3 1`.
- `k = 5` ke saath `-1 -2 -3 -4 -5`: sirf 1 window: `-15 1`.
- `k = 2` ke saath `0 0 0 0 0 0`: har window 0 hai: `0 1`. `>=` wala update `0 5` print karta.
- `k = 3` ke saath `-9 -9 -1 -1 -1 -9`: best window din 3 se 5 hai: `-3 3`. `best = 0` ke saath ye `0 1` print karta.
- `k = 3` ke saath `1 2 3 -100 3 2 1`: windows 6, -95, -94, -95, 6: `6 1`, `6 5` nahi.

Stress test se pehle 1 minute ka check: 3 samples chalao. Example 1 `>=` ko pakadta hai, Example 2 `best = 0` ko, aur Example 3 `int` ko. Phir `n = 200000` aur `k = 100000` wali 1 badi file banao aur apna program time karo: agar ye ek pal se zyaada leta hai, to chhupa hua O(n · k) loop abhi bhi andar hai.

### Ek chhota stress test

```
for t in $(seq 1 500); do
  echo "$t 9 3 small" | python3 gen.py > in.txt
  python3 brute.py < in.txt > want.txt
  ./fast < in.txt > got.txt
  cmp -s want.txt got.txt || { echo "differs on test $t"; cat in.txt; break; }
done
```

-5 se 5 tak ki 9 values ke saath windows ke beech ties hamesha hote hain, aur saari negative windows bhi aati hain. Brute force har window shuru se dobara nikaalta hai aur sliding update ke saath koi code share nahi karta, to `a[i - k]` ya `i - k + 2` me off-by-one kuch hi rounds me dikh jaata hai. `3` ko `1` aur `9` me badlo taaki `k` ki 2 extreme values test hon.

> **Note:** Extreme parameters ko jaan-boojhkar stress-test karo. `k = 1` aur `k = n` wo jagah hain jahan window code aksar 1 position aage padh leta hai.

**Time complexity:** O(n): pehli window ke liye `k` additions, phir har slide par 2 operations.

**Space complexity:** values ke liye O(n). (Pichhli `k` values ki queue se ye O(k) ho sakta hai, lekin array simple hai.)

Dilchasp observations:

- **Padosi windows lagbhag sab kuch share karti hain.** Share hissa pehchanne ne O(n · k) ko O(n) bana diya.
- **Maximum ki start value ek asli faisla hai.** Pehli window hamesha valid jawab hai; 0 nahi.
- **Ties jawab ka hissa hain.** 1 character, `>` ya `>=`, tay karta hai ki kaunsa start print hoga.

Humne kaise test kiya:

- Brute force ne har sample, edge aur chhota random test check kiya.
- `n = 200000` aur `k = 100000` wala test O(n · k) loop ko pakadta hai.
- 2·10^9 ke paas ki values 2-value sums ko bhi `int` me overflow karwa deti hain.
- Saari negative values `best = 0` ko pakadti hain.
- Barabar values har window ko tie karwa kar sabse pehla start check karti hain.

Aam galtiyan:

- `int` sums, ya `long long` sum ke andar `int` subtraction `a[i] - a[i - k]`.
- Start value ki tarah `best = 0`.
- Update me `>=`, jo aakhri best window report karta hai.
- 0-based start print karna, ya window ka start ki jagah end.

Is chapter ki related problems: `second-best-score` (ek aur 1-pass maximum jahan start value jaal hai) aur `mirror-string-fix` (positions ka ek aur pair jo saath chalta hai).

Interview follow-ups:

- **Agar window ki length 1 se `k` tak kuch bhi ho sakti ho to?** Tab fix size ki sliding window kaafi nahi; prefix sums use karo aur har end ke liye pichhli `k` positions me sabse chhota prefix, monotonic deque me rakha hua. O(n).
- **Agar kisi bhi length ka sabse bada sum chahiye, bina limit ke to?** Ye classic best-subarray problem hai: har position par khatam hone wala best sum rakho, ya to pichhla daur badhaao ya naya shuru karo. O(n).
- **Agar values stream me aayein aur memory O(k) tak seemit ho to?** Pichhli `k` values ko size `k` ke circular buffer me rakho; `a[i - k]` wahi slot hai jise tum overwrite karne wale ho.

**Revision card:** pehli window jodo, phir har agli window ke liye `s += a[i] - a[i - k]`; `best` ko `long long` / `long` me rakho, pehli window se shuru karo, aur sirf strictly bade sum par update karo, start `i - k + 2` ke saath. O(n).

**Padosi windows 2 values chhodkar sab share karti hain: sum update karo, dobara mat nikaalo, aur pehli window ko pehla best banne do.**
