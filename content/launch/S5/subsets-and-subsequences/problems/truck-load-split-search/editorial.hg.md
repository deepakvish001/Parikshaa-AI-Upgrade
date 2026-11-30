## Samasya

**Ravi ke paas `n ≤ 36` consignments hain, har ek `10^12` paise tak ka. Unke kisi set ki sabse badi kul keemat print karo jo insurance cover `W` se zyada na ho. Ek recursion `listSums(w, i, end, s, out)` likho jo items ke ek half ke sums list kare, aur ek function `bestLoad(w, W)` jo sorting aur binary search se dono halves ko jode.**

```text
Input        Output
4 19         19
6 11 8 3
```

`11 + 8 = 19` theek cover ke barabar hai. Baaki har set ya to chhota hai ya 19 se zyada.

## Samasya samjho

Seedhe code par mat koodo. Agar hum pehle samasya ko ek system se samajh lein, to baad me galtiyan kam hoti hain.

> **Note:** Interview me yahan pehla kaam limits padhna hai. `n ≤ 36` ek ajeeb number hai. Ye `2^n` ke liye kaafi chhota nahi, aur bade arrays waali kisi chaalaaki ke liye bahut chhota hai. Aisi limit ek ishaara hai, aur ye editorial usi ishaare ko padhne ke baare me hai.

Statement ko uske **key parts** me todte hain:

- Har consignment **poora liya ya chhoda** jaata hai: ek subset problem.
- Total **zyada se zyada** `W` hona chahiye. `W` ke barabar allowed hai.
- Hume aisa **sabse bada** total chahiye. Hum sirf number print karte hain, set nahi.
- **Khaali** set allowed hai, to jawab kam se kam `0` hai.
- Values `10^12` tak aur totals `3.6 · 10^13` tak jaate hain: **64-bit** numbers.
- `n` **36** tak hai.

Koi bhi logic se pehle, un do functions ka dhaancha likhte hain jinhe hum bharenge:

```cpp
void listSums(const vector<long long>& w, int i, int end, long long s, vector<long long>& out) {
    // base case: i == end, every item of this half is decided: save s
    // pick w[i], then skip w[i]
}

long long bestLoad(const vector<long long>& w, long long W) {
    // list the sums of the first half and of the second half
    // sort the second list
    // for each x of the first list: the best y of the second list, by binary search
}
```

Abhi har line nahi pata. Par ye pata hai ki plan ke do hisse hain: ek chhota **recursion** jo hum lesson se jaante hain, aur ek **search** jo uske results ko jodti hai.

### Input ke baare me sawaal

- `n` kitna bada hai? **36 tak.**
- Kya koi value `W` se badi ho sakti hai? **Haan.** Tab wo consignment kabhi nahi ja sakta.
- Kya `W` saari values ke total se bada ho sakta hai? **Haan.** Tab sab kuch jaata hai.
- Kya values 32-bit `int` me aati hain? **Nahi.** `10^12`, `2147483647` se bahut upar hai.
- Kya values sorted hain? **Nahi**, aur unhe hone ki zaroorat bhi nahi.
- Kya consignments ka kram maayne rakhta hai? **Nahi.** Sirf ye ki kaunse jaate hain. To hum list ko kahin bhi baant sakte hain; beech bas sabse sasti jagah hai.

### Output ke baare me sawaal

- Agar kuch fit na ho to? **0 print karo**: khaali truck.
- Kya hum set print karte hain? **Nahi**, sirf total. Ties maayne nahi rakhte.

Ab hum input aur output samajh gaye. Chalo hal dhoondhte hain.

## Hal tak pahuncho

Pehle kuch examples dekhte hain.

```text
w = 6 11 8 3, W = 19   ->  19   (11 + 8)
```

**Kyun ye example?** Ye pehla sample hai. Dhyaan do ki jawab pehle do me se ek item (`11`) aur aakhri do me se ek (`8`) leta hai. Ye yaad rakho: jawab list ke dono halves ko mila sakta hai.

```text
w = 900000000000 800000000000 700000000000 1000000000000 600000000000, W = 2500000000000
    ->  2500000000000   (900000000000 + 1000000000000 + 600000000000)
```

**Kyun ye example?** Values `2^31` paar karti hain, to 32-bit `int` turant toot jaata hai. Aur sabse achha total **theek** `W` hai, to search ko "barabar" bhi maanna chahiye, sirf "kam" nahi.

```text
w = 9 8 7 7 8 9 10, W = 6   ->  0
```

**Kyun ye example?** Har value `W` se badi hai. Sirf khaali set fit hota hai, to jawab `0` hai. Hamare code ko "kuch fit nahi hota" bina kisi aise special case ke sambhaalna chahiye jo crash ho jaaye.

Kuch observations:

- Ye "sabse achha subset sum" hai, lesson ka wahi pick / not-pick tree. Tree me `2^n` leaves hain.
- `2^36 = 68,719,476,736`, lagbhag `6.9 · 10^10`. `10^9` simple steps per second par bhi ye ek minute se zyada hai, aur recursion har leaf par ek se zyada step karta hai.
- `2^18 = 262,144`. Ye bahut chhota hai. Aur `2^36 = 2^18 · 2^18`.
- Saare `n` items ka har set **pehle half** ka ek set plus **doosre half** ka ek set hai, aur dono hisse ek doosre par asar nahi daalte.

### Brute force

Sabse seedha idea: saare `n` items par pick / not-pick chalao aur fit hone waala sabse achha total rakho.

```python
def search(i, s):
    global best
    if i == n:
        if s <= W and s > best:
            best = s
        return
    search(i + 1, s + w[i])
    search(i + 1, s)
```

Ye sahi hai, aur chhote `n` ke liye hamara check hai. Par iski calls gino: `2^(n+1) − 1`.

```text
n = 20   ->  about 2.1 million calls     fine
n = 30   ->  about 2.1 billion calls     too slow
n = 36   ->  about 137 billion calls     hopeless
```

Tum pruning ke baare me soch sakte ho: jaise hi `s > W` ho, branch rok do. Ye tab madad karta hai jab values badi hon, par chhoti values par nahi. Lagbhag `10^9` ki 36 values aur `W = 10^14` ke saath koi branch kabhi `W` paar nahi karti, aur poora tree dekha jaata hai. To pruning worst case theek nahi karti.

### Optimal

Ye raha idea, jise **meet in the middle** kehte hain. Items ko do halves me baanto:

- **pehla half**: items `0 … mid − 1`, jahan `mid = n / 2` (neeche round kiya);
- **doosra half**: items `mid … n − 1`.

Har half me zyada se zyada 18 items hain, to har ek ke zyada se zyada `2^18 = 262,144` subsets hain. Hum unke saare sums list kar sakte hain.

Ab saare items ka har set ek jodi hai: pehle half ka ek set jiska sum `x` hai, aur doosre half ka ek set jiska sum `y` hai. Uska total `x + y` hai. To sawaal ban jaata hai:

**Saari jodiyon me, pehli list se ek sum `x` aur doosri se ek sum `y`, sabse bada `x + y` dhoondho jo zyada se zyada `W` ho.**

Har jodi try karna phir se `2^18 · 2^18 = 2^36` hoga, koi behtar nahi. Trick ye hai ki `x` fix karo aur poochho: is `x` ke liye kaunsa `y` sabse achha hai? Hume `x + y ≤ W` chahiye, to `y ≤ W − x`, aur hume `y` jitna ho sake utna bada chahiye. To sabse achha `y` hai **doosre half ka sabse bada sum jo zyada se zyada `W − x` ho**. Ye ek classic **binary search** ka sawaal hai, agar doosri list **sorted** ho.

To plan ye hai:

1. Pehle half ke saare sums `first` me list karo.
2. Doosre half ke saare sums `second` me list karo.
3. `second` sort karo.
4. `first` ke har `x` ke liye jisme `x ≤ W`: `second` me sabse bada `y` dhoondho jisme `y ≤ W − x`, aur sabse achha `x + y` rakho.

**Half sums list karne waala recursion.** Ye saada pick / not-pick hai, par sirf ek half par, index `i` se `end − 1` tak:

- **Vaada.** `listSums(w, i, end, s, out)` items `w[i..end − 1]` ke har choice ke liye `out` me sum `s + (sum of the chosen items)` jodta hai.
- **Base case.** `i == end`: is half ke har item ka faisla ho gaya. `s` ko `out` me jodo.
- **Pick.** `listSums(w, i + 1, end, s + w[i], out)`.
- **Skip.** `listSums(w, i + 1, end, s, out)`.

```python
def list_sums(w, i, end, s, out):
    if i == end:
        out.append(s)
        return
    list_sums(w, i + 1, end, s + w[i], out)
    list_sums(w, i + 1, end, s, out)
```

Pehle half ke liye pehli call `list_sums(w, 0, mid, 0, first)` hai, aur doosre half ke liye `list_sums(w, mid, n, 0, second)`. Har half me zyada se zyada 18 items hain, to recursion zyada se zyada 19 frames gehra hai, aur `h` items ke half ke liye `2^(h+1) − 1` calls karta hai. Koi `cur` list nahi chahiye: sum `s` ek parameter hai, aur har frame ki apni copy hai, to undo karne ko kuch nahi.

**Binary search.** Hume sorted list me "sabse badi value `≤ t`" chahiye, jahan `t = W − x`. Standard tools "pehli value `> t`" dete hain:

- C++: `upper_bound(second.begin(), second.end(), t)`;
- Python: `bisect_right(second, t)`.

Us position se **theek pehle** ka element sabse badi value `≤ t` hai. To hum position lekar ek ghataate hain.

Kya uske pehle hamesha ek element hota hai? Haan, jab tak `t ≥ 0`. Doosre half ki khaali choice ka sum `0` hai, to `second` me hamesha `0` hota hai, aur `0 ≤ t`. Isi liye hum pehle har `x > W` skip karte hain: tab `t = W − x` kabhi negative nahi hota, aur "minus ek" list ke aage se kabhi nahi girta.

Pehle sample par haath se chalaate hain, `w = 6 11 8 3`, `W = 19`. Yahan `n = 4` aur `mid = 2`.

Pehla half `6 11` hai. Uska pick / not-pick tree, pehle pick:

```text
listSums(0, s 0)
├── pick 6:  listSums(1, s 6)
│   ├── pick 11: listSums(2, s 17)   save 17
│   └── skip 11: listSums(2, s 6)    save 6
└── skip 6:  listSums(1, s 0)
    ├── pick 11: listSums(2, s 11)   save 11
    └── skip 11: listSums(2, s 0)    save 0
```

Ye rahe iske stack frames, ek-ek step:

1. `listSums(0, 0)` 6 pick karta hai aur `listSums(1, 6)` call karta hai.
2. `listSums(1, 6)` 11 pick karta hai aur `listSums(2, 17)` call karta hai.
3. `listSums(2, 17)`: `i == end`. 17 save karo. Lautao.
4. Wapas `listSums(1, 6)` me: 11 skip, `listSums(2, 6)` call. 6 save. Lautao. `listSums(1, 6)` khatam.
5. Wapas `listSums(0, 0)` me: 6 skip, `listSums(1, 0)` call.
6. `listSums(1, 0)` 11 pick karta hai: 11 save. Phir 11 skip: 0 save. Khatam.

Saat calls, chaar save kiye sums, aur stack par ek saath kabhi 3 se zyada frames nahi. `first` ka kram tree ko left se right follow karta hai: skip se pehle pick. Wo kram jawab ke liye maayne nahi rakhta, kyunki hum waise bhi har `x` dekhte hain.

To `first = [17, 6, 11, 0]`. Isi tarah doosra half `8 3` `[11, 8, 3, 0]` deta hai, aur sort ke baad `second = [0, 3, 8, 11]`.

Ab search, ek baar me ek `x`, index 0 se:

```text
x     W - x   largest y <= W - x   x + y   best
17    2       0                    17      17
6     13      11                   17      17
11    8       8                    19      19
0     19      11                   11      19
```

Row `x = 11` dekho. `[0, 3, 8, 11]` me 8 ka `upper_bound` 11 par point karta hai, 8 se badi pehli value. Ek step peeche khud 8 hai. To `y = 8` aur total theek `W` hai. Jawab 19 hai.

Ek binary search poori haath se karna madad karta hai, us loop se jo Java aur C references use karte hain. Hume `second = [0, 3, 8, 11]` me sabse badi value `≤ 8` chahiye. `lo = 0`, `hi = 3` aur `ans = -1` rakho:

```text
lo hi  m  second[m]  <= 8 ?   action
0  3   1  3          yes      ans = 1, lo = 2
2  3   2  8          yes      ans = 2, lo = 3
3  3   3  11         no       hi = 2
stop: lo > hi, ans = 2, so y = second[2] = 8
```

Jab `second[m] ≤ t`, index `m` ek ummeedwar hai, aur bada wala right me ho sakta hai, to use save karke right jaate hain. Jab `second[m] > t`, `m` se aage sab bahut bada hai, to left jaate hain. Loop `ans` ko us aakhri index par chhodta hai jiski value `≤ t` hai. Ye wahi jawab hai jo `upper_bound − 1`, bas likh kar.

Ek aur chhota case, odd `n` ke saath: `w = 4 5 6`, `W = 10`. Ab `mid = 1`, to pehla half sirf `4` hai aur doosra half `5 6`. Tab `first = [4, 0]` aur sorted `second` `[0, 5, 6, 11]` hai. `x = 4` ke liye jagah 6 hai, aur sabse bada `y ≤ 6` 6 hai: total 10. `x = 0` ke liye jagah 10 hai, aur sabse bada `y ≤ 10` 6 hai: total 6. Jawab 10 hai, yaani `4 + 6`. Halves alag size ke hain, 1 aur 2, aur method ko koi farak nahi padta.

> **Note:** Jawab pehle half se `11` aur doosre se `8` leta hai. Koi bhi half akele use nahi dekh sakta: pehle half ka best 17 hai aur doosre half ka best 11. Jawab tabhi dikhta hai jab dono halves **milte** hain.

**Ye sahi kyun hai?** Poori samasya ka sabse achha set `S` lo. Uske pehle-half hisse ka koi sum `x*` hai, aur doosre-half hisse ka koi sum `y*`, jisme `x* + y* ≤ W`. Value `x*` `first` me hai, kyunki `first` me pehle half ke **har** choice ka sum hai. Jab loop `x*` par pahunchta hai, binary search sabse bada `y ≤ W − x*` dhoondhti hai. Kyunki `y*` ummeedwaron me se ek hai, mila `y` kam se kam `y*` hai, to loop kam se kam `x* + y*` ka total dekhta hai. Aur loop jo bhi total dekhta hai wo ek asli set hai jo fit hota hai. To jo sabse achha total wo dekhta hai, wahi jawab hai.

**Kitna kaam hai?** `n = 36` ke liye:

```text
list both halves    2 · (2^19 - 1)  ≈ 1.0 million calls
sort second         2^18 · 18       ≈ 4.7 million comparisons
binary searches     2^18 · 18       ≈ 4.7 million steps
total                               ≈ 10 million steps
```

Lagbhag `10^7` ko saadi search ke lagbhag `1.4 · 10^11` se compare karo: das hazaar guna se bhi kam. Humne memory se keemat chukaayi: `2^18` numbers ki do lists, 8-byte numbers ke saath har ek lagbhag 2 MB. Yahi meet in the middle ka saude hai: **memory ke badle time**.

**Theek beech me hi kyun baante?** Maan lo pehle hisse me `a` items hain aur doosre me `n − a`. Hum ek taraf `2^a` sums aur doosri taraf `2^(n − a)` list karte hain, ek ko sort karte hain aur doosri taraf ke har sum ke liye use ek baar search karte hain. Kaam dono me se bade ki tarah badhta hai, `2^max(a, n − a)`. `n = 36` ke liye:

```text
split     sums on the two sides       about
18 / 18   262144 + 262144             0.5 million
12 / 24   4096 + 16777216             16.8 million
6 / 30    64 + 1073741824             1.07 billion
```

Keemat tab sabse kam hai jab dono taraf barabar hon. Odd `n` ke saath ek half me ek item zyada hota hai; wo bas ek list ko double karta hai, jo phir bhi chhoti hai.

Ab kuch galat raaste jo dekhne layak hain.

**Galat raasta 1: saadi search "ek tez language me".** Ye sochna lalchaata hai ki C++ kar lega. Nahi kar sakta: `1.4 · 10^11` calls kisi bhi language me minutes lete hain. **Seekh: ek bhi line likhne se pehle `n` padho aur `2^n` nikaalo.**

**Galat raasta 2: har `x` ko har `y` ke saath jodna.** Halves list karne ke baad `first` aur `second` par do nested loops natural lagte hain. Par wo `2^18 · 2^18 = 2^36` jodiyan hain, brute force jitna. **Seekh: halves tabhi madad karte hain jab tum unhe saari jodiyon se tez jodo. Ek taraf sort karke use search karna hi join ko tez banata hai.**

**Galat raasta 3: sums ke liye `int`.**

```java
static void listSums(int[] w, int i, int end, int s, int[] out)
```

Lagbhag `10^9` ki values ke saath, unme se teen ka sum `2147483647` paar karke ghoom kar negative number ban jaata hai. Negative "sum" aasaani se fit hone waale load jaisa lagta hai, aur jawab galat aata hai. `10^12` tak ki values ke saath to numbers padhte waqt hi fit nahi hote. **Seekh: poochho ki sabse bada sum kitna ho sakta hai, yahan `36 · 10^12`, sirf ye nahi ki ek input kitna bada hai.**

**Galat raasta 4: binary search ka galat kinaara.** `lower_bound` (Python `bisect_left`) pehli value **`≥ t`** deta hai. Usse ek step peeche `t` se **strictly kam** sabse badi value hai. Pehle sample par `x = 11` ke liye ye `8` ki jagah `y = 3` dhoondhta hai, aur program 19 ki jagah 17 print karta hai. Ye theek `W` ka har load kho deta hai. Ulti chook, "minus ek" ke bina `upper_bound`, `t` se **badi** pehli value leti hai, to total `W` paar kar jaata hai (aur list ke ant par ye aakhri element ke aage padhta hai). **Seekh: sawaal shabdon me bolo, "sabse bada `y` jisme `y ≤ t`", aur ek chhoti list par barabar waala case haath se check karo.**

**Galat raasta 5: khaali choice kho dena.** Kuch learners half recursion aise likhte hain ki wo kuch pick karne ke baad hi sum save kare, ya lists ko khaali set ke bina shuru karte hain "kyunki khaali truck koi load nahi". Tab `second` me `0` nahi hota, aur `W` ke kareeb ke `x` ke liye koi `y` fit hi nahi hota. C++ me tab "minus ek" pehle element se pehle chala jaata hai, jo undefined behaviour hai. Python me ye aur bura hai, kyunki chupchaap hota hai: `second[-1]` **aakhri** element hai, sabse bada sum, aur total `W` ke upar kood jaata hai. **Seekh: khaali choice ek asli choice hai. Pick / not-pick tree me hamesha all-skip leaf hota hai, aur wahi search ko safe rakhta hai.**

## Code likho

Agar examples aur plan ho gaye, to ye hissa aasaan hai. Likhne se pehle kuch sanity checks:

- Kya values, `W`, sums aur jawab sab **64-bit** hain? Haan.
- Kya `listSums` `s` ko sirf `i == end` par save karta hai, aur warna dono calls karta hai? Haan.
- Kya doosra half `mid` se shuru hokar `n` par khatam hota hai? Haan; odd `n` ke liye doosra half ek item lamba hai, jo theek hai.
- Kya searches se pehle `second` **sorted** hai? Haan. (`first` ko sort hone ki zaroorat nahi.)
- Kya hum `x > W` skip karte hain? Haan, to `W − x ≥ 0` aur "minus ek" safe hai.
- Kya search "sabse bada `≤ W − x`" hai, yaani `upper_bound − 1`? Haan.
- Kya `best` `0` se shuru hota hai, khaali truck? Haan.

Kuch language notes. C++ me `upper_bound` ek iterator lautata hai; `- 1` se peeche jao aur `*` se padho. Python me `bisect_right(second, W - x) - 1` index hai. Java me binary search hum khud likhte hain (`lastAtMost`), kyunki `Arrays.binarySearch` barabar values me se koi bhi ek match lautata hai, ya value na ho to ek negative code, aur dono ko galat use karna aasaan hai. C me `qsort` comparator ko `long long` values ke liye `return p - q` nahi karna chahiye: farak `int` me nahi aata, sign palat sakta hai, aur array galat sort hota hai. Uski jagah `(p > q) - (p < q)` se compare karo. JavaScript me har sum `2^53` se neeche hai, to saada `Number` exact hai, aur `Float64Array` numbers ko numbers ki tarah sort karta hai. (Saade array ka `sort()` unhe text ki tarah sort karta.)

[[code-tabs]]

Dekho ye hissa kitna chhota hai. Asli kaam sochne me tha.

## Jaancho aur seekho

Chalo pehle sample par code ko step by step dekhte hain: har half ke leaves apne sums save karte hain, aur phir pehle half ka har sum sorted doosre half se apna sabse achha saathi dhoondhta hai.

[[visual:truck-load-dry-run]]

### Time complexity kya hai?

Maan lo `h = n / 2`, zyada se zyada 18. Ek half list karna `2^(h+1) − 1` calls karta hai. `second` sort karna `O(2^h · h)` hai. `2^h` binary searches me se har ek `O(h)` hai. To Time complexity `O(2^(n/2) · n)` hai, `n = 36` ke liye lagbhag `10^7` steps. Saadi search `O(2^n)` hai, lagbhag `10^11`. Asal me Python reference `n = 36` ka test lagbhag ek chauthai second me khatam karta hai, aur C++ waala second ke kuch sauvein hisse me, jabki C++ me saadi search ek minute me bhi khatam nahi hoti.

### Space complexity kya hai?

Zyada se zyada `2^18 = 262,144` sums ki do lists: `O(2^(n/2))`, 64-bit numbers ke saath lagbhag 4 MB. Recursion stack zyada se zyada 19 frames gehra hai.

### Dilchasp observations

- Meet in the middle `2^n` ko lagbhag `2^(n/2)` bana deta hai. Wo square root hi poora faayda hai. Ye isliye kaam karta hai kyunki dono halves **independent** hain: pehle half ka koi bhi choice doosre half ke kisi bhi choice ke saath ja sakta hai.
- Sirf **ek** list ko sort hona chahiye. Doosri bas ek-ek karke dekhi jaati hai.
- Agar **dono** lists sort karo, to binary searches ki jagah **two pointers** laga sakte ho: `x` ko pehli list me upar aur `y` ko doosri list me neeche chalao. Sort ke baad ye `O(2^(n/2))` hai.
- Pehle sample par two-pointer join ye raha. Dono lists sort karo: `first = [0, 6, 11, 17]`, `second = [0, 3, 8, 11]`. `x` ko sabse chhote pehle sum par aur `y` ko sabse bade doosre sum par rakh kar shuru karo. Agar `x + y > W`, to `y` neeche le jao, kyunki bada `x` usse madad nahi karega. Warna jodi fit hoti hai: use note karo aur `x` upar le jao. Dekhi gayi jodiyan `0 + 11`, `6 + 11`, phir `11 + 11` (zyada, to `y` 8 par jaata hai), `11 + 8 = 19`, phir `17 + 8` aur `17 + 3` (zyada), aur `17 + 0 = 17` hain. Best 19 hai, wahi jawab, bina binary search ke.
- Half sums lesson ki tarah `2^h` masks par bitmask loop se bhi list ho sakte the. Yahan recursion thoda tez hai, kyunki har call mask ke saare `h` bits par loop karne ki jagah `s` me ek value jodti hai, aur ye wahi pick / not-pick tree hai jis par tum pehle se bharosa karte ho.
- Kai half sums barabar ho sakte hain, jaise barabar values ke saath. Ye theek hai: `second` me barabar values "sabse bada `y ≤ t`" ko confuse nahi karti, aur hume unhe kabhi hatana nahi padta.
- Yahan recursion ko undo nahi chahiye, kyunki wo sirf ek number `s` le kar chalta hai, list nahi.
- Yahi idea doosre sawaalon ka jawab bhi deta hai: theek `W` total waale sets gino (sabse bade ki jagah barabar saathi gino), ya dono taraf se `W` ke sabse kareeb total dhoondho (upar waala padosi bhi dekho).

### Aam galtiyan

- `n = 36` ke liye saada pick / not-pick chalana.
- Halves ko do nested loops se jodna.
- Sum ke raaste me kahin bhi `int` use karna, ya values `nextInt()` se padhna.
- `lower_bound − 1` (theek `W` ke totals chhoot jaate hain) ya `− 1` ke bina `upper_bound` (`W` se upar ke totals).
- `x > W` skip karna bhool jaana, to `W − x` negative ho jaata hai aur search index `−1` ban jaata hai.
- Unsorted list me search karna.
- C me aisa comparator jo 64-bit values ke liye `p - q` lautaye.
- Bahut alag size ke halves me baantna, jaise 30 aur 6: tab ek list me `2^30` sums hote hain aur faayda khatam.

### Hamare tests kaunse edge cases check karte hain

Ek consignment jo theek `W` hai, ya `W` se zyada ka hai; do jo saath me zyada hain; odd `n` (alag size ke halves); aisa jawab jise har half se ek item chahiye, aur ek jo ek hi half ke andar hai; `10^12` ki 36 values jo sab fit hoti hain (`3.6 · 10^13`, sabse bada jawab) ya jinme se koi fit nahi hoti; 1 ki 36 values ke saath `W = 1`; total se bahut upar `W`; barabar values; two ki powers; `n = 36` ke saath theek `W` ke loads (strict search par nishana); `10^9` ke kareeb values aur `2^31` se neeche `W` (`int` sums par nishana); aur `n = 36` ke kai tests, jinhe saadi search khatam nahi kar sakti.

### Interview follow-ups

- "Wo sets gino jinka total **theek** `W` hai." Har `x` ke liye gino kitne `y`, `W − x` ke barabar hain: sorted list par `upper_bound − lower_bound`.
- "`W` ke **sabse kareeb** total dhoondho, upar ya neeche." Sorted list me `W − x` ke dono padosi check karo.
- "Agar `n = 60` ho to?" Har half me `2^30` sums lagbhag ek billion numbers hain: bahut zyada memory. Meet in the middle ki bhi seemayein hain.
- "Agar values chhoti hon, jaise zyada se zyada 1000?" Tab ek alag method, ek table me pahunch sakne waale totals ginna (dynamic programming), bade `n` ke liye kaam karta hai. Tum use baad me seekhoge.
- "Ye bhi print karo ki **kaunse** consignments jaate hain." Har half sum ke saath uske items ka mask rakho, `(sum, mask)`, doosri list ko sum se sort karo, aur masks ki wo jodi yaad rakho jisne sabse achha total diya. Dono masks milkar set batate hain.
- "Kya ye binary search ke bina ho sakta hai?" Haan: dono lists sort karo aur two pointers use karo.

**Reflection ek naye idea ko purane se jodta hai: binary search sorted list me "zyada se zyada `t` waali sabse badi value" ka jawab deta hai; meet in the middle recursion se do chhoti sorted lists banata hai, taaki yahi ek purana sawaal, `2^18` baar poochha gaya, `2^36` leaves ki jagah le le.**
