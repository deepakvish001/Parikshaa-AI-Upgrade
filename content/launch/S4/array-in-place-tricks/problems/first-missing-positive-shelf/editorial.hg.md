## Samasya

**`n` shelf labels diye hain, jo negative, 0, bahut bade ya repeat ho sakte hain. Wo sabse chhota positive integer print karo jo labels me se koi nahi hai.**

```
Input:
7
5 3 7 1 3 -4 2

Output:
4
```

Positive labels 1, 2, 3, 5 aur 7 hain (3 do baar use hua hai). Label -4 nahi ginta, kyunki wo positive nahi hai. 1, 2 aur 3 le liye gaye, to pehla khaali number 4 hai.

## Samasya samjho

Chalo dheere chalte hain aur task waise padhte hain jaise Neha padhegi. Uske paas labels ka dher hai. Kuch kachra hain: 0, negative numbers, croron wale numbers. Kuch repeat hain. Use **pehla khaali positive number** chahiye: 1 check karo, phir 2, phir 3, aur pehle us number par ruko jise koi use nahi karta.

Hal ka dhaancha, hal jaane se pehle:

```
read n and the n labels -> find the first k = 1, 2, 3, ... that is not a label -> print k
```

Ye dhaancha khud ek sahi program hai. Poori problem beech wale step ko tez karne ki hai, aur interview ke liye, use **doosre array ke bina** karne ki.

### Input ke sawaal

- Kitne labels? **1 se 10^5 tak.**
- Label kitna bada ho sakta hai? **-10^9 se 10^9 tak.** Dono sire 32-bit `int` me aate hain, to har label ke liye `int` kaafi hai.
- Kya label 0 ho sakta hai? **Haan.** Aur 0 positive **nahi** hai, to wo kabhi us number ko nahi bharta jise hum dhoondh rahe hain.
- Kya labels repeat ho sakte hain? **Haan,** koi bhi label bahut si shelves par aa sakta hai. Repeat sirf 1 number use karta hai.
- Kya labels sorted hain? **Nahi,** wo kisi bhi order me aate hain.

### Output ke sawaal

- Kya jawab hamesha hai? **Haan.** Positive numbers anginat hain aur labels sirf `n`.
- Jawab kitna bada ho sakta hai? Ye asli sawaal hai. `n` labels zyada se zyada `n` alag positive numbers use kar sakte hain. `n + 1` numbers `1, 2, ..., n + 1` ko dekho: labels in sab ko cover nahi kar sakte, to kam se kam ek khaali hai. To **jawab hamesha 1 aur n + 1 ke beech hai.**
- Ye theek `n + 1` kab hai? Sirf tab jab labels theek numbers `1, 2, ..., n` hon kisi bhi order me: har shelf par 1 se `n` tak ka alag number, na kachra, na repeat.
- Ye 1 kab hai? Jab bhi koi label 1 ke barabar nahi. Sirf 0 aur negatives wala dher 1 deta hai, aur bade numbers ka dher bhi.

> **Note:** Interview me "jawab 1..n + 1 me hai" zor se bolna pehla kadam hai. Isi se tum 1 se neeche ya `n` se upar ke har label ko ignore kar sakte ho: aisa label kabhi jawab nahi ho sakta aur `1..n` ke kisi number ko rok nahi sakta.

Ye raha Sample 1 ek table me. Hum mark karte hain ki 1 se `n + 1 = 8` tak ke kaunse numbers use hue:

| number | 1 | 2 | 3 | 4 | 5 | 6 | 7 | 8 |
|---|---|---|---|---|---|---|---|---|
| use hua? | haan | haan | haan (do baar) | nahi | haan | nahi | haan | nahi |

Label -4 ka koi column hi nahi hai. Pehla "nahi" 4 par hai, to jawab 4 hai.

## Hal tak pahuncho

Tareeka chunne se pehle kuch examples haath se karte hain.

**Example 1:** Sample 1, `5 3 7 1 3 -4 2` → `4`.

**Kyun ye example?** Isme ek repeat (3) hai, ek negative label hai, `n` ke barabar ek label hai (7, jo range me hai), aur jawab `1..n` ke beech me baitha hai. Problem ka har niyam ek saath dikhta hai.

**Example 2:** `2 3 1` → `4`.

**Kyun ye example?** Labels theek 1 se `n` hain. `1..n` me koi number khaali nahi, to jawab `n + 1` hai. Jo hal sirf `1..n` ke andar dekhta hai aur ye case bhool jaata hai, wo kuch print nahi karta, ya `n` print karta hai.

**Example 3:** `0 -5 1000000000 -1000000000` → `1`.

**Kyun ye example?** `n` se bahut door wale ek number ke alawa kuch positive nahi. Jawab 1 hai. Ye ye bhi dikhata hai ki 0 kyun nahi ginna chahiye: jo hal 0 ko "positive" maanta hai wo 0 se sabse chhota khaali number dhoondhta hai, aur yahan kismat se 1 print karega, par `1 2 3` par 0 print karega.

**Example 4:** `1 1 1 1 1` → `2`.

**Kyun ye example?** Har shelf par same label hai. Ye maasoom lagta hai, par yahi wo test hai jo laaparwah swap loop ko tod deta hai, jaise aage dekhenge.

Chalo Example 1 haath se, dheemi aur imaandaar tarah se, 1 se shuru karke hal karte hain:

- Kya 1 label hai? Scan: 5, 3, 7, 1 → **haan**, index 3 par.
- Kya 2 label hai? Scan: 5, 3, 7, 1, 3, -4, 2 → **haan**, bilkul ant me.
- Kya 3 label hai? Scan: 5, 3 → **haan**.
- Kya 4 label hai? Saare 7 labels scan karo → **nahi**. Jawab 4 hai.

Observations:

- **Sirf 1 se n tak ke labels maayne rakhte hain.** 0, -4 ya 10^9 jaisa label kabhi jawab nahi ho sakta aur `1..n` ka koi number nahi bhar sakta.
- **Repeat kuch nahi jodta.** Doosra 3 is baat me kuch nahi badalta ki kaunse numbers use hue.
- **Jawab 1..n + 1 me hai,** to hume `1..n` ke har `k` ke liye ek bit jaanni hai: `k` use hua ya nahi.
- **`n` numbers ka "use hua ya nahi" `n` slots me aa jaata hai.** Aur `n` slots hamare paas pehle se hain: array khud.

### Brute force

Haath wala tareeka, code me: `k = 1, 2, 3, ...` try karo, aur har `k` ke liye saare labels scan karo.

```
k = 1
while k is somewhere in a[0..n-1]:
    k = k + 1
print k
```

Ye saaf taur par sahi hai: ye numbers badhte order me check karta hai aur pehle missing number par rukta hai. Ye O(1) extra space leta hai.

Ye kitna dheema hai? Har try `n` labels tak scan karti hai, aur `n + 1` tak tries ho sakti hain. Jab labels `1..n` ulte order me hon, 1 dhoondhne me `n` steps lagte hain, 2 me `n - 1`, aur aise hi: lagbhag `n^2 / 2` comparisons. `n = 10^5` ke liye ye **5 · 10^9** hai. C++ me ye 1 second ki limit ke saamne 3 second se zyada chalta hai, aur hidden tests me theek yahi case hai. Chhote tests ke checker ke roop me ye theek hai.

Barbaadi kahan hai? Har try wahi labels dobara chalti hai. Hum seekhte hain "1 index 3 par hai", phir use phenk kar 2 ke liye dobara chalte hain.

### Better

Labels ko **ek baar** chalo aur jo dikhe likh lo. Size `n + 2` ka ek extra array `seen` banao, sab `false`. Har label `v` ke liye: agar `1 ≤ v ≤ n`, to `seen[v] = true` karo; baaki har label ignore karo. Phir jawab 1 se pehla `k` hai jiska `seen[k] == false` hai. Kyunki `seen[n + 1]` kabhi set nahi hota, scan hamesha `n + 1` tak ruk jaata hai, to `n + 1` wale case ko alag code nahi chahiye.

Example 1 ke liye: `seen[5]`, `seen[3]`, `seen[7]`, `seen[1]`, phir se `seen[3]`, `seen[2]` true bante hain; -4 chhoot jaata hai. Scan `seen[1]`, `seen[2]`, `seen[3]` true aur `seen[4]` false dekhta hai: jawab 4.

Ye O(n) time aur O(n) extra space hai, aur **yahan har test pass karta hai.** Tests ye naap nahi sakte ki tum kitni extra memory lete ho, to agar sirf accepted jawab chahiye, to ye kaafi hai. Hash set yahi kaam bade constant ke saath karta hai.

Par interview me follow-up turant aata hai: "Kya tum ye **extra array ke bina** kar sakte ho?" Yahi is problem ki, aur is chapter ki, asli seekh hai.

### Optimal

`seen` array me har number `1..n` ka ek slot hai. Hamare input array me bhi `n` slots hain, `0..n-1` numbered. To **index `v - 1` ko number `v` ka ghar maano**: index 0 1 ka ghar hai, index 1 2 ka ghar hai, aur aise hi. Agar hum `1..n` ke har label `v` ko uske ghar me le ja sakein, to:

- jo index `i` `i + 1` rakhta hai uska matlab "number `i + 1` use hua";
- jo index `i` kuch aur rakhta hai uska matlab "koi `i + 1` ko ghar nahi laaya", to `i + 1` khaali hai.

Pehla index `i` jahan `a[i] != i + 1` hai, jawab `i + 1` deta hai. Agar har index apna number rakhta hai, to labels theek `1..n` the aur jawab `n + 1` hai. Ye lesson wala **index as hash** idea hai: value batati hai ki wo kahan ki hai, to array apne "seen" marks khud rakhta hai.

**Labels ko ghar kaise bhejein?** Swaps se, lesson wala cyclic sort. Index `i` par khade ho. Agar `a[i] = v` `1..n` me hai aur uska ghar `v - 1` pehle se `v` nahi rakhta, to `a[i]` ko `a[v - 1]` se swap karo. Ab `v` hamesha ke liye ghar par hai. Index `i` par kuch naya aaya, to use phir dekho: shayad wo bhi ghar jaana chahta hai. Swap karte raho jab tak index `i` ki value range ke bahar na ho, ya pehle se ghar par na ho, ya aisa repeat na ho jiska ghar pehle se bhara hai. Phir `i + 1` par jao.

```
for i = 0 .. n-1:
    while 1 <= a[i] <= n and a[a[i] - 1] != a[i]:
        v = a[i]
        j = v - 1          # target index first
        swap a[i] and a[j]
ans = n + 1
for i = 0 .. n-1:
    if a[i] != i + 1:
        ans = i + 1
        break
print ans
```

**Rukne ka niyam hi poori chaal hai.** `while` ki condition dhyan se dekho. Ye nahi kehti "jab tak `a[i]` ghar par nahi" (wo `a[i] != i + 1` hota). Ye kehti hai "jab tak `a[i]` ke ghar me pehle se wahi value nahi". Ye farak sirf repeats par maayne rakhta hai, aur repeats hi wo jagah hain jahan loops bigadte hain.

**Ek galat raasta.** Pehla natural version ye hai:

```
while 1 <= a[i] <= n and a[i] != i + 1:
    swap a[i] and a[a[i] - 1]
```

"Swap karte raho jab tak index `i` apna number na rakhe." Ise Example 4, `1 1 1 1 1`, par chalao. Index 0 par 1 hai: ghar, theek. Index 1 par 1 hai, jo 2 nahi, to index 0 se swap. Index 0 par bhi 1 hai. Swap 1 ko 1 se badalta hai, kuch nahi badalta, index 1 par abhi bhi 1 hai, aur loop phir swap karta hai. **Aur phir, hamesha.** Program kabhi khatam nahi hota aur Time Limit Exceeded milta hai. **Seekh: jab koi value ghar nahi ja sakti kyunki uska ghar barabar value se bhara hai, to use wahin rehna chahiye. Rukne ka niyam ghar se compare kare, `a[a[i] - 1] != a[i]`, current index se nahi.**

**Doosra galat raasta: swap ka order.** C++ ya Java me haath se likha swap aksar aisa hota hai:

```
int t = a[i];
a[i] = a[a[i] - 1];
a[a[i] - 1] = t;   // a[i] has already changed here!
```

Teesri line `a[i]` ko overwrite hone ke **baad** padhti hai, to `t` galat slot me likhti hai. Yahi jaal Python ke `a[i], a[a[i] - 1] = a[a[i] - 1], a[i]` me chhupa hai: left side ke targets left se right assign hote hain, to left ka `a[a[i] - 1]` naya `a[i]` use karta hai. **Seekh: target index `j = a[i] - 1` pehle apne variable me nikaalo, phir `a[i]` aur `a[j]` swap karo.** Isi liye hamare code me line `j = v - 1` alag se hai.

Ab Example 1, `a = 5 3 7 1 3 -4 2`, `n = 7`, index-ba-index chalte hain.

**i = 0.** `a[0] = 5`, ghar index 4 par 3 hai, 5 nahi: swap. `a = 3 3 7 1 5 -4 2`. Ab `a[0] = 3`, ghar index 2 par 7 hai: swap. `a = 7 3 3 1 5 -4 2`. Ab `a[0] = 7`, ghar index 6 par 2 hai: swap. `a = 2 3 3 1 5 -4 7`. Ab `a[0] = 2`, ghar index 1 par 3 hai: swap. `a = 3 2 3 1 5 -4 7`. Ab `a[0] = 3`, aur uske ghar index 2 par **pehle se 3 hai**. Ye 3 repeat hai. Ruko, aur abhi ke liye ise index 0 par chhod do.

**i = 1.** `a[1] = 2`, pehle se ghar par. **i = 2.** `a[2] = 3`, ghar par.

**i = 3.** `a[3] = 1`, ghar index 0 par 3 hai: swap. `a = 1 2 3 3 5 -4 7`. Ab `a[3] = 3`, ghar index 2 par pehle se 3 hai: ruko. Repeat 3 khisak kar index 3 par aa gaya. Ye theek hai: index 3 4 ka hai, aur koi 4 laaya hi nahi.

**i = 4.** 5 ghar par hai. **i = 5.** -4 range ke bahar hai: chhodo. **i = 6.** 7 ghar par hai.

Scan: index 0 par 1, index 1 par 2, index 2 par 3, index 3 par 3, jo 4 nahi hai. **Jawab 4 hai.** Ye haath wale jawab se milta hai. Kul 5 swaps, aur har swap ne 1 number hamesha ke liye ghar pahunchaya.

Example 2, `2 3 1`: index 0 2 ko ghar bhejta hai (`3 2 1`), phir 3 ko (`1 2 3`), phir 1 ghar par hai. Scan har index par uska apna number paata hai, to jawab `n + 1 = 4` rehta hai.

Example 3, `0 -5 1000000000 -1000000000`: har value range ke bahar hai, koi swap nahi hota, aur index 0 par 1 nahi hai. Jawab 1 hai.

**Ye khatam kyun hota hai, aur O(n) kyun hai?** Ye loop ke andar loop lagta hai, jo aksar O(n^2) ka matlab hota hai. Iski jagah swaps gino. Har swap ek value `v` ko uske ghar `v - 1` me rakhta hai, jahan wo pehle nahi thi (condition `a[v - 1] != v` ye pakka karti hai). Ek baar ghar me apni value aa gayi, to koi baad wala swap use bahar nahi nikaalta: swap sirf index `i` se cheezein bahar nikaalta hai, aur us ghar se jisme apni value nahi hai. To `n` gharon me se har ek zyada se zyada ek baar bharta hai, aur **poore run me zyada se zyada `n` swaps hain.** Har `while` test ya to swap karta hai ya `while` khatam karta hai, to kul kaam zyada se zyada `n` swaps plus `n` stops, plus `n` ka aakhri scan: O(n) time.

**Jawab sahi kyun hai?** Phase 1 ke baad `1..n` ka koi bhi number `k` lo. Agar `k` label hai, to kabhi na kabhi `k` ki koi copy `while` me dekhi gayi, aur ya to ghar swap hui ya uske ghar me pehle se `k` tha. Dono tarah ant me `a[k - 1] = k`. Agar `k` label nahi, to koi index kabhi `k` nahi rakh sakta, to `a[k - 1] != k`. To "index `k - 1` par `k` hai" theek "`k` label hai" ke barabar hai, aur pehla index jahan ye fail hota hai sabse chhota khaali number deta hai.

**Extra space:** kuch integer variables. Swaps input array ka order badalte hain, par koi naya array nahi banta. Yahi O(1) extra space hai jo interviewer ne maanga. Keemat ye hai ki input ka order mit jaata hai. Agar caller ko original order abhi bhi chahiye, to ya pehle copy karo (aur tab tum phir O(n) space par ho) ya ye trade-off zor se bolo.

**C++.**

```cpp
for (int i = 0; i < n; i++) {
    while (a[i] >= 1 && a[i] <= n && a[a[i] - 1] != a[i]) {
        int v = a[i];
        int j = v - 1;               // compute the target index first
        a[i] = a[j]; a[j] = v;
    }
}
int ans = n + 1;
for (int i = 0; i < n; i++) {
    if (a[i] != i + 1) { ans = i + 1; break; }
}
```

Range check `a[i] >= 1 && a[i] <= n` condition me `a[a[i] - 1]` se **pehle** aata hai. `&&` pehle false hisse par ruk jaata hai, to hum kabhi `a[-5]` ya `a[999999999]` nahi padhte. Agar checks ka order badal do, to -4 jaisa label vector ke bahar padhta hai, jo undefined behaviour hai. (`std::swap(a[i], a[a[i] - 1])` bhi C++ me chalta hai, kyunki swap shuru hone se pehle dono references fix ho jaate hain, par alag `j` zyada saaf hai aur har bhasha me safe hai.)

**Java.**

```java
for (int i = 0; i < n; i++) {
    while (a[i] >= 1 && a[i] <= n && a[a[i] - 1] != a[i]) {
        int v = a[i];
        int j = v - 1;               // compute the target index first
        a[i] = a[j]; a[j] = v;
    }
}
int ans = n + 1;
for (int i = 0; i < n; i++) {
    if (a[i] != i + 1) { ans = i + 1; break; }
}
```

Java me array elements ke liye built-in swap nahi hai, to hum use saved value `v` ke saath likhte hain. Java array bounds check karta hai, to galat check order chupchaap kachra padhne ki jagah `ArrayIndexOutOfBoundsException` se crash karega. Har label `int` me aata hai: `-10^9` aur `10^9` `±2,147,483,647` ke kaafi andar hain, aur `a[i] - 1` sirf tab nikalta hai jab `a[i] ≥ 1`.

**Complexity boxes.** Brute force: O(n^2) time, O(1) space. Better: O(n) time, O(n) space. Optimal: O(n) time, O(1) extra space. Kya sorting madad karegi? Sort karke chalna O(n log n) deta hai O(1) extra space ke saath (in-place sort se), jo time me swaps se bura hai. Hum O(n) time se behtar nahi kar sakte, kyunki har label kam se kam ek baar padhna padega: jo ek label hum chhodein wahi 1 ho sakta hai.

## Code likho

Swap wala version chhota hai, par har line ki ek wajah hai. Submit karne se pehle sanity checks:

- Kya range check `1 ≤ a[i] ≤ n` `a[a[i] - 1]` ke kisi bhi use se pehle hai?
- Kya `while` tab rukta hai jab ghar me pehle se wahi value ho (`a[a[i] - 1] != a[i]`), na ki jab `a[i] == i + 1`?
- Kya target index swap ke kuch likhne se pehle apne variable me save hai?
- Kya aakhri scan jawab `n + 1` se shuru karta hai, taaki "1..n sab use hue" wala case `n + 1` print kare?
- Kya 0 kachra ginta hai? Wo range `1..n` ke bahar hai, to range check use apne aap chhod deta hai.
- Kya input tez padha ja raha hai? 10^5 numbers chhote hain, par aadat ki koi keemat nahi.

**Ise brute force ke saamne test karo.** Ek chhota loop likho jo `n` 8 tak aur values -3 se 10 tak ke random arrays banaye, swap wala hal aur "1, 2, 3 try karo" wala brute force chalaye, aur pehle farak par ruk jaaye. Chhoti values se repeats bahut aam hote hain, to galat rukne ka niyam kuch hi tries me atak jaata hai (run par time limit lagao), aur missing `n + 1` tab dikhta hai jab koi random array permutation ban jaaye. `n + 1` case ke liye `1..n` ke permutations jaan-boojh kar bhi banana madad karta hai, kyunki random values shaayad hi kabhi permutation banti hain.

[[code-tabs]]

Saare 5 reference programs wahi 2 phases follow karte hain: har label ko ghar swap karo, phir pehla index scan karo jo apna number nahi rakhta. Python version tuple assignment se pehle `j = v - 1` save karta hai, kyunki Python left side ko left se right assign karta hai aur warna naya `a[i]` use karta. JavaScript version labels ko `Int32Array` me rakhta hai; har label 32 bits me aata hai, aur typed arrays swaps ko sasta banate hain.

## Jaancho aur seekho

Chalo code ko Sample 1 par chalate hain aur dekhte hain ki har swap ek number ko ghar kaise bhejta hai, aur phir scan pehle galat number wale index par kaise rukta hai.

[[visual:first-free-shelf-dry-run]]

Index 0 5, 3, 7 aur 2 ko ghar bhejta hai aur phir repeat 3 par ruk jaata hai. Index 3 1 ko ghar bhejta hai. Array `1 2 3 3 5 -4 7` par khatam hota hai, aur index 3 par 4 ki jagah 3 hai, to 4 print hota hai.

**Time complexity:** O(n). Kul zyada se zyada `n` swaps hain, kyunki har ek ek ghar hamesha ke liye bharta hai, aur aakhri scan zyada se zyada `n` steps hai. `n = 10^5` ke liye ye kuch laakh simple steps hain, brute force ke 5 · 10^9 tak ke saamne.

**Space complexity:** O(1) extra: mutthi bhar integers. Input array hi marks ki table ban jaata hai. `seen` array wala version O(n) extra leta hai aur utna hi tez hai.

Dilchasp observations:

- **Jawab ki range problem ko chhota kar deti hai.** "Jawab 1..n + 1 me hai" saare positive numbers ki be-hisaab search ko `n` haan/naa sawaalon me badal deta hai.
- **Value hi address hai.** Number `v` index `v - 1` par rehta hai. Ye dikh gaya to input array apni hash table khud ban sakta hai, bina kisi hash function ke.
- **Har swap pakki pragati hai.** Yahi ginti wala tark loop ke andar loop ko O(n) banata hai. Interview me ise bolna faaydemand hai, kyunki "nested loop" bahut se sunne waalon ko O(n^2) lagta hai.
- **Tareeke ke liye repeats aur kachra ek jaise hain.** Jis repeat ka ghar bhara hai aur -4 jaisa label, dono bas wahin rehte hain, aur dono us slot me pahunchte hain jiska index kehta hai "ye number missing hai".
- **Sauda hai: time muft, space ke badle input ka order.** Hum O(1) space paate hain, aur labels ka original order kho dete hain.

Humne kaise test kiya:

- Brute force ne har chhota test check kiya.
- `1..n` ke permutations (shuffled, aur ulte) `n + 1` wala jawab check karte hain, `n = 10^5` tak.
- Har label 1, har label 2, aur "1..k me se har ek do baar" wale arrays repeat check ke bina wale swap loop ko hamesha chalate hain.
- Saare 0 ya negative labels, aur saare `n` se bade labels, jawab 1 dete hain.
- `0 1 2 3 4 5` check karta hai ki 0 kabhi koi number nahi bharta, aur 0 ke bina bahut se tests 0 ko positive ginne ko pakadte hain.
- Bade tests jahan jawab `n` ke paas hai (ya `n + 1` hai) "1, 2, 3 try karo" scan se lagbhag 5 · 10^9 comparisons karwaate hain aur wo time out hota hai.
- Theek `-10^9` aur `10^9` wale labels check karte hain ki bade values sahi padhe aur chhode jaate hain.

Aam galtiyan:

- Swap loop ko tab rokna jab `a[i] == i + 1`, na ki jab ghar me pehle se value ho: pehle repeat par anant loop.
- Bhoolna ki jawab `n + 1` ho sakta hai aur `1..n` sab use hone par `n` (ya kuch nahi) print karna.
- 0 ko positive ginna, to program 0 se sabse chhota khaali number dhoondhta hai.
- `a[i]` range me hai ye check karne se pehle `a[a[i] - 1]` check karna: array ke bahar padhta hai.
- Swap aise likhna ki doosri line pehle se badla hua `a[i]` index ki tarah use kare.
- 1 swap ke baad `i` aage badhana, loop karne ki jagah: index `i` par jo value waapas aayi use bhi ghar jaana pad sakta hai.

Is chapter ki related problems: `cyclic-sort-roll-calls` (wahi swap-to-home chaal jab values theek `1..n` hon), `all-missing-badges` (swaps ke baad har wo index list karo jo apna number nahi rakhta) aur `two-lost-seat-numbers` (extra array ke bina 2 missing values dhoondhna).

Interview follow-ups:

- **Kya tum array ka order badle bina kar sakte ho?** Is tareeke se O(1) extra space me nahi. Swap ki jagah signs se mark kar sakte ho (pehle range ke bahar ke har label ko `n + 1` bana do, phir `1..n` ke har `|v|` ke liye `a[|v| - 1]` ko negative karo), aur phir pehle ab bhi positive index se jawab padho. Order bachta hai, par values phir bhi badalti hain: kachra labels overwrite ho jaate hain. To ye ek alag sauda hai, muft ka khaana nahi.
- **Agar labels ek read-only stream me hon?** Tab unme likh nahi sakte. `n + 2` bits ka `seen` bitset use karo, jo O(n) bits hai par `n = 10^5` ke liye sirf lagbhag 12.5 KB.
- **Agar k-th sabse chhota khaali number chahiye?** Swaps ke baad indexes chalo aur jo apna number nahi rakhte unhe gino; khatam ho jaayein to `n + 1` se upar ki taraf chalte raho.
- **Agar labels 10^18 tak ho sakte hain?** Tareeke me kuch nahi badalta; sirf `1..n` ke labels kabhi index bante hain, to unhe padhne aur `n` se compare karne ke liye 64-bit use karo.
- **Nested loop O(n^2) kyun nahi hai?** Har swap ek ghar bharta hai jo bhara rehta hai, to kul zyada se zyada `n` swaps hain. Saare `while` loops yahi budget baant-te hain.

**Revision card:** jawab `1..n + 1` me; `1..n` ke har `v` ko index `v - 1` par swap karo jab tak `a[a[i] - 1] != a[i]`, target index pehle; phir pehla `i` jahan `a[i] != i + 1` hai `i + 1` deta hai, warna `n + 1`; O(n) time, O(1) extra space.

**Jab tum 1 se n tak ki values dhoondh rahe ho, to array me har ek ke liye pehle se slot hai: value ko apna index batane do, aur array apni table khud ban jaata hai.**
