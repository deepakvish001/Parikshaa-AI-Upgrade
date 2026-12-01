## Samasya

**`t` trips hain. Har trip me ek tay order me `n` positive video sizes aur ek budget `B` hai. Lagaataar videos ki sabse badi ginti `L` dhoondho jinka total size zyaada se zyaada `B` hai, aur gino ki theek `L` videos ke kitne hisse fit hote hain. Agar koi video akela bhi fit nahi hota, to `0 0` print karo.**

```
Input:
3
7 10
2 5 1 3 4 2 6
5 6
3 3 3 3 4
4 100
7 8 9 10

Output:
4 1
2 3
4 1
```

Pehli trip me hissa `1 3 4 2` ko theek 10 bytes chahiye, aur 4 videos ka koi aur hissa fit nahi hota, to hum `4 1` print karte hain. Doosri trip me har hissa `3 3` ko theek 6 chahiye, jo allowed hai, aur aise 3 hisse hain. Teesri trip me poori playlist fit hoti hai.

## Samasya samjho

Ye Practice set B ka aakhri problem hai, problem B6. Asli Div 3 round me jo aakhri problem tum try karte ho, usme aksar idea aur details dono me dhyaan dena padta hai: idea sahi complexity deta hai, aur details (overflow, off-by-one, edge cases) tay karti hain ki submission accept hoga ya nahi. Chalo statement tukde tukde padhte hain.

Kahani: Kabir, ek train, `B` bytes ka data pack, `n` videos ki playlist. Kahani hata do to: `n` positive numbers ka ek array `a` aur ek number `B`. Hum **subarrays** dekhte hain, lagaataar elements ke blocks `a[l..r]`. Jin subarrays ka sum zyaada se zyaada `B` hai, unme humein sabse badi length chahiye, aur un subarrays ki ginti jinki wahi length hai aur jo fit bhi hote hain.

Wo phrases jo problem tay karte hain:

- **"Lagaataar videos ... bina skip kiye."** Hissa ek subarray hai, subsequence nahi. Hum poori playlist me se 3 sabse chhote videos nahi chun sakte.
- **"Zyaada se zyaada `B`."** `B` ke barabar sum theek hai. Sirf `B` se strictly upar sum bahut zyaada hai.
- **"`1 ≤ a_i`."** Har size positive hai. Ye line chhodna aasaan hai, aur yahi wajah hai ki tez method kaam karta hai. Hum is par kai baar waapas aayenge.
- **"Theek utne videos."** Ginti sirf theek length `L` ke hisson ki hai, sabse achhi length. Chhote hisse jo fit hote hain, gine nahi jaate.
- **"Agar akela ek bhi video fit nahi hota, to `0 0` print karo."** Jab har `a_i` `B` se bada ho, sabse achhi length 0 hai, aur ginti 0 hai, na `n` na 1.
- **`n` 2 · 10^5 tak, aur saari trips ka `n` milakar 2 · 10^5 tak.** 1 badi trip par O(n^2) method ko lagbhag 2 · 10^10 steps chahiye. Ye bahut dheema hai. Humein har trip O(n) ya O(n log n) me chahiye.
- **`B` 10^14 tak, `a_i` 10^9 tak.** 3 sizes ka sum bhi 2147483647 se aage ja sakta hai, jo sabse bada 32-bit `int` hai. `B` khud `int` me fit nahi hota. Har sum aur `B` 64-bit hona chahiye.

Solution ka shape:

```
read t -> for each trip: read n, B and the sizes -> scan the playlist once with a window -> print L and the count
```

### Input ke baare me sawaal

- Kya akela ek video `B` se bada ho sakta hai? **Haan.** Aisa video kabhi kisi fit hisse ke andar nahi ho sakta. Wo playlist ko tukdon me baant deta hai.
- Kya har video `B` se bada ho sakta hai? **Haan.** Tab jawab `0 0` hai.
- Kya poori playlist fit ho sakti hai? **Haan**, jab uska total zyaada se zyaada `B` ho. Tab jawab `n 1` hai.
- Kya sizes repeat ho sakte hain? **Haan**, aur isse ties aam ho jaati hain.

### Output ke baare me sawaal

- Har trip ke 2 numbers, ek line par.
- `L` 0 aur `n` ke beech hai. Ginti 0 aur `n - L + 1` ke beech hai, aur ye 0 sirf tab hai jab `L` 0 ho.

Ab hum task jaante hain. Chalo method dhoondhte hain.

## Hal tak pahuncho

> **Note:** Set B, problem B6. Suggested time: 30 minutes. Agar wo time khatam hone par bhi atke ho, to aage badho aur set ke baad lauto; hints sirf upsolve karte waqt padho.

Pehle chhote cases haath se karte hain.

**Example 1:** sizes `2 5 1 3 4 2 6`, `B = 10` → `4 1`.

**Kyun ye example?** Ye dikhata hai ki window ko slide karna hai, restart nahi. Hissa `2 5 1` 8 ke saath fit hota hai. 3 jodne se 11 hota hai, bahut zyaada. Agar hum sab kuch phenk kar 3 se dobara shuru karte hain, to `1 3` kho dete hain, aur baad me sirf 9 ke saath `3 4 2` milta hai. Par sabse achha hissa theek 10 ke saath `1 3 4 2` hai. Wo purane hisse ke beech se shuru hota hai. Sahi kadam hai left se videos hataana, ek baar me 1, sirf jitne zaroori hon.

**Example 2:** sizes `3 3 3 3 4`, `B = 6` → `2 3`.

**Kyun ye example?** Ye "zyaada se zyaada" aur ginti test karta hai. Har `3 3` ko theek 6 chahiye, jo allowed hai, to `L = 2`. Hisse `3 3` videos 1, 2 aur 3 se shuru hote hain. Aakhri jodi `3 4` ko 7 chahiye aur wo nahi ginti. Jo program "`B` ke barabar" ko "bahut zyaada" maanta hai, use sirf 1 video ke hisse milte hain.

**Example 3:** sizes `2 3 3 1 2 20 4 4`, `B = 9` → `4 2`.

**Kyun ye example?** Isme beech me ek bahut bada video hai. Akela 20 hi `B` se bada hai, to koi fit hissa use nahi rakh sakta. Uske pehle `2 3 3 1` aur `3 3 1 2` dono ko theek 9 chahiye: ek tie, ginti 2. Uske baad sirf `4 4` fit hota hai, 2 videos ke saath. Jab 20 aata hai to window khaali ho paani chahiye, aur phir uske baad dobara badhni chahiye.

**Example 4:** sizes `5 6 7 8`, `B = 3` → `0 0`.

**Kyun ye example?** Kuch fit nahi hota. Jawab `0 0` hona chahiye. Ek laaparwah counter jo har baar 1 jodta hai jab "abhi ki length best length ke barabar ho", wo length 0 ko best 0 ke barabar chaar baar dekhega aur `0 4` print karega.

Humne kya notice kiya? Saari baatein ek fact se aati hain: **saare sizes positive hain.**

- **Chhota karne se fit bana rehta hai.** Agar `a[l..r]` ka sum zyaada se zyaada `B` hai, to uske andar ke har chhote block ka sum chhota hai, to wo bhi fit hota hai.
- **Bada karne se misfit bana rehta hai.** Agar `a[l..r]` ka sum `B` se upar hai, to uske aas paas ke har bade block ka sum bada hai, to wo bhi fit nahi hota.
- **Har right end `r` ke liye ek sabse chhota achha left end hai.** Use `L(r)` kaho. Blocks `a[l..r]` `L(r)` se `r` tak har `l` ke liye fit hote hain, aur `L(r)` se neeche har `l` ke liye fail hote hain. (Agar akela `a[r]` bhi bahut bada ho, to hum kehte hain `L(r) = r + 1`, ek khaali block.) `r` par khatam hone wale sabse lambe fit block ki length `r - L(r) + 1` hai.
- **`L(r)` kabhi peeche nahi jaata.** Jab `r` 1 se badhta hai, `L(r + 1) ≥ L(r)`. Proof: maan lo kisi `l` ke liye `a[l..r+1]` fit hota hai. Aakhri element hatao: `a[l..r]` ka sum chhota hai, to wo bhi fit hota hai. To `r + 1` ka har achha left end `r` ka bhi achha left end hai, aur `r + 1` ka sabse chhota wala `L(r)` se neeche nahi ho sakta.

> **Note:** Agar size negative ho sakta ho to inme se har baat toot jaati hai. Negative size ek lambe block ko chhote block se sasta bana sakta hai. Jab bhi tum sums par sliding window dekho, statement me wo line dhoondho jo saari values ko positive (ya kam se kam 0) banati hai. Yahan wo `1 ≤ a_i` hai.

Chalo pehle ek dheema method likhte hain jis par humein poora bharosa ho.

### Brute force

Har start `l` try karo. `l` se, jab tak sum zyaada se zyaada `B` rahe, right ki taraf sizes jodo. Jahan tum pahunchte ho wo `l` se shuru hone wala sabse lamba fit block hai.

```
best = 0, cnt = 0
for l in 0 .. n-1:
    s = 0, r = l
    while r < n and s + a[r] <= B:
        s += a[r]; r += 1
    length = r - l
    if length > best: best = length, cnt = 1
    else if length == best and length > 0: cnt += 1
print best, cnt
```

Ye sahi kyun hai? "Bada karne se misfit bana rehta hai" ki wajah se, jab `a[r]` jodna budget tod deta hai, to `l` se koi lamba block fit nahi hota. To `r - l` `l` se sabse lambi fit length hai. Sabse achhi length `L` ka jo hissa `l` se shuru hota hai, wo theek tab fit hota hai jab `l` se ye sabse lambi length kam se kam `L` ho, aur kyunki kuch bhi `L` se lamba nahi, theek tab jab ye `L` ke barabar ho. To un starts ko ginna jinki sabse lambi length `L` ke barabar hai, wahi hisse ginta hai jo humein chahiye.

Ye kitna tez hai? Jab `B` bahut bada ho, har walk end tak jaati hai. Total `n + (n - 1) + ... + 1` hai, lagbhag `n^2 / 2`. `n = 2 · 10^5` ke liye ye 2 · 10^10 additions hain. Humari machine par C++ me isme 6 se 9 seconds lagte hain, to ise **TLE** milta hai. Hum ise chhote tests check karne ke liye rakhte hain.

### Better: prefix sums aur binary search

Maan lo `P[0] = 0` aur `P[i + 1] = P[i] + a[i]`. `a[l..r]` ka sum `P[r + 1] - P[l]` hai. Kyunki har size positive hai, `P` strictly badhta hai. Right end `r` ke liye block tab fit hota hai jab `P[r + 1] - P[l] ≤ B`, yaani jab `P[l] ≥ P[r + 1] - B`. Sabse chhota aisa `l` wo pehli position hai jahan `P` `P[r + 1] - B` tak pahunchta hai. Sorted array me ye bilkul C++ ka `lower_bound` hai, ya Java me ek binary search.

To har `r` ke liye hum `L(r)` O(log n) me dhoondhte hain, aur poori trip O(n log n) leti hai. Ye kaafi tez hai: 2 · 10^5 · 18 ≈ 3.6 · 10^6 steps. Ye ek bilkul achha contest solution hai. Par ek aur bhi seedha method hai jise na extra array chahiye na binary search, kyunki `L(r)` sirf aage jaata hai.

### Optimal

**2 pointers** rakho, `left` aur `right`, aur window `a[left..right]` ka sum `s`. `right` ko ek baar me 1 step chalao. `a[right]` jodne ke baad, agar sum `B` se upar hai, to left se videos hatao jab tak wo dobara fit na ho.

```
left = 0, s = 0, best = 0, cnt = 0
for right in 0 .. n-1:
    s += a[right]
    while s > B:
        s -= a[left]
        left += 1
    length = right - left + 1
    if length > best:
        best = length, cnt = 1
    else if length == best and length > 0:
        cnt += 1
print best, cnt
```

Chalo ise Example 3 par chalate hain, `2 3 3 1 2 20 4 4` aur `B = 9`, indices 0 se:

- `right = 0`: `s = 2`. Window `[0..0]`, length 1. Naya best 1, `cnt = 1`.
- `right = 1`: `s = 5`. Length 2. Naya best 2, `cnt = 1`.
- `right = 2`: `s = 8`. Length 3. Naya best 3, `cnt = 1`.
- `right = 3`: `s = 9`. `B` ke barabar, jo theek hai. Length 4. Naya best 4, `cnt = 1`.
- `right = 4`: `s = 11 > 9`. `a[0] = 2` hatao: `s = 9`, `left = 1`. Window `[1..4]` = `3 3 1 2`, length 4. Best ke barabar: `cnt = 2`.
- `right = 5`: `s = 29`. 3, 3, 1, 2 hatao: `s = 20`, ab bhi 9 se upar, to 20 ko bhi hatao: `s = 0`, `left = 6`. Window khaali hai, length 0. Kuch nahi badalta.
- `right = 6`: `s = 4`, length 1. 4 se chhota.
- `right = 7`: `s = 8`, length 2. 4 se chhota.

Hum `4 2` print karte hain. Sahi.

**Ye sahi kyun hai? Part 1: window.** Hum ek invariant prove karte hain: `right` wale step ke baad `left = L(right)`, sabse chhota achha left end.

- Pehle step se pehle `left = 0` aur `s = 0`.
- Maan lo `right - 1` wale step ke baad `left = L(right - 1)` hai. Humne dikhaya `L(right) ≥ L(right - 1)`, to naya sabse chhota left end `left` par ya aage hai. Code `left` se shuru karta hai, `a[right]` jodta hai, aur jab tak sum `B` se upar hai `left` ko ek baar me 1 step aage badhata hai. Wo pehle aise `left` par rukta hai jahan block fit hota hai. Har chhodi gayi position ne `B` se upar sum diya, to wo achhi nahi thi. To wo theek `L(right)` par rukta hai. Agar akela `a[right]` bhi `B` se upar ho, to loop `a[right]` ko bhi hata deta hai aur `left = right + 1` aur `s = 0` ke saath rukta hai: ek khaali window, jo humare rule `L(right) = right + 1` se milti hai.

**Part 2: length.** Har `right` par code `right` par khatam hone wala sabse lamba fit block dekhta hai. Har fit block kahin na kahin khatam hota hai, to in lengths me sabse badi, jo `best` rakhta hai, `L` hai.

**Part 3: ginti.** Length `L` ka har hissa theek ek `right` par khatam hota hai. `right` par khatam hone wala length `L` ka hissa "chhota karne se fit bana rehta hai" ki wajah se theek tab fit hota hai jab `L ≤ right - L(right) + 1`. Kyunki koi fit block `L` se lamba nahi, iska matlab theek `right - L(right) + 1 = L` hai. To jawab ki ginti un `right` values ki ginti hai jinki window length aakhri `best` ke barabar hai. Code ise tab gin leta hai jab `best` abhi badh hi raha hota hai: jab bhi strictly lambi length aati hai, purani ginti chhoti length ki thi, to wo 1 se dobara shuru hoti hai. Scan khatam hone par `cnt` un `right` values ko ginta hai jinki length aakhri `best` ke barabar hai. Condition `length > 0` khaali windows ko bahar rakhti hai, to jis trip me kuch fit nahi hota wo `0 0` par khatam hoti hai.

**Ye kitna tez hai?** `right` `n` baar chalta hai. `left` bhi sirf aage chalta hai, aur kabhi `right + 1` se aage nahi ja sakta, to poore scan me wo kul zyaada se zyaada `n` baar chalta hai. Andar wala `while` loop ek step par kai baar chal sakta hai, jaise Example 3 me 20 par, par un steps ka kharcha `left` ke kul zyaada se zyaada `n` moves se chukta hai. Is tarah ke argument ko **amortised** analysis kehte hain. Poori trip O(n) leti hai: zyaada se zyaada `2n` pointer moves aur `2n` additions ya subtractions. `n = 2 · 10^5` ke liye ye 10^6 se kam simple steps hain.

> **Note:** "Loop ke andar loop hai, to O(n^2) hi hoga" ek aam galat andaaza hai. Gino ki andar wala pointer poore run me kul kitni baar chalta hai, har step par nahi. Agar wo sirf aage chalta hai aur uske paas jaane ko `n` jagah hain, to total zyaada se zyaada `n` hai.

**C++: jahan bhi sum rehta hai wahan 64 bits.**

```cpp
long long B = nextLong();   // up to 10^14
long long s = 0;            // can pass 2^31 after 3 videos
s += a[right];
while (s > B) s -= a[left++];
```

Sizes `int` me fit hote hain, par hum unhe bhi `long long` me rakhte hain, taaki `s += a[right]` galti se types na mix kare. Agar tum `B` ko `int` me padhte ho, to scan shuru hone se pehle hi galat ho chuka hai.

**Java: `B` aur `s` ke liye `long`.** `B` ko `Long.parseLong` se padho, ya aise byte reader se jo `long` banata hai. 100000000000000 par `Integer.parseInt` `NumberFormatException` phenkta hai, jo runtime error deta hai. `s` ko `long` rakho: Java ka `int` jo 2147483647 se aage jaata hai bina kisi error ke ghoom kar negative ban jaata hai, aur phir `s > B` false hota hai jabki asli sum `B` se kaafi upar hai.

**Python** integers kabhi overflow nahi hote, to same code saade `int` ke saath chalta hai.

**JavaScript** numbers 2^53 tak exact hain, lagbhag 9 · 10^15. Humara sabse bada mumkin sum 2 · 10^5 · 10^9 = 2 · 10^14 hai, to saade numbers exact hain aur BigInt ki zaroorat nahi. Ye har baar check karne laayak hai, maan lene laayak nahi.

**C** `B`, `s` aur sizes ke liye `long long` use karta hai, aur 2 gintiyon ke liye `%d` se print karta hai, jo `int` me fit hoti hain.

### Lalchane wale galat mod

**Galat mod 1: window restart karna.** Jab sum `B` se aage jaata hai, to ye kehna natural lagta hai ki "ye window mar gayi, abhi wale video se nayi shuru karo":

```cpp
s += a[right];
if (s > B) { left = right; s = a[right]; }
```

**Lekin ye galat jawab deta hai!** Ise Example 1 par chalao, `2 5 1 3 4 2 6` aur `B = 10`. Window `2 5 1` fit hoti hai. 3 par sum 11 hai, to code `3` se restart karta hai. Wo kabhi `1 3 4 2` nahi dekhta, jo asli sabse achha hissa hai. Use `2 5 1` aur baad me `3 4 2` milte hain, dono length 3 ke, aur wo `3 2` print karta hai. Sahi jawab `4 1` hai. Window ko left se sirf utna chhota hona chahiye jitna zaroori ho, kyunki sabse achha hissa purane hisse ke beech se shuru ho sakta hai.

**Galat mod 2: `int` sum.** Code sahi sliding window hai, par `s` `int` hai. Dono samples par sums bahut chhote hain aur output sahi hai. Phir 10^9 ke paas ke sizes wala test aata hai. 3 videos ke baad asli sum lagbhag 3 · 10^9 hai, `int` ghoom kar lagbhag -1.3 · 10^9 ban jaata hai, aur `s > B` false hai. Window budget ke aage badhti rehti hai, aur jawab galat hai. Ye ek **WA** hai jo samples kabhi nahi dikhaate.

**Galat mod 3: doosre pass me off-by-one.** Ek aur plan: window se `L` dhoondho, phir fixed size window se length `L` ke hisse gino. Aise `n - L + 1` hisse hain, starts `0` se `n - L` tak. Loop ko `for i in range(n - L)` ya `for (i = 0; i + L < n; i++)` likhna aakhri start chhod deta hai. Sample 1, trip 3 me akela sabse lamba hissa poori playlist hai, start 0 aur `n - L = 0`, aur ye loop 0 hisse dhoondhta hai. Wo `4 1` ki jagah `4 0` print karta hai. Humari single-pass ginti doosre loop se poori tarah bachti hai.

**Galat mod 4: khaali windows ginna.** `length > 0` ke bina `else if (length == best) cnt++` likhna har us right end ko ginta hai jahan window khaali hai jab tak `best` abhi 0 hai. Example 4 par ye `0 4` print karta hai.

**Galat mod 5: `>` ki jagah `>=`.** `while (s >= B)` `B` ke barabar sum ko bahut zyaada maanta hai. Example 2 par ye kabhi `3 3` (sum 6 = `B`) nahi rakhta aur `1 5` print karta hai. Statement "zyaada se zyaada" kehta hai, to barabar fit hota hai.

> **Note:** Submit karne se pehle apne code ko apne 3 chhote tests par chalao: ek jahan kuch fit nahi hota, ek jahan sab fit hota hai, aur ek jahan sum theek `B` ko chhoota hai. Inhe type karne me ek minute lagta hai aur ye galat mod 3, 4 aur 5 ek saath pakad lete hain.

## Code likho

Code se pehle checks:

- Kya `B` aur window sum 64-bit hain (C++ aur C me `long long`, Java me `long`)?
- Kya window `while` ke saath left se chhoti hoti hai, aur kabhi restart nahi hoti?
- Kya comparison `s > B` (strict) hai, taaki `B` ke barabar sum fit ho?
- Kya length `right - left + 1` hai?
- Kya strictly lambi length ginti ko 1 par reset karti hai, aur 0 se upar barabar length 1 jodti hai?
- Kya `left`, `s`, `best` aur `cnt` har trip ki shuruaat me dobara set hote hain?
- Kya output ek string me banta hai aur ek baar print hota hai?

[[code-tabs]]

C++ aur Java versions line by line milte hain: trip padho, `right` par 1 loop, jodo, `while` se chhota karo, length ko `best` se compare karo, aur 2 numbers append karo. C++ ek chhote `fread` parser se padhta hai aur Java `DataInputStream` se bytes padh kar `long` values banata hai, kyunki 2 · 10^5 numbers ke liye `Scanner` dheema hai. Python, JavaScript aur C same loop use karte hain.

> **Note:** Window ko batane wale saare 4 variables (`left`, `s`, `best`, `cnt`) trips wale loop ke andar declare hote hain. Ye pakka karne ka sabse aasaan tareeka hai ki ek trip se agli trip me kuch na rise.

## Jaancho aur seekho

Chalo code ko sample 2 par dekhte hain, `2 3 3 1 2 20 4 4` aur `B = 9`. 2 pointers ko follow karo. `right` har step chalta hai. `left` sirf tab koodta hai jab sum 9 se upar jaata hai.

[[visual:budget-stretch-dry-run]]

Window `2 3 3 1` par badh kar 4 videos aur theek 9 bytes tak jaati hai, aur har step naya best hai. 2 jodne se 11 hota hai, to pehla 2 nikal jaata hai, aur `3 3 1 2` 4 videos par barabari karta hai: ginti 2 ho jaati hai. 20 sum ko 29 bana deta hai. Loop 3, 3, 1 aur 2 hataata hai, aur sum ab bhi 20 hai, to 20 bhi nikal jaata hai aur window khaali ho jaati hai. Uske baad `4 4` sirf 2 videos tak badhta hai. Hum `4 2` print karte hain.

**Time complexity:** har trip O(n). `right` `n` baar chalta hai, `left` kul zyaada se zyaada `n` baar chalta hai, aur har move 1 addition ya subtraction hai. Saari trips milakar ye O(2 · 10^5) hai. Prefix-sum method O(n log n) hai, aur brute force O(n^2) hai, worst case me lagbhag 2 · 10^10 steps.

**Space complexity:** sizes ke array ke alawa O(1).

Dilchasp baatein:

- **Positive values left end ko monotone banati hain.** Yahi ek property O(n^2) search ko O(n) bana deti hai. Kai window problems ka yahi shape hai: "agar window achhi hai, to uske andar ki har window bhi achhi hai".
- **Ginti usi scan se aayi.** Humein doosre pass ki zaroorat nahi padi. Har right end ke liye, sabse lambi fit window wahan khatam hone wali windows ke baare me sab kuch tay kar deti hai.
- **Prefix sums ek doosra nazariya dete hain.** Kyunki `P` badhta hua hai, `lower_bound` `L(r)` seedha dhoondh leta hai. Do pointers wahi search karte hain, par is fact ka use karte hain ki `r + 1` ka jawab wahan se shuru hota hai jahan `r` ka khatam hua.
- **Window khaali ho sakti hai.** `B` se bada video sab kuch hata deta hai, khud ko bhi. Code ko iske liye koi special case nahi chahiye.

Humne kaise test kiya:

- Brute force ne, jo har start try karta hai aur windows ke baare me kuch nahi jaanta, har chhota test check kiya.
- Chhote random tests chhote sizes use karte hain, to sums aksar theek `B` ko chhoote hain, aur ties aam hain.
- `B = 10^14` aur 2 · 10^5 videos wali trips har-start method se lagbhag 2 · 10^10 additions karwati hain aur use TLE milta hai. 10^5 ki window ke saath 2 · 10^5 barabar sizes wali trip bhi yahi karti hai.
- 10^9 ke paas ke sizes wali trips window sum ko turant 2^31 se aage le jaati hain aur `int` sum pakadti hain.
- Jin trips me sabse lambe hisse bilkul aakhir me hain, aur wo sample jahan poori playlist fit hoti hai, doosre pass ka off-by-one pakadte hain.
- Jin trips me koi video fit nahi hota wo `0 0` output check karti hain, aur ek input me kai trips wale tests reset check karte hain.
- Ek input me 10^4 trips hain, ye check karne ke liye ki har trip ka kaam chhota hai.

Aam galtiyan:

- Sum ya `B` ko 32-bit `int` me rakhna.
- Window ko slide karne ki jagah restart karna.
- `B` ke against `>=` use karna, jisse barabar sums reject ho jaate hain.
- Length 0 wali windows ginna, jo `0 0` ko `0 n` bana deta hai.
- Alag counting loop me aakhri window chhod dena.
- Nayi trip ke liye `left` aur `s` reset karna bhool jaana.
- Har start try karna, jo O(n^2) hai.

Is chapter ke related problems: `halve-the-largest` (set B ka ek aur problem jahan 64-bit total zaroori hai) aur `budget-basket-queries` (ek budget aur sorted keematein, binary search se jawab).

Follow-ups:

- **Agar sizes 0 ho sakte hon to?** Window badhne par sum ab bhi kabhi kam nahi hota, to left end ab bhi monotone hai aur same code chalta hai. Bas barabar sum wali windows zyaada aam ho jaati hain.
- **Agar sizes negative ho sakte hon to?** Window method toot jaata hai: negative video jodne se chhote block ke fail hone ke baad lamba block phir fit ho sakta hai. Ek tareeka: prefix sums ke saath, `r` par khatam hone wale sabse lambe block ko sabse chhota `l` chahiye jisme `P[l] ≥ P[r + 1] - B`. Kyunki `P` ab sorted nahi, har `l` ke liye `P[0..l]` ka running maximum rakho, jo sorted hai, aur us par binary search karo. Ye O(n log n) hai.
- **Agar tumhe saare fit hisson ki ginti chahiye, kisi bhi length ke?** Har `right` ke liye `left` se `right` tak har `l` fit hota hai, to ek 64-bit counter me `right - left + 1` jodo. Total lagbhag 2 · 10^10 tak ja sakta hai, to use bhi 64 bits chahiye.
- **Agar tumhe kam se kam `B` sum wala sabse chhota hissa chahiye to?** Wahi 2 pointers: `a[right]` jodo, aur jab tak sum kam se kam `B` ho, length note karo aur `a[left]` hatao.

Is problem me live contest me penalty dilaane wali sabse sambhav galti 32-bit sum hai: samples pass hote hain, code sahi dikhta hai, aur bade sizes wala pehla test galat jawab deta hai.

**Jab saari values positive hon aur budget ek upper limit ho, to right end ko chalne do, left end ko sirf aage badhne do, aur sum 64 bits me rakho.**
