## Samasya

**Har test case ke liye koi bhi 2 positions `i < j` print karo jinme `a_i + a_j = x` ho, ya `-1` agar aisi koi nahi.**

```
Input:
3
5 9
2 7 4 5 1
3 10
5 1 9
4 8
1 2 3 9

Output:
1 2
2 3
-1
```

Pehle test me `2 + 7 = 9` (positions 1 aur 2), aur `4 + 5 = 9` (positions 3 aur 4) bhi accept hota. Doosre test me `5 + 5 = 10`, par 5 ka sirf 1 packet hai. Teesre test me koi 2 prices milkar 8 nahi banate.

## Samasya samjho

### Reading the statement

Ye ek classic task hai, aur statement bilkul contest ke style me likha hai. Iska har phrase ek rule hai. Chalo unpar nishaan lagaate hain.

- **"print any of them".** Kai sahi jawab ho sakte hain, aur judge har ek ko accept karta hai. To judge tumhara output kisi fixed file se compare nahi karta: ek **checker** program tumhare 2 numbers padhta hai aur unhe test karta hai. Tumhare liye ye achhi khabar hai. Tumhe "pehla" pair, "sabse chhota" pair ya sample wala pair nahi chahiye. Jo bhi pair kaam kare, sahi hai. Galat padhai hai apne jawab ko sample ke jawab se milaane me time lagaana.
- **"2 different packets", "`i < j`".** 1 packet do baar use nahi ho sakta. Agar `x = 10` aur 1 packet 5 ka hai, to `5 + 5` jawab nahi hai. Galat padhai: "mujhe 2 numbers chahiye jo milkar `x` banaayein, aur 5 aur 5 banaate hain". Jo program index ko khud se pair karta hai wo `1 1` print karta hai, aur checker use reject karta hai kyunki `1 < 1` false hai.
- **"print 2 indices", "print positions, not prices".** Jawab ye hai ki packets kahan hain, ye nahi ki unki keemat kya hai. Jo program pehle test ke liye `2 7` print karta hai wo prices print karta hai. Positions ki tarah `2 7` ka matlab packets 2 aur 4 hai, jinki keemat `7 + 4 = 11` hai. Wrong Answer.
- **"or `-1` if no such pair exists".** Bilkul string `-1`. `NO` nahi, `0 0` nahi, khaali line nahi.
- **`2 ≤ x ≤ 2·10^9`.** Ise do baar dekho. `2·10^9` 2147483647 se zyaada hai, jo sabse bada `int` hai. To `x` ko 64-bit type me padhna padega. Java me `Integer.parseInt("2000000000")` exception phenkta hai, aur verdict Runtime Error hai. C++ me ise `int` me padhna fail hota hai, aur program kachra print karta hai. Har price `int` me aati hai, par `x` nahi.
- **"the sum of `n` over all test cases does not exceed 80000".** 1 test me saare 80000 packets ho sakte hain. Tab har pair check karna `80000 · 79999 / 2` hai, lagbhag 3.2·10^9 checks: Time Limit Exceeded. Ye reset karne ka tareeka bhi batata hai. Agar tum 80000 size ka bada array rakhte ho aur 10^4 tests me se har ek ke liye poora saaf karte ho, to akele usme 8·10^8 steps hain. Sirf utna saaf karo jitna is test ne use kiya, ya har test ke liye naya chhota map banao.
- **"Positions are counted from 1".** Hamari languages me arrays 0 se shuru hote hain. Print karte waqt 1 jodo.

> **Note:** Jab statement "print any" kahe, to checker ke rules output section se padho: yahan wo hain `1 ≤ i < j ≤ n` aur `a_i + a_j = x`. Bas ye 2 conditions poori karni hain, aur yahi tumhari test karne wali cheezon ki list bhi hai.

Ab apne shabdon me. Har test me hume `n` prices aur ek target `x` milta hai. Hume 2 alag positions dhoondhni hain jinki prices milkar `x` banti hain, aur positions print karni hain, ya `-1` print karna hai.

Output ke sawaal:

- Kitni lines? `t`, har test ki 1.
- Kya `i`, `j` se pehle aana chahiye? Haan, chhoti position pehle print karo.
- Kya koi "best" pair hai? Nahi. Koi bhi valid pair accept hota hai.

## Hal tak pahuncho

**Example 1:** `x = 9`, prices `2 7 4 5 1` → `1 2`.

**Kyun ye example?** Isme 2 alag jawab hain: positions 1 aur 2 (`2 + 7`) aur positions 3 aur 4 (`4 + 5`). Dono accept hote hain. Ye dikhata hai ki practice me "print any" ka matlab kya hai: tumhara program `3 4` print kar sakta hai aur phir bhi sahi hai, chahe sample `1 2` kahe. Ye prices print karne ka jaal bhi dikhata hai: `2 7` achha jawab lagta hai, par wo prices hain.

**Example 2:** `x = 10`, prices `5 1 9` → `2 3`.

**Kyun ye example?** Yahan `x = 2 · 5`, aur price 5 wala theek 1 packet hai. Jo program dekhta hai "kya `x − 5 = 5` list me hai?" wo wahi packet dhoondh leta hai aur `1 1` print karta hai. Asli jawab `1 + 9` hai, positions 2 aur 3. Agar 9 na hota, to jawab `-1` hota, `1 1` nahi.

**Example 3:** `x = 8`, prices `1 2 3 9` → `-1`.

**Kyun ye example?** Ye impossible case hai. Pair sums 3, 4, 10, 5, 11 aur 12 hain. Koi bhi 8 nahi, to hum `-1` print karte hain.

Sample 2 size ka jaal jodta hai: `x = 2000000000` aur `10^9` ki 2 prices. Jawab `1 2` hai, par sirf wahi program dekh paata hai jo `x` ko 64 bits me padhta hai. Uska doosra test `x = 6` hai prices `3 1 2` ke saath: `3 + 3` ke liye price 3 ke 2 packets chahiye, to jawab `-1` hai.

Sample 3 me kai jawab hain: prices `4 3 3 4 2 5` aur `x = 7` me `4 + 3` 4 baar aata hai, aur `2 + 5` ek baar. Hamara Python code `1 2` print karta hai; hamara C code `5 6` print karta hai. Dono accept hote hain.

Edge cases, kisi bhi code se pehle likhe hue:

- `n = 1`: koi pair hai hi nahi, to `-1`.
- `x = 2 · v` aur `v` theek ek baar aata hai: `-1` jab tak koi aur pair kaam na kare.
- `x = 2 · v` aur `v` do baar aata hai: wo 2 positions jawab hain.
- Sabse badi values: `10^9` ke paas prices aur `2·10^9` ke paas `x`.
- Kai tests, kuch me jawab list me jaldi: us test ka baaki hissa phir bhi padhna hai.

### Brute force

Positions ka har pair try karo:

```
for i = 1 .. n:
    for j = i + 1 .. n:
        if a_i + a_j == x: print i, j; stop
print -1
```

Ye sahi hai: ye bilkul wahi pairs check karta hai jo statement allow karta hai, `i < j` ke saath, to kabhi 1 packet do baar use nahi karta. Par `n = 80000` aur bina jawab wala test ise saare 3.2·10^9 pairs check karwata hai. Iska hamara Python version aise test par 6 seconds se zyaada chala aur khatam nahi hua; limit Python ke liye 3 seconds aur C++ ke liye 1 second hai. Ise hum step 4 me checker ke saathi ki tarah rakhte hain.

### Optimal

Sawaal ko palat do. Prices par left se right chalo. Jab hum position `j` par price `a_j` ke saath khade hain, to pair poora karne wali akeli price `need = x − a_j` hai. To sawaal ye hai: "kya price `need`, `j` se pehle kisi position par aa chuki hai?"

Hash map iska jawab average O(1) me deta hai. Hum `seen` rakhte hain: ab tak mili har price ke liye wo pehli position jahan wo aayi.

```
seen = empty map
for j = 1 .. n:
    need = x - a_j
    if need is in seen:
        print seen[need], j; stop
    if a_j is not in seen: seen[a_j] = j
print -1
```

Ye sahi kyun hai?

- **Ye jo bhi print karta hai valid hai.** `seen` me sirf `j` se pehle ki positions hain, to `seen[need] < j`. Kyunki hum `a_j` jodne se pehle `need` dhoondhte hain, position `j` kabhi khud se pair nahi ho sakti. Aur `seen[need]` wali price `need` hai, to 2 prices milkar `x` banaati hain.
- **Ye kabhi pair nahi chhodta.** Maan lo valid pair `i < j` hai. Jab loop `j` par pahunchta hai (agar wo kisi aur valid pair ke saath pehle hi ruk nahi gaya), price `a_i = need` step `i` par jod di gayi thi, to `need`, `seen` me hai, aur loop jawab ke saath rukta hai.
- **To ye `-1` tabhi print karta hai jab koi pair nahi.**

Example 2 par: `j = 1` par price 5, `need = 5`, aur `seen` khaali hai: packet khud ko nahi dhoondhta. Hum `5 → 1` jodte hain. `j = 2` par price 1, `need = 9`: nahi dikha. Hum `1 → 2` jodte hain. `j = 3` par price 9, `need = 1`: position 2 par dikha tha. Hum `2 3` print karte hain.

Example 1 par: `j = 1` par price 2 ko 7 chahiye, aur abhi kuch nahi dikha; hum `2 → 1` jodte hain. `j = 2` par price 7 ko 2 chahiye, aur 2 position 1 par dikha tha. Hum `1 2` print karke ruk jaate hain, `4 5 1` ko dekhe bina. Doosra jawab, `3 4`, bhi accept hota, par hume uski zaroorat nahi.

Same price wale 2 packets ka kya? Prices `6 3 6` aur `x = 12` lo. `j = 1` par price 6 ko 6 chahiye: abhi nahi dikha, to hum `6 → 1` jodte hain. `j = 3` par price 6 ko phir 6 chahiye, aur ab wo `seen` me position 1 par hai. Hum `1 3` print karte hain. Same price do baar allowed hai; same packet do baar nahi, aur "pehle dhoondho, phir jodo" wala order bina kisi extra code ke 2 cases ko alag kar deta hai.

**Galat mod 1: pehle map bhar do.** Har price ko map me daalna, aur phir har `i` ke liye `x − a_i` dhoondhna aasaan lagta hai. **Lekin ye galat jawab deta hai!** Example 2 par `i = 1` par `10 − 5 = 5` ki khoj position 1 dhoondhti hai, packet khud, aur program `1 1` print karta hai. Iska hamara Java version sample 1 par bilkul yahi karta hai, aur sample 2 par `x = 6` ke saath `3 1 2` ke liye `1 1` print karta hai, jahan jawab `-1` hai. Fix ya to upar wala 1-pass order hai, ya ek extra check ki 2 positions alag hain. 1-pass order ko extra check nahi chahiye.

**Galat mod 2: prices print karo.** Khoj sahi hai, par output line positions ki jagah `need` aur `a_j` use karti hai. Sample 1 par hamara C++ version `2 7` print karta hai, jise checker positions 2 aur 4 padhta hai. Bade tests par ye "positions" aksar `n` se upar hoti hain, to checker unhe turant reject karta hai.

**Galat mod 3: har pair check karo.** Sahi aur simple, par O(n^2): bina jawab wale 80000 prices ke 1 test par Time Limit Exceeded.

**Galat mod 4: jaldi padhna band karo.** C++ ya Java me prices ek baar me 1 padhna aur pair milte hi `break` karna lalchaata hai. Tab is test ki baaki prices abhi bhi input me intezaar kar rahi hoti hain, aur agla test unhe apne `n` aur `x` ki tarah padhta hai. Uske baad sab kachra hai. Pehle poora test padho, ya jawab milne ke baad line ke end tak padhte raho.

> **Note:** Multi-test problems me "jaldi ruko" ka matlab "jaldi sochna band karo" hona chahiye, "jaldi padhna band karo" nahi. Agla test shuru hone se pehle ek test ka har number padha jaana chahiye.

**Doosra raasta: positions ke saath sort karo.** `(price, position)` pairs ko price se sort karo aur dono ends se 2 pointers chalao: agar sum bahut chhota hai, left pointer ko right le jao; bahut bada hai, right pointer ko left le jao; barabar hai, to 2 positions print karo, chhoti pehle. 2 pointers hamesha alag entries par hote hain, to koi packet do baar use nahi hota. Ye O(n log n) hai, aur hamara C reference yahi karta hai. Asli contests me kuch log ise pasand karte hain, kyunki hash map ko jaan-boojh kar banaye inputs se slow kiya ja sakta hai, jabki sorting ko nahi.

**C++.** `long long x`, aur `reserve(2 * n)` ke saath `unordered_map<long long, int>`. Khoj se pehle saari `n` prices ek `vector` me padho. `seen.emplace(v, j)` maujooda key ko overwrite nahi karta, to pehli position bani rehti hai.

**Java.** `x` ko `Long.parseLong` se padho, ya apne fast reader se `long` me. `putIfAbsent` ke saath `HashMap<Long, Integer>`. Output ke liye `StringBuilder`.

**JavaScript.** Prices aur `x`, `2^53` se neeche rehte hain, to seedhe numbers exact hain. `seen` ki tarah `Map` kaam karta hai.

## Code likho

Type karne se pehle checks:

- Kya `x` 64-bit integer hai?
- Kya khoj rukne se pehle test ki har price padhi gayi?
- Kya khoj insert se pehle hoti hai?
- Kya positions 1 se print hoti hain, chhoti pehle?
- Kya har test ke liye map naya (ya khaali) hai?

[[code-tabs]]

C++ code `n`, `x` aur prices padhta hai, phir `unordered_map` ke saath `j` ko 1 se `n` tak chalata hai. Java code `HashMap` aur byte reader ke saath wahi karta hai. Python code test ke tokens ko slice ki tarah leta hai, pehle `pos` ko poore test ke aage le jaata hai, aur phir `dict` ke saath dhoondhta hai. Ye sab 1 output buffer me har test ki 1 line jodte hain.

## Jaancho aur seekho

Chalo code ko 2 chhote tests par dekhte hain: `x = 10` ke saath prices `5 1 9`, aur `x = 8` ke saath prices `1 2 3 9`.

[[visual:voucher-pair-dry-run]]

Pehle test me price 5 partner 5 maangti hai, par `seen` abhi khaali hai, to position 1 kabhi khud se nahi milti. Price 1 ko 9 chahiye; abhi nahi dikha. Price 9 ko 1 chahiye, jo position 2 par dikha tha: jawab `2 3` hai. Doosre test me 4 prices baari baari 7, 6, 5 aur -1 maangti hain. Unme se koi pehle nahi dikha, to line `-1` hai.

Kyunki kai jawab sahi ho sakte hain, hum `cmp` se test nahi kar sakte. Uski jagah checker ko judge karne dete hain: brute force "expected" file banata hai, jo sirf isliye maayne rakhti hai ki pair hai ya nahi, aur checker hamara output input ke saamne test karta hai.

```
for i in $(seq 1 300); do
  echo "$i 5 6 small" | python3 gen.py > t.in
  python3 brute.py < t.in > a.out
  python3 reference.py < t.in > b.out
  python3 checker.py t.in a.out b.out > /dev/null || { echo "bad on seed $i"; break; }
done
```

Har input me 1 se 20 tak ki 6 prices aur random `x` wale 5 tests hain, to hume kai jawab, kai `-1`, aur kai `x = 2 · v` cases milte hain. Hamara Python reference aur hamara C reference (jo aksar alag pair print karta hai) saare 300 inputs par accept hue.

> **Note:** "Print any" problem ke liye checker solution se pehle likho. Wo chhota hai, wo output rules ka bilkul text hai, aur stress test karne ka akela imaandaar tareeka hai.

Phir haath ke checks:

- `n = 1`: loop ek baar dekhta hai, kuch nahi milta, aur `-1` print karta hai.
- `x = 2000000000`, prices `1000000000 1000000000`: `need = 10^9` position 1 par dikha, to `1 2`.
- `x = 6` ke saath prices `3 1 2`: needs 3, 5 aur 4 hain, koi pehle nahi dikha. `-1`.

**Time complexity:** hash map ke saath har test average O(n), to poore input ke liye O(sum of n); sorting ke saath har test O(n log n).

**Space complexity:** map ya sorted list ke liye O(n).

Dilchasp observations:

- **Complement trick.** "2 dhoondho jo milkar `x` banaayein" ban jaata hai "har ek ke liye, usse pehle walon me `x − a_j` dhoondho". Yahi mod difference, fixed value wale product, ya XOR ke liye bhi chalta hai.
- **Lookup aur insert ka order hi rule `i ≠ j` hai.** Insert se pehle dhoondhna position ko khud se pair karna namumkin bana deta hai.
- **"Print any" problem ko mushkil nahi, aasaan banata hai.** Hum pehle mile pair par ruk jaate hain.
- **`x` ki limit hi akela 64-bit jaal thi.** Har price `int` me aati hai; target nahi.

Humne ise kaise test kiya:

- Checker ne har test judge kiya, kyunki kai jawab valid hain.
- Wo tests jahan `x = 2 · a_1` aur `a_1` akeli sabse badi price hai, "pehle map bhar do" ko pakadte hain.
- 80000 even prices aur odd `x` wale tests me koi jawab nahi, aur wo pair loop ko rokte hain.
- `10^9` ke paas prices aur `2·10^9` ke paas `x`, `int` target ko pakadte hain.

Aam galtiyan:

- Position ko khud se pair karna.
- Positions ki jagah prices print karna.
- `x` ko `int` me padhna.
- Test poora padhne se pehle input loop se bahar nikalna.

Is chapter ki related problems: `impossible-gives-minus-one` (ek aur statement jahan impossible case ka jawab `-1` hai) aur `big-product-modulo` (chalte sum se gine gaye pairs).

Interview follow-ups:

- **Agar saare pairs ginne hon?** Pehli position ki jagah har price ka count rakho: har `j` par `count[need]` jodo, phir `count[a_j]` badhao.
- **Agar 3 packets chahiye?** Pehla packet fix karo, phir baaki par 2-packet khoj karo: map ke saath ya sorting ke baad 2 pointers se O(n^2).
- **Agar prices ek baar me 1 aayein aur pair bante hi jawab dena ho?** Ye bilkul hamara loop hai: wo pehle `j` par rukta hai jo pair poora karta hai.

**Revision card:** `j` ko left se right chalao; `need = x − a_j`; agar `need`, `seen` me hai, to `seen[need]` aur `j` print karo; warna naya ho to `a_j → j` store karo. Insert se pehle lookup, `x` 64 bits me, positions 1 se, poora test padho, koi na mile to `-1`.

**Jab statement "print any" kahe, to checker ki conditions dhoondho, bilkul wahi poori karo, aur unhe poora karne wale pehle jawab par ruk jao.**
