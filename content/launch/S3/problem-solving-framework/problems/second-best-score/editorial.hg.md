## Samasya

**`n` scores diye hain, jo negative bhi ho sakte hain. Doosra sabse bada alag score print karo aur kitne players ke paas wo hai. Agar saare scores barabar hain, to `NONE` print karo.**

```
Input:
7
40 75 -10 75 60 60 12

Output:
60 2
```

Top score 75 hai, aur 2 players use baant-te hain. Barabar scores 1 score gine jaate hain, to doosra 75 silver score nahi hai. Agla alag score 60 hai, aur 2 players ke paas wo hai.

## Samasya samjho

Hum is chapter ke 4 steps use karte hain: samjho, plan banao, code likho, jaancho. Step 1 samajhna hai. Ye problem 1 line ki lagti hai, aur isiliye ise dheere padhna zaroori hai. 3 chhote shabd jawab badal dete hain: "alag", "negative" aur "NONE".

**Apne shabdon me kaho.** Alag scores ka set banao. Agar usme sirf 1 element hai, to jawab `NONE` hai. Warna set ka 2nd sabse bada element lo, aur gino ki original list me kitne players ke paas wo score hai.

Is restatement ko sample par check karte hain. Scores 40, 75, -10, 75, 60, 60, 12 hain. Alag scores -10, 12, 40, 60, 75 hain. 2nd sabse bada 60 hai. 2 players ke paas 60 hai. Jawab `60 2` match karta hai.

> **Note:** Jab statement kahe "barabar values ek hi baar gini jaati hain", to apne restatement me **alag** shabd likh do. Bahut saare galat solutions "doosra sabse bada score" ke liye sahi aur "doosra sabse bada alag score" ke liye galat hote hain.

### Input ke sawaal

- Kitne players? **`1 ≤ n ≤ 200000`.** To `n = 1` allowed hai, aur tab pakka koi doosra score nahi hai. O(n²) idea sabse bade `n` ke liye 4·10^10 steps karta hai, jo bahut dheema hai.
- Score kitna bada? **`-10^9 ≤ score ≤ 10^9`.** Har score `int` me fit hota hai. Hum kabhi 2 scores jodte nahi, to overflow nahi ho sakta. Lekin scores **negative** ho sakte hain, aur ye maayne rakhta hai ki hum apne variables kaise shuru karte hain.
- Kya scores repeat ho sakte hain? **Haan,** jitni baar chahein. Har player ka score same ho sakta hai.

### Output ke sawaal

- Kya print hota hai? **`NONE`, ya 1 line par 2 numbers:** score aur ginti.
- Theek kab `NONE` hai? **Jab sirf 1 alag score ho.** Isme `n = 1` aur `-5 -5 -5 -5` jaisi lists aati hain.

Ab pata hai kya nikaalna hai. Plan ka samay.

## Hal tak pahuncho

Step 2: examples, edge cases, brute force, phir ek observation.

**Example 1:** `40 75 -10 75 60 60 12` → `60 2`.

**Kyun ye example?** Top score 2 players baant-te hain. Jo "alag" shabd bhool jaata hai wo 75 jawab dega. Isme silver score par bhi tie hai, to ginti 2 hai, 1 nahi.

**Example 2:** `-5 -5 -5 -5` → `NONE`.

**Kyun ye example?** Ye "koi jawab nahi" wala case hai. Jo program ise nahi sambhaalta wo koi number print karega, aksar khud -5.

**Example 3:** `-8 -3 -20 -3 -8` → `-8 2`.

**Kyun ye example?** Saare scores negative hain. Jo program chupchaap maan leta hai ki "score kam se kam 0 hai" wo yahan toot jaata hai.

**Limits se edge cases:**

- `n = 1`: `NONE`.
- 2 barabar scores, jaise `7 7`: `NONE`.
- Top score kai baar, phir 1 neeche: `9 9 9 9 9 4` → `4 1`.
- Positive gold score aur negative silver score: `5 -2 -2 -7` → `-2 2`.
- Gold score theek 0: `0 0 -1 0 -1` → `-1 2`.
- Sabse bade aur sabse chhote scores, 10^9 aur -10^9.

### Brute force

Brute force definition ko shabd-shabd follow karta hai. Score `x` silver score tabhi hai jab `x` se upar theek 1 **alag** score ho. To:

```
answer = none
for each player i:
    higher = the set of different scores y with y > a[i]
    if higher has exactly 1 element:
        answer = a[i]
if answer is none: print NONE
else: print answer and the number of players with that score
```

Ye saaf taur par sahi hai: ye har player ke liye definition check karta hai. Lekin `n` players me se har ek ke liye ye saare `n` scores scan karta hai, to ye O(n²) hai. `n = 200000` ke liye ye 4·10^10 comparisons hain. C++ me bhi, lagbhag 10^9 simple steps per second par, ye 1 second ki limit ke saamne 10 seconds se zyaada hai. Ise hum chhote tests ke checker ki tarah rakhte hain.

> **Note:** Brute force hamari samajh ka test bhi hai. Agar tum dheema par pakka sahi version nahi likh sakte, to tumne problem abhi samjhi nahi hai. Step 1 par wapas jao.

### Optimal

Jawab dekhne ka ek alag tareeka, jaise teacher score sheet padhti hai. Tum scores 1-1 karke padhte ho, aur dimaag me sirf ab tak ke 2 sabse bade alag scores aur har ek ke players ki ginti rakhte ho. Aur kuch yaad rakhne ki zaroorat nahi.

**Observation: jab naya score `x` aata hai, to sirf 5 cheezein ho sakti hain.** Rakhe hue 2 scores ko `best` aur `second` kaho, ginti `c1` aur `c2` ke saath:

1. `x > best`: naya top score. Purana best second ban jaata hai: `second = best`, `c2 = c1`. Phir `best = x`, `c1 = 1`.
2. `x == best`: top par 1 aur player: `c1 = c1 + 1`.
3. `best > x > second`: naya second score: `second = x`, `c2 = 1`.
4. `x == second`: second par 1 aur player: `c2 = c2 + 1`.
5. `x < second`: kuch nahi badalta. Ye score kabhi silver score nahi ban sakta, kyunki 2 alag bade scores pehle se hain.

Case 1 sahi kyun hai? Purana best ab tak dekha sabse bada score hai jo `x` se alag hai, kyunki `x` ab tak ki har cheez se bada hai. To wahi theek naya second best hai. Aur `c1` me gine saare players ab second score ke hain, to `c2 = c1`.

Case 5 ko bhoolna safe kyun hai? Scores sirf aate hain, kabhi jaate nahi. Agar `x` ke upar 2 alag scores abhi hain, to wo aakhir tak rahenge, to `x` kabhi top 2 me nahi aa sakta.

**Aakhir me jawab sahi kyun hai?** Har score ke baad hum 1 vaada nibhaate hain: `best` ab tak padha sabse bada score hai, `second` ab tak padha sabse bada score hai jo `best` se alag hai, aur `c1`, `c2` ginte hain ki ab tak padhe kitne players ke paas wo hain. Shuru me, jab kuch nahi padha, vaada sach hai. 5 me se har case use sach rakhta hai, jaisa abhi check kiya. To aakhri score ke baad vaada poori list ko describe karta hai, aur `c2` ke saath `second` theek jawab hai. Aisa vaada, jo loop se pehle sach ho aur har step use nibhaaye, loop invariant kehlata hai. 1-pass method sahi hai, ye khud ko samjhaane ka ye sabse saaf tareeka hai.

**Shuru kaise karein?** Pehle score se pehle na koi best hai na second. Hume ek value chahiye jiska matlab ho "abhi kuch nahi" aur jo har mumkin score se neeche ho, taaki pehla asli score hamesha case 1 jeete. Scores -10^9 tak jaate hain, to C++ me `LLONG_MIN`, Java me `Long.MIN_VALUE`, ya -10^9 se neeche koi bhi number use karte hain. Aakhir me, agar `second` me abhi bhi wahi value hai, to sirf 1 alag score tha: `NONE` print karo.

```
best = second = NEG       (NEG is below every score)
c1 = c2 = 0
for each score x:
    if x > best:        second, c2 = best, c1;  best, c1 = x, 1
    elif x == best:     c1 = c1 + 1
    elif x > second:    second, c2 = x, 1
    elif x == second:   c2 = c2 + 1
print NONE if second == NEG, else second and c2
```

1 pass, har score par kuch comparisons: O(n) time aur O(1) extra memory. Scores store karne ki bhi zaroorat nahi.

Ek beech ka raasta bhi hai: scores sort karo, phir upar se neeche chalo, top score ki saari copies chhodo, aur agle wale ki copies gino. Ye O(n log n) hai, sahi karna aasaan, aur yahan kaafi tez. 1-pass method chhota hai aur use array ki zaroorat hi nahi, isliye wahi hamara main solution hai.

Chalo 1-pass method Example 3 par bhi chalate hain, kyunki ye wo case hai jo laaparwaah code todta hai. Scores -8, -3, -20, -3, -8 hain. -8 aata hai: start value ko harata hai, to `best = -8`, 1 player. -3 aata hai: naya top, to -8 neeche `second` par 1 player ke saath jaata hai, aur `best = -3`. -20 `second` se neeche hai: kuch nahi. -3 phir: top par tie, `c1 = 2`. -8 phir: second par tie, `c2 = 2`. Jawab `-8 2` hai. Har step ne asli scores ko asli scores se compare kiya; start value sirf ek baar use hui, bilkul pehle score ke liye.

Aur Example 1 par sort wala beech ka raasta: sort karne par scores -10 12 40 60 60 75 75 hain. Aakhir se shuru karo aur har 75 ke paar left jao: 2 steps. Ab hum 60 par khade hain, silver score. Ginte hue har 60 ke paar left jao: 2 players. Agar top score chhodte hue hum left sire se bahar nikal jaate, to har score barabar hota, aur jawab `NONE` hota.

Ab lalchaane wale galat mod.

**Galat mod 1: sort karke `a[n - 2]` lena.** Sort ke baad 2nd sabse bada **element** position `n - 2` par hai. **Lekin ye galat jawab deta hai!** Example 1 par sorted list -10 12 40 60 60 75 75 hai, aur `a[n - 2]` 75 hai, phir se top score. Program `60 2` ki jagah `75 2` print karta hai. Example 2 par ye `NONE` ki jagah `-5 4` print karta hai. 2nd sabse bada element 2nd sabse badi **alag** value nahi hai. Agar sort karte ho, to pehle top score ki copies chhodni padengi.

**Galat mod 2: 0 se shuru karna.** Bahut log `best = 0, second = 0` likhte hain, jaise running total shuru karte. **Lekin ye galat jawab deta hai!** Example 3 par har score negative hai. Koi score 0 se bada nahi, to `best` aur `second` 0 hi rehte hain, kisi player ka score 0 nahi, aur program `-8 2` ki jagah `NONE` print karta hai. Ye tab bhi fail hota hai jab gold score positive aur silver negative ho, jaise `5 -2 -2 -7`: -2 kabhi "0 se zyaada" nahi, to `second` 0 rehta hai. Start value har mumkin score se neeche honi chahiye, jo step 1 ki limits ne bataya: -10^9.

**Galat mod 3: C++ me brute force.** O(n²) loop sahi hai. Lekin `n = 200000` ke liye ise 4·10^10 comparisons chahiye. Hamari machine par ye lagbhag 17 seconds chala. Verdict Time Limit Exceeded hai.

> **Note:** "Maximum ko 0 se shuru karo" un problems ki aadat hai jahan saari values positive hoti hain. Har baar values ki neeche wali limit padho. Agar wo 0 se neeche hai, to tumhari start value bhi usse neeche honi chahiye.

**C++.** `<climits>` se `long long best = LLONG_MIN, second = LLONG_MIN;` (`bits/stdc++.h` ise include karta hai). Scores `int` me fit hote hain, lekin sentinels ke liye `long long` comparison ko simple rakhta hai.

**Java.** `long best = Long.MIN_VALUE, second = Long.MIN_VALUE;`. `BufferedReader` aur `StringTokenizer` se padho, kyunki `Scanner` ke saath 200000 numbers dheeme honge.

**Python.** -10^9 se neeche koi bhi number start value ki tarah chalta hai, jaise `-(10**18)`. `float('-inf')` bhi chalega, lekin tab tum floats ko integers se compare karte ho; plain integer zyaada saaf hai.

**JavaScript.** `-Infinity` ek asli `number` hai jo har score se neeche hai, aur integers se sahi compare hota hai.

## Code likho

Step 3 code hai. 4 cases ek `if / else if` chain hain, aur tests ka order maayne rakhta hai. Type karne se pehle checks:

- Kya `best` aur `second` -10^9 se neeche shuru hote hain, 0 par nahi?
- Kya `x > best` pehle test hota hai, aur kya wo `best` aur `c1` ko overwrite karne se pehle `second` aur `c2` me le jaata hai?
- Kya `x == best`, `x > second` se pehle test hota hai, taaki top par tie naya second na samjha jaaye?
- Kya `second` se neeche ka score kuch nahi badalta?
- Kya `NONE` theek tab print hota hai jab `second` kabhi set nahi hua?

[[code-tabs]]

C++ aur Java versions 4 tests ki wahi chain hain. Python tuple assignment use karta hai, `second, c2 = best, c1`, jo dono values ek saath le jaata hai.

## Jaancho aur seekho

Step 4 jaanch hai. Chalo Example 1 ko score by score dekhte hain.

[[visual:silver-dry-run]]

40 aata hai: start value ko harata hai, to `best = 40`, 1 player. 75 aata hai: naya top, to 40 neeche `second` par 1 player ke saath, aur `best = 75`. -10 `second` se neeche hai, to kuch nahi hota. 75 phir: top par tie, `c1 = 2`. 60, 40 aur 75 ke beech hai, to wo naya `second` hai, 1 player. 60 phir: second par tie, `c2 = 2`. 12, 60 se neeche hai, kuch nahi hota. Jawab `60 2` hai.

Step 2 ke edge cases, haath se:

- `7 7`: 7 `best` banta hai, doosra 7 tie karta hai. `second` kabhi set nahi hota: `NONE`.
- `9 9 9 9 9 4`: `c1` badhkar 5 hota hai; 4 `second` banta hai: `4 1`.
- `5 -2 -2 -7`: 5 `best` hai, -2 `second` banta hai, -2 tie karta hai, -7 neeche hai: `-2 2`. 0 se shuru wala version `NONE` print karta hai.
- `0 0 -1 0 -1`: 3 players ke saath `best = 0`, 2 ke saath `second = -1`: `-1 2`.
- `3 1 2 3 2`: 3, phir second ki tarah 1, phir 2 second me 1 ki jagah leta hai, phir 3 top se tie karta hai, phir 2 second se tie karta hai: `2 2`.

Apni machine par 1 minute ka check kisi script se pehle teeno 3 galat mod pakad leta hai: 3 samples chalao. Example 1 `a[n - 2]` ko pakadta hai (wo 75 print karta hai), Example 2 gayab `NONE` ko pakadta hai, aur Example 3 0 se shuru ko pakadta hai. Phir 200000 scores wali 1 file banao, jaise `python3 gen.py` se, aur us par apna program time karo. Agar ye palak jhapakne se zyaada leta hai, to kahin O(n²) loop hai.

### Ek chhota stress test

Brute force upar wale scores ke sets banata hai; hamara solution 4 variables rakhta hai. Inka kuch bhi saajha nahi, jo inhe ek doosre ke achhe checker banata hai:

```
for t in $(seq 1 500); do
  echo "$t 8 small" | python3 gen.py > in.txt
  python3 brute.py < in.txt > want.txt
  ./fast < in.txt > got.txt
  cmp -s want.txt got.txt || { echo "differs on test $t"; cat in.txt; break; }
done
```

-5 se 5 tak ke 8 scores ke saath, top par ties, second par ties, saari barabar lists aur saari negative lists 500 rounds me kai baar aati hain. Agar tumhari `if` chain me tests galat order me hain, to ye loop use seconds me dhoondh leta hai.

> **Note:** `if` tests ka order bugs ke chhupne ki purani jagah hai. Apne code me `x == best` aur `x > second` ki jagah badal kar stress test chalao: ye turant fail hota hai, pehle hi input par jahan koi score top se tie karta hai.

**Time complexity:** O(n): har score par zyaada se zyaada 4 comparisons ke saath 1 pass.

**Space complexity:** O(1) extra; scores rakhne ki zaroorat nahi.

Dilchasp observations:

- **Chhota summary rakhna sab kuch rakhne se behtar hai.** 200000 scores ke sawaal ka jawab dene ke liye 4 variables kaafi hain.
- **Start value algorithm ka hissa hai.** Use har mumkin input se neeche hona chahiye, aur limits batati hain ki wo kahan hai.
- **"Alag" tumhare dimaag ka data structure badal deta hai:** tum scores rakhte ho, players nahi.

Humne kaise test kiya:

- Brute force ne har sample, edge aur chhota random test check kiya.
- Jin lists me top score repeat hota hai wo `a[n - 2]` ko pakadti hain.
- Sirf negative scores wali lists, aur positive gold ke saath negative silver, 0 se shuru ko pakadti hain.
- 200000 scores O(n²) loop ko pakadte hain.
- Jin lists me har score barabar hai wo sabse bade size par `NONE` check karti hain.

Aam galtiyan:

- Ties chhode bina sort ke baad `a[n - 2]`.
- Start value ki tarah `best = 0` ya `second = 0`.
- `x == best` se pehle `x > second` test karna, jisse top par tie "naya second" ban jaata hai.
- Naya top purane best ko neeche dhakelta hai tab `c2 = c1` bhoolna.

Is chapter ki related problems: `triangle-from-sticks` (sort karo, phir top ke paas padosi dekho) aur `window-of-k-sum` (ek aur 1-pass problem jahan best jawab ki start value ek jaal hai).

Interview follow-ups:

- **Agar k-th sabse bada alag score chahiye to?** Sort karo, duplicates hatao, aur aakhir se k-th lo: O(n log n). Chhote `k` ke liye padhte hue zyaada se zyaada `k` alag scores ki sorted list rakho.
- **Agar scores stream me aayein aur har ek ke baad jawab dena ho to?** 1-pass method pehle se yahi karta hai: har score ke baad `second` aur `c2` ab tak ka jawab hain.
- **Agar bahut saari queries hon, har ek players ki ek range ke baare me to?** Tab ek segment tree jiske nodes top 2 alag values aur unki ginti rakhte hain, har query O(log n) me deta hai; 2 nodes ko jodna wahi 5 cases use karta hai.

**Revision card:** `best, c1, second, c2` ke saath 1 pass, sab har score se neeche se shuru. Naya top purane best ko neeche dhakelta hai; tie ginti me judta hai; beech ka score naya second banta hai; neeche ka score kuch nahi badalta. Agar `second` kabhi set nahi hua to `NONE`. O(n).

**Pehle 3 chhote shabd padho: alag scores, negative values aur NONE is problem ka faisla karte hain, loop nahi.**
