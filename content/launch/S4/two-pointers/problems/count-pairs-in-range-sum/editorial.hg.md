## Samasya

**`n` plot prices aur ek band `[L, R]` diya hai. Alag-alag plots ke pairs `i < j` gino jinka total price `a[i] + a[j]` kam se kam `L` aur zyada se zyada `R` ho. Ye `t` alag villages ke liye karo.**

```
Input:
1
5 6 9
4 1 7 3 5

Output:
5
```

Sort karne par prices `1 3 4 5 7` hain. Band ke andar wale pairs hain `1 + 5 = 6`, `1 + 7 = 8`, `3 + 4 = 7`, `3 + 5 = 8` aur `4 + 5 = 9`: 5 pairs. Dhyaan do ki `1 + 5` theek `L = 6` par baitha hai aur `4 + 5` theek `R = 9` par. Band ke dono sire count hote hain.

## Samasya samjho

Seedhe hal par mat koodo. Counting wala problem lagbhag sahi karna aasan hai, aur yahan "lagbhag sahi" ka matlab hai galat number, bina crash aur bina warning ke. To chalo statement ko dheere-dheere kholte hain.

- **Ek deal 2 alag plots ki hai.** 1 plot nahi, 3 nahi. Ek plot do baar nahi khareeda ja sakta, isliye pair `(i, i)` kabhi count nahi hota, chahe `2 · a[i]` band ke andar ho.
- **Order se fark nahi padta.** Plot 2 aur 5 wahi deal hai jo plot 5 aur 2. Har unordered pair ko hum ek baar ginte hain, yahi `i < j` kehta hai.
- **Barabar prices phir bhi alag plots hain.** 4 plots jo sab 5 rupaye ke hain, 6 alag deals banate hain, 1 nahi.
- **Band ke dono sire allowed hain.** Theek `L` ka total count hota hai, aur theek `R` ka bhi.
- **Hum count print karte hain, pairs nahi.** Ye bahut zaroori hai: kyunki hum kabhi indexes print nahi karte, hum prices ka order badalne ke liye azaad hain.
- **`t` villages hain.** Har ek ki apni list aur apna band hai, aur jawab aapas me nahi milte.

> **Note:** Interview me kuch bhi likhne se pehle ye sawaal zor se poochho: "Kya `(i, i)` allowed hai? Kya `(i, j)` wahi hai jo `(j, i)`? Kya band ke sire shaamil hain?" Har jawab count badal deta hai. Interviewer aksar inme se ek ko jaan-boojh kar dhundhla chhodta hai, ye dekhne ke liye ki tum poochhte ho ya nahi.

Idea pata hone se pehle program ka dhaancha ye hai:

```
read t
for each village:
    read n, L, R and a[1..n]
    count = number of pairs i < j with L <= a[i] + a[j] <= R
    print count
```

Abhi hume nahi pata ki `count` tez kaise nikaalein, par input, output aur uske aas-paas ka loop pata hai.

### Input ke baare me sawaal

- Kitne villages? **1 se 10^4 tak.**
- Ek village me kitne plots? **1 se 2 · 10^5 tak.** Village me sirf 1 plot bhi ho sakta hai, aur tab koi pair hi nahi.
- Saare villages ke plots milakar kitne? **Zyada se zyada 2 · 10^5.** Ye sabse zaroori limit hai. Bahut se chhote villages, ya 1 bahut bada village, par kul milakar kabhi 2 · 10^5 se zyada prices padhne nahi.
- Kya prices sorted hain? **Nahi.** Kisi bhi order me aate hain.
- Kya prices repeat ho sakte hain? **Haan.** Barabar prices alag plots hain.
- Ek price kitna bada? **1 se 2 · 10^9 tak.** Kabhi 0 nahi aur kabhi negative nahi.
- `L` aur `R` kitne bade? **1 se 4 · 10^9 tak,** `L ≤ R` ke saath. 2 prices ka sabse bada sum theek `4 · 10^9` hai, to band har pair ko dhak sakta hai.

> **Note:** Ye sawaal chhote lagte hain, par har jawab hal ko modta hai. "Koi negative price nahi" se sorted order par bina surprise ke soch sakenge. "n ka sum capped hai" tay karta hai ki kitna time milega. "Prices 2 · 10^9 tak" har variable ka type tay karta hai.

### Output ke baare me sawaal

- Kitni lines? **Theek `t`,** har village ki 1, input ke order me.
- Kya jawab 0 ho sakta hai? **Haan,** 1 plot wale village me ya jahan band ke andar koi pair nahi.
- Jawab kitna bada ho sakta hai? `n` plots wale village me `n · (n − 1) / 2` pairs hain. `n = 2 · 10^5` ke liye ye `19,999,900,000` hai, lagbhag `2 · 10^10`. **Ye 32-bit `int` me nahi aata,** jiski sabse badi value `2,147,483,647` hai.
- Ek sum kitna bada ho sakta hai? `2 · 10^9 + 2 · 10^9 = 4 · 10^9`. **Ye bhi `int` me nahi aata.** Akela har price fit hota hai (2 · 10^9, 2,147,483,647 se chhota hai), aur yahi is jaal ko chaalaak banata hai: prices `int` me padh sakte ho aur sirf jod tootta hai.

To plan hai: har jagah 64-bit. C++ me `long long`, Java me `long`. Python ke integers kabhi overflow nahi hote, aur JavaScript ke numbers lagbhag 9 · 10^15 tak exact hain, jo hamare sabse bade count se bahut upar hai.

Ab task pata hai. Chalo hal dhoondhte hain.

## Hal tak pahuncho

Pehle kuch villages haath se solve karte hain.

**Example 1:** prices `4 1 7 3 5`, band `[6, 9]` → `5`.

**Kyun ye example?** Ye Sample 1 hai. Isme 5 plots hain, yaani 10 pairs: kaagaz par likhne layak chhota, pattern dikhne layak bada. Kuch sums band se neeche hain, kuch upar, kuch andar, aur 2 theek sire par baithe hain. Prices unsorted aate hain, jaise asli input me.

**Example 2:** prices `5 5 5 5`, band `[10, 10]` → `6`.

**Kyun ye example?** Har price barabar hai aur band ek hi value ka hai. Ye check karta hai ki barabar prices alag pairs dete hain (6, yaani 4 me se 2 plots chunne ke tareeke) aur ki `L = R` wala band chalta hai.

**Example 3:** prices `5 6 1`, band `[10, 12]` → `1`.

**Kyun ye example?** Ye "same plot do baar" wala jaal hai. `5 + 5 = 10` aur `6 + 6 = 12` band ke andar hain, par dono me 1 plot do baar use hua hai. Sirf `5 + 6 = 11` asli deal hai. Jo hal plot ko khud ke saath pair karne deta hai wo 3 print karta hai.

**Example 4:** prices `2000000000 1500000000 1000000000`, band `[3000000000, 4000000000]` → `2`.

**Kyun ye example?** Sums 3.5 · 10^9, 3 · 10^9 aur 2.5 · 10^9 hain. Saare 3 `int` ki capacity se bade hain. `int` sums wala hal negative numbers dekhta hai aur galat pairs ginta hai.

Chalo index 0 se shuru karte hain aur Example 1 ko haath se, seedhe tareeke se karte hain: har pair, input order `4 1 7 3 5` me.

- `a[0] + a[1] = 4 + 1 = 5`; 5 < 6, bahar.
- `a[0] + a[2] = 4 + 7 = 11`; 11 > 9, bahar.
- `a[0] + a[3] = 4 + 3 = 7`; andar. Count 1.
- `a[0] + a[4] = 4 + 5 = 9`; 9 = R, andar. Count 2.
- `a[1] + a[2] = 1 + 7 = 8`; andar. Count 3.
- `a[1] + a[3] = 1 + 3 = 4`; bahar.
- `a[1] + a[4] = 1 + 5 = 6`; 6 = L, andar. Count 4.
- `a[2] + a[3] = 7 + 3 = 10`; bahar.
- `a[2] + a[4] = 7 + 5 = 12`; bahar.
- `a[3] + a[4] = 3 + 5 = 8`; andar. Count 5.

Jawab 5 hai. Ye haath wala run hi brute force hai: 2 loops, `i` 0 se aur `j` `i + 1` se, to har pair ek baar check hota hai aur koi plot khud se pair nahi hota.

**Example 5:** 1 plot jiska price 7 hai, band `[1, 100]` → `0`.

**Kyun ye example?** Ye "koi jawab nahi" wala case hai. Band chauda hai, par pair karne ko kuch nahi. Program ko phir bhi ek line, `0`, print karni hai, aur village ke aage nahi padhna, na hi indexes ki khaali range par crash karna.

Ab tak ke observations:

- **Sirf prices ka multiset maayne rakhta hai.** Jawab is par nirbhar nahi ki price list me kahan khada hai. Prices sort karein to band ke andar wale pairs ki ginti wahi rehti hai, kyunki sorting sirf plots ke naam badalti hai.
- **Band ke 2 sire hain, aur yahi ise mushkil banata hai.** Pair bahut chhota hokar bhi fail ho sakta hai aur bahut bada hokar bhi.
- **"Zyada se zyada x" ek monotone sawaal hai.** Agar kisi pair ka sum ≤ x hai, to kisi bhi price ko chhota karne par wo ≤ x hi rehta hai. Aise sawaal sorted data aur 2 pointers ache se sambhalte hain.
- **Jawab bahut bada ho sakta hai.** Tez hona hai to pairs ko thok me ginna hoga, ek-ek karke kabhi nahi.

### Brute force

Jo haath se kiya, wahi likh do.

```
count = 0
for i = 0 .. n - 1:
    for j = i + 1 .. n - 1:
        if L <= a[i] + a[j] <= R:
            count += 1
```

Ye saaf taur par sahi hai. `j` `i + 1` se shuru hota hai, to har unordered pair theek ek baar dikhta hai aur `(i, i)` kabhi nahi. Test dono siron par `<=` use karta hai. Sum 64-bit hona chahiye.

Ye kitna slow hai? `n` plots ke ek village me `n · (n − 1) / 2` checks lagte hain. `n` ka sum `2 · 10^5` par capped hai, par koi nahi rokta ki poora budget 1 hi village me ho. Tab brute force lagbhag `2 · 10^10` checks karta hai. Lagbhag 10^9 simple steps per second par ye 20 second ya zyada hai, 1 second ki limit ke saamne. Hamari judge machine par C++ brute force sabse bade tests par das-das second leta hai.

> **Note:** "Saare test cases par n ka sum zyada se zyada 2 · 10^5" quadratic hal ko **nahi** bachata. Ye us hal ko bachata hai jo har element par tez hai, taaki use poore arrays par 10^4 baar na chalna pade. Ye kuch nahi kehta ki 1 village kitna bada ho sakta hai. Hamesha worst case ke liye plan karo: 1 test case jo poora budget le leta hai.

Brute force phir bhi kaam ka hai. Chhote inputs par ye wo checker hai jis par hum bharosa karte hain, aur ye problem ka asli matlab dikhata hai.

### Optimal

O(n^2) se behtar kya ho sakta hai? Complexity ke dabbe: O(n log n) ka matlab aksar sorting (ya heap, ya `n` baar binary search); O(n) ka matlab 1 pass, har kadam O(1). Pehla observation kehta hai sorting allowed hai. To chalo sort karke dekhte hain ki order hume kya deta hai.

**Pehle ek galat raasta.** Abhi humne "kya koi pair hai jiska sum theek K hai?" ke liye opposite-end pointers seekhe. To poore band ke liye 1 walk aazmaate hain: `l` sabse saste plot par, `r` sabse mehenge par. Agar `a[l] + a[r] < L`, sum bahut chhota hai, `l` ko right le jao. Agar `a[l] + a[r] > R`, sum bahut bada hai, `r` ko left le jao. Agar band ke andar hai, to gino... aur phir kya? 1 gino aur kaunsa pointer hilao?

Example 1 par aazmao, sorted `1 3 4 5 7`, band `[6, 9]`:

- `1 + 7 = 8`, andar. Count 1. Maan lo `l` hilaya.
- `3 + 7 = 10`, bahut bada. `r` hilao.
- `3 + 5 = 8`, andar. Count 2. `l` hilao.
- `4 + 5 = 9`, andar. Count 3. `l` hilao. Ab `l = r`, ruko.

Ye 3 print karta hai. **Lekin ye galat jawab hai!** Jawab 5 hai. Isne `1 + 5 = 6` aur `3 + 4 = 7` chhod diye. Jab `1 + 7` band ke andar tha, tab `1 + 5` aur `1 + 4` bhi andar ho sakte the, aur `l` hilaane ne unhe phenk diya. `r` hilaate to doosri taraf ke `3 + 7` jaise pairs phenk dete. Jab pair band ke andar girta hai, to koi bhi pointer hilaana safe nahi: `l` wale plot ke band me kai partners ho sakte hain, aur `r` wale ke bhi.

**Seekh: 2 pointers kisi plot ko tabhi phenk sakte hain jab wo bache hue har partner ke liye bekaar ho. Band me "bahut chhota" aur "bahut bada" ulti dishaon me kheenchte hain, isliye band ko 1 sire wale sawaalon me badlo.**

**Kadam 1: band ko todo.** Maan lo `count(x)` un pairs `i < j` ki ginti hai jinka `a[i] + a[j] ≤ x`. Har pair jiska sum ≤ R hai, ya to uska sum ≤ L − 1 hai ya L se R tak, dono kabhi nahi. To

```
pairs with L <= sum <= R  =  count(R) - count(L - 1)
```

Ye isliye chalta hai kyunki saare sums poore numbers hain: "sum ≥ L" wahi hai jo "sum ≤ L − 1 nahi". Ye prefix sums wala `pre[r] - pre[l - 1]` jaisa hi trick hai, aur `- 1` bhi usi wajah se hai: hume band se strictly neeche wala hatana hai, uske neeche wale sire wala nahi.

Example 1 par jaancho: sums `4 5 6 7 8 8 9 10 11 12` hain. `count(9) = 7` (4 se 9 tak), `count(5) = 2` (4 aur 5). `7 − 2 = 5`. Sahi.

**Kadam 2: 2 pointers se count(x).** `a` sort karo. `l = 0` (sabse sasta) aur `r = n − 1` (sabse mehenga) rakho. `a[l] + a[r]` dekho.

- **Agar `a[l] + a[r] ≤ x`:** plot `l` `r` ke saath fit hota hai. Par `l + 1` se `r` tak har plot ka price zyada se zyada `a[r]` hai, to `l` un sab ke saath bhi fit hota hai. Ye 1 kadam me `r − l` pairs hain: `(l, l + 1), (l, l + 2), ..., (l, r)`. Count me `r − l` jodo. Ab plot `l` apne har bache partner (right me jo abhi tak phenka nahi gaya) ke saath pair ho chuka, to `l` ko right le jao.
- **Agar `a[l] + a[r] > x`:** plot `r` bache hue sabse saste plot `a[l]` ke saath bhi bahut mehenga hai. Baaki har bacha plot kam se kam `a[l]` ka hai, to `r` sab ke saath bahut mehenga hai. Uska koi partner nahi. `r` ko left le jao.
- **Jab `l == r` ho, ruko.** Tab sirf 1 plot bacha hai, aur plot khud se pair nahi ho sakta.

Har kadam 1 pointer ko 1 hilaata hai, to zyada se zyada `n − 1` kadam. Sorting ke baad `count(x)` O(n) hai.

Chalo `1 3 4 5 7` par `count(9)` chalate hain:

| step | l | r | a[l] + a[r] | ≤ 9? | action | cnt |
|---|---|---|---|---|---|---|
| 1 | 0 | 4 | 1 + 7 = 8 | haan | 4 − 0 = 4 jodo, l = 1 | 4 |
| 2 | 1 | 4 | 3 + 7 = 10 | nahi | r = 3 | 4 |
| 3 | 1 | 3 | 3 + 5 = 8 | haan | 3 − 1 = 2 jodo, l = 2 | 6 |
| 4 | 2 | 3 | 4 + 5 = 9 | haan | 3 − 2 = 1 jodo, l = 3 | 7 |

Ab `l = r = 3`, ruko. `count(9) = 7`. Step 1 me 4 pairs `1+3, 1+4, 1+5, 1+7` ek saath gine gaye, aur humne unhe alag-alag kabhi nahi dekha.

**Ek tasveer jo madad karti hai.** Ek table banao jisme sorted prices upar aur side me hon, aur sirf diagonal ke upar wale cells dekho, `i < j`: yahi pairs hain. Cell bharo agar uska sum ≤ x hai. Kyunki prices right aur neeche ki taraf badhte hain, har row ke bhare cells ek block banate hain jo diagonal ke theek baad shuru hota hai, aur neeche jaate hue blocks chhote hote jaate hain (kabhi lambe nahi). Bhara hua hissa ek seedhi hai. `1 3 4 5 7` aur `x = 9` ke liye:

| | 1 | 3 | 4 | 5 | 7 |
|---|---|---|---|---|---|
| **1** | | ✓ | ✓ | ✓ | ✓ |
| **3** | | | ✓ | ✓ | ✗ |
| **4** | | | | ✓ | ✗ |
| **5** | | | | | ✗ |

Row `1` me 4 bhare cells hain, row `3` me 2, row `4` me 1: kul 7. 2 pointers is seedhi ke kinaare par chalte hain. "`r − l` jodo, `l` ko ek row neeche le jao" poora row block ek saath le leta hai. "`r` ko left le jao" us column ko laangh jaata hai jo is row se neeche khaali hai. Walk ko seedhi ke andar kabhi dekhna nahi padta, isliye ye O(n) hai jabki table me lagbhag `n^2 / 2` cells hain.

Aur `count(5)`:

| step | l | r | a[l] + a[r] | ≤ 5? | action | cnt |
|---|---|---|---|---|---|---|
| 1 | 0 | 4 | 1 + 7 = 8 | nahi | r = 3 | 0 |
| 2 | 0 | 3 | 1 + 5 = 6 | nahi | r = 2 | 0 |
| 3 | 0 | 2 | 1 + 4 = 5 | haan | 2 − 0 = 2 jodo, l = 1 | 2 |
| 4 | 1 | 2 | 3 + 4 = 7 | nahi | r = 1 | 2 |

`count(5) = 2`, aur jawab `7 − 2 = 5`. Haath wale run se match karta hai.

**Koi pair kyun nahi chhoota.** Ye hissa samajhna hai, sirf bharosa nahi karna. Ye invariant rakho: kisi bhi pal, har wo pair jiska kam se kam 1 plot window `[l, r]` ke bahar hai, pehle hi tay ho chuka hai: gina gaya agar uska sum ≤ x hai, nahi gina gaya warna, aur theek ek baar gina gaya. Shuru me window sab kuch hai, kuch tay nahi, to invariant sach hai. Ab 2 moves dekho.

- Jab hum `l` ko right le jaate hain, plot `l` window se bahar jaata hai. Window ke andar ke plots ke saath uske pairs, `(l, l + 1) ... (l, r)`, sab ka sum ≤ `a[l] + a[r]` ≤ x hai, aur humne abhi un sab `r − l` ko gina. Window ke bahar ke plots ke saath uske pairs pehle tay ho chuke the. To plot `l` ka har pair ab tay hai.
- Jab hum `r` ko left le jaate hain, plot `r` window se bahar jaata hai. Window ke andar ke plots ke saath uske pairs, `(l, r) ... (r − 1, r)`, sab ka sum ≥ `a[l] + a[r]` > x hai, to unme se koi count nahi hota, aur hum kuch nahi jodte. Phir sahi.

Jab window me 1 plot bacha, har pair ka ek plot bahar hai, to har pair tay hai. Yahi poora proof hai. Dekho sorting kahan use hui: "window ke andar har plot ka price `a[l]` aur `a[r]` ke beech hai". Sorting ke bina koi bhi move safe nahi hota.

**Barabar prices.** Kya repeats kuch todte hain? Example 2 chalao, `5 5 5 5`, band `[10, 10]`. `count(10)`: `5 + 5 = 10 ≤ 10`, 3 jodo (l = 0, r = 3), phir 2 jodo, phir 1 jodo: 6. `count(9)`: `5 + 5 = 10 > 9`, `r` ko 3 baar phenko: 0. Jawab 6. Pointers "same ya alag" tay karne ke liye plots ko price se compare nahi karte; wo positions compare karte hain, to 4 barabar prices 4 plots hain, jaisa statement chahta hai.

**Plot khud ke saath nahi.** Loop `while l < r` chalta hai, aur joda gaya count `r − l` hai, yaani `l` ke strictly right wale plots. Example 3 me, sorted `1 5 6`, band `[10, 12]`: `count(12)`: `1 + 6 = 7 ≤ 12`, 2 jodo, `l = 1`; `5 + 6 = 11 ≤ 12`, 1 jodo, `l = 2 = r`, ruko: 3. `count(9)`: `1 + 6 = 7 ≤ 9`, 2 jodo, `l = 1`; `5 + 6 = 11 > 9`, `r = 1`, ruko: 2. Jawab `3 − 2 = 1`. Nakli pairs `5 + 5` aur `6 + 6` kabhi aate hi nahi.

**Bade numbers.** Example 4, sorted `1000000000 1500000000 2000000000`, band `[3000000000, 4000000000]`. `count(4000000000)`: `1000000000 + 2000000000 = 3000000000 ≤ 4000000000`, 2 jodo, `l = 1`; `1500000000 + 2000000000 = 3500000000`, fit, 1 jodo: 3. `count(2999999999)`: `3000000000` bahut bada, `r = 1`; `1000000000 + 1500000000 = 2500000000` fit, 1 jodo, `l = 1 = r`: 1. Jawab `3 − 1 = 2`. Yahan har sum `2,147,483,647` se upar hai. 64-bit sums ke saath walk bilkul wahi hai jo chhote numbers ke saath; numbers ka size type badalta hai, idea nahi.

**Proof ki bhasha me single walk kyun fail hua.** Hamare invariant ko chahiye ki har move 1 plot ko poora nipta de: jab wo bahar jaaye, window ke andar ke uske saare pairs tay hon. 1 sire ke saath, fit hone wala sum `l` ke saare pairs tay karta hai (sab fit hote hain) aur fail hone wala sum `r` ke saare pairs tay karta hai (koi fit nahi hota). 2 siron ke saath, band ke andar wala sum kuch tay nahi karta: `l` sasti `r` ke saath `L` se neeche gir sakta hai, aur `r` mehengi `l` ke saath `R` se upar ja sakta hai. Koi move safe nahi, aur galat raasta theek isi se takraya.

**Doosra galat raasta: count(L).** `count(R) − count(L)` likhne ka mann karta hai, kyunki band "L se R tak" hai. Example 1 par ye `count(9) − count(6) = 7 − 3 = 4` hai. **Lekin ye galat jawab hai!** `count(6)` me pair `1 + 5 = 6` shaamil hai, jo theek `L` par baitha hai aur jawab ka hissa hai. Use ghataane se wo hat jaata hai. **Seekh: inclusive band ka neeche wala sira rakhna hai to usse strictly neeche ka sab ghatao, jo poore numbers ke liye `count(L − 1)` hai.**

> **Note:** Yahi `- 1` kai jagah aata hai: range sum ke liye `pre[r] - pre[l - 1]`, "[L, R] me numbers" ke liye `upto(R) - upto(L - 1)`, "band me sum wale subarrays" ke liye `atMost(R) - atMost(L - 1)`. Jab band dikhe, pehle "zyada se zyada R minus zyada se zyada L − 1" socho, aur `- 1` ko us sum par jaancho jo theek `L` par baitha ho.

**Kai villages.** Har village alag se sort aur gina jaata hai. Village ke saare variables, `l`, `r`, count, array, naye sire se shuru hote hain. `n` plots wale village ka kharcha sort ke liye O(n log n) aur 2 counts ke liye O(n) hai. Saare villages par total O(N log N) hai, jahan `N ≤ 2 · 10^5` `n` ka sum hai. Ye kuch million steps hain.

Code me iska matlab hai ki counting function current village ka array leta hai aur kuch global nahi. Agar speed ke liye 1 bada global array rakhte ho, to bhi is village ke liye sirf uske pehle `n` cells use karo aur `r = n − 1` is village ke `n` se rakho, array ke size se nahi. Village loop ke bahar declare kiya gaya count variable jo kabhi reset nahi hota, pehle village ka sahi jawab deta hai aur uske baad badhta hua bakwaas; 3 villages wale samples ise pakadte hain.

**Ginne ka ek aur tareeka, aur uska jaal.** Sort ke baad binary search se bhi gin sakte ho: har plot `i` ke liye, `L − a[i] ≤ a[j] ≤ R − a[i]` wale partners `j > i` sorted array ka 1 block banate hain, jo 2 binary searches se milta hai. Ye bhi O(n log n) hai, aur sahi, jab tak sirf `j > i` me dhoondho. Agar poore array me dhoondho, to har pair do baar milta hai, har sire se ek baar, aur plot khud ko bhi dhoondh sakta hai. Self pair hata kar aur aakhir me aadha karke ise theek kiya ja sakta hai, par inme se koi bhi bhoolna ek purani galti hai. 2 pointer count dono sawaalon se bach jaata hai kyunki `r − l` hamesha sirf `l` ke right wale plots ginta hai.

**Complexity ke dabbe, phir se.** Kya O(n log n) se behtar ho sakta hai? 2 counts pehle hi O(n) hain. Sort bottleneck hai. Sorted order ke bina "`l` aur `r` ke beech sab kuch `a[l]` aur `a[r]` ke beech hai" nahi milta, to pointer moves safe nahi. `2 · 10^9` tak ke prices ke saath counting sort bhi mumkin nahi. Hamari limits ke liye O(N log N) tez hai: sort ke liye lagbhag `2 · 10^5 · 18 ≈ 3.6 · 10^6` comparisons.

## Code likho

Agar upar ki 2 tables samajh aa gayin, to code chhota hai. Pehle sanity checks:

- Kya counting se pehle array sorted hai?
- Kya `count(x)` `l = 0` aur `r = n − 1` se shuru hota hai, aur `while l < r` chalta hai, `l <= r` nahi?
- Jab sum fit ho, kya wo `r − l` jodta hai (`r − l + 1` nahi, 1 nahi) aur phir `l` hilaata hai?
- Jab sum bahut bada ho, kya wo sirf `r` hilaata hai, aur kuch nahi jodta?
- Kya jawab `count(R) − count(L − 1)` hai, `L − 1` ke saath?
- Kya prices, sum `a[l] + a[r]`, `L`, `R` aur count sab 64-bit hain?
- Kya har village naye array aur naye count se shuru hota hai?
- Kya `n = 1` wala village theek hai? (`l = 0`, `r = 0`, loop kabhi nahi chalta, dono counts 0.)

**C++.**

```cpp
long long count_upto(const vector<long long>& a, long long x) {
    int l = 0, r = (int)a.size() - 1;
    long long cnt = 0;
    while (l < r) {
        if (a[l] + a[r] <= x) {
            cnt += r - l;
            l++;
        } else {
            r--;
        }
    }
    return cnt;
}

// for each village:
sort(a.begin(), a.end());
long long ans = count_upto(a, R) - count_upto(a, L - 1);
```

`a` ek `vector<long long>` hai, to `a[l] + a[r]` 64-bit sum hai aur wrap nahi ho sakta. `l` aur `r` `int` indexes hain, jo theek hai kyunki `n ≤ 2 · 10^5`. Dhyaan do `r` `(int)a.size() - 1` se shuru hota hai: `size_t` index ke saath khaali vector ka `a.size() - 1` ek bahut bade number par wrap ho jaata. Hamara `n` kam se kam 1 hai, par `int` me cast achhi aadat hai.

**Java.**

```java
static long countUpto(long[] a, long x) {
    int l = 0, r = a.length - 1;
    long cnt = 0;
    while (l < r) {
        if (a[l] + a[r] <= x) {
            cnt += r - l;
            l++;
        } else {
            r--;
        }
    }
    return cnt;
}

// for each village:
Arrays.sort(a);
long ans = countUpto(a, R) - countUpto(a, L - 1);
```

Prices ek `long[]` me padhe jaate hain. Yahi zaroori line hai. Har price `int` me fit hota hai, to `int[]` theek lagta hai, par tab `a[l] + a[r]` `int` me nikalta hai aur `2 · 10^9` ke paas wale 2 prices ke liye wrap ho jaata hai: `2000000000 + 2000000000` ban jaata hai `-294967296`, jo har `x` ke liye "≤ x" hai. `long x` se compare bahut der se hota hai; nuksaan jod me ho chuka hota hai. `Arrays.sort` se `long[]` sort karna bhi hamare kaam ke liye theek hai.

**Brute force ke saath test karo.** Tez code par bharosa karne se pehle ek chhota loop likho: kuch villages wala random input banao jisme 8 tak plots aur 10 tak prices hon, dono programs chalao, compare karo, kuch hazaar baar dohrao, aur pehle farak par ruko. Chhote prices se barabar prices aur theek `L` aur `R` par baithe sums bahut aam ho jaate hain, to `count(L)` wali chook, self pair aur "`r − l` ki jagah 1 ginna" wali chook, sab kuch hi koshishon me dikh jaate hain, aise input par jo haath se jaanchne layak chhota ho. Aisa loop jo nahi pakdega wo overflow hai: 10 tak ke prices ke saath har sum chhota hai. Overflow ke liye `2 · 10^9` ke paas prices wala test jaan-boojh kar banana padta hai, isliye hamare hidden tests me aise kai hain.

**Input aur output ke baare me.** Sabse bade tests me lagbhag 900 KB input hai. C++ `ios::sync_with_stdio(false)` aur `cin.tie(nullptr)` use karta hai, Java chhoti `In` class (`StringTokenizer` ke saath ek `BufferedReader`), aur dono `t` jawab 1 string me jama karke ek baar print karte hain. `t = 10^4` villages ke saath `endl` se har baar 1 line print karna bekaar me 10^4 baar flush karega.

[[code-tabs]]

C++ aur Java code kadam-kadam match karte hain: village padho, sort karo, counting function ko 2 baar bulao, 1 ghatao. C version `qsort` se sort karta hai, aur uska comparator `x - y` ki jagah `(x > y) - (x < y)` lautata hai. Ye style nahi hai: 2 `long long` values ka `x - y` us `int` me nahi aata jo comparator lautata hai, to sign galat aa sakta hai. JavaScript version prices `Float64Array` me rakhta hai; uska `sort()` numeric hai (plain array ka `sort()` numbers ko strings ki tarah compare karta, aur `"10" < "9"`). Har sum zyada se zyada `4 · 10^9` aur har count lagbhag `2 · 10^10` tak hai, dono `2^53` se bahut neeche, to plain numbers exact rehte hain.

> **Note:** Dekho counting function kitna chhota hai: 10 lines. Asli kaam usse pehle ke 2 faisle the: band ko 2 ek-taraf counts me todna, aur saabit karna ki har pointer move us plot ko phenkta hai jiske paas dene ko kuch nahi bacha.

## Jaancho aur seekho

Chalo code ko Sample 1 par chalate hain. Prices `1 3 4 5 7` me sort hote hain, phir `count(9)` aur `count(5)` apne pointers chalate hain, aur jawab dono ka farak hai.

[[visual:plots-band-dry-run]]

`count(9)` `1` ke saath ek saath 4 pairs leta hai, `7` phenkta hai, `3` ke saath 2 pairs aur `4` ke saath 1 pair leta hai: 7. `count(5)` `7` aur `5` phenkta hai, `1` ke saath 2 pairs leta hai, `4` phenkta hai: 2. Jawab `7 − 2 = 5`.

**Time complexity:** har village ke liye sort ka O(n log n), plus 2 counts me se har ek ka O(n). Saare villages par O(N log N), jahan `N ≤ 2 · 10^5` `n` ka sum hai. Ye kuch million simple steps hain, jabki 1 bade village par brute force ke lagbhag `2 · 10^10`.

**Space complexity:** current village ke sorted prices ke liye O(n). Ginti ke liye khud sirf 3 variables chahiye.

Dilchasp observations:

- **Ginti hume order bhoolne deti hai.** Kyunki output ek number hai, indexes ki list nahi, sorting muft hai. Agar sawaal "kaunse pairs" poochhta, to prices ke saath asli positions bhi rakhni padtin.
- **2 pointers thok me ginte hain.** Ek comparison ek saath `r − l` pairs ka hisaab deta hai. Isi tarah O(n) walk `2 · 10^10` tak pairs gin leta hai: wo unhe ek-ek karke kabhi chhoota nahi.
- **Band 2 ek-taraf sawaal hai.** "Zyada se zyada R minus zyada se zyada L − 1" ek mushkil 2-taraf shart ko 2 aasan monotone sharton me badal deta hai. Yahi todna range sums, subarrays aur interval me numbers ginne me bhi chalta hai.
- **Invariant hi proof hai.** "`[l, r]` ke bahar plot wala har pair pehle se tay hai" dono moves, rukne ka niyam, aur self pair kabhi kyun nahi aata, sab samjhaata hai.
- **Capped `n` ka sum total ko seemit karta hai, 1 test ko nahi.** Har village par O(n^2) worst case me ab bhi O(N^2) hai.

Humne ise kaise test kiya:

- Brute force ne har chhota test jaancha, jisme ek input me random sizes ke kai villages bhi hain.
- 2 asli pair sums se bane bands ek pair ko theek `L` aur `R` par rakhte hain, jo `count(L)` ko pakadta hai.
- Kisi plot ke `2 · a[i]` ke aas-paas ke bands plot ko khud ke saath ginna pakadte hain.
- Ek-price aur kam-price wale villages (sab 5, sab 2 · 10^9, 5 alag prices dohraaye hue) barabar prices jaanchte hain.
- 1.5 · 10^9 aur 2 · 10^9 ke beech ke prices, aur band `[1, 4 · 10^9]`, lagbhag har sum ko `2^31 − 1` se paar le jaate hain, jo `int` sums pakadta hai.
- 2 · 10^5 plots ka village jahan har pair count hota hai, uska jawab 19,999,900,000 hai, jo `int` count pakadta hai.
- 2 · 10^5 tak plots wale villages O(n^2) brute force pakadte hain; 1 input me 10^4 villages jaanchte hain ki har village naye sire se shuru ho.

Aam galtiyan:

- `count(L − 1)` ki jagah `count(L)` ghatana: `L` ke barabar wale sums gaayab.
- `while l <= r` chalana ya `r − l + 1` jodna: har plot khud se pair ho sakta hai.
- Har plot ke liye poore array me partners ginna, jo har pair do baar ginta hai.
- Sum fit hone par pointer 1 hilaana aur 1 jodna, `r − l` jodne ki jagah: ye kam ginta hai.
- Java ya C++ me `int` sum ke saath `int` prices, ya `int` count.
- Sort bhool jaana, to pointer moves ka koi aadhaar nahi.
- Java me `L` aur `R` `nextInt` se padhna: `4 · 10^9` tak ki values `int` me parse nahi hotin.

Is chapter ke related problems: `budget-pair-count-sorted` (budget tak ke sum wale pairs, akela ek-taraf count), `pair-difference-count` (diye gaye farak wale pairs, jahan dono pointers ek hi disha me chalte hain), `count-triplets-below` (1 element fix karo aur baaki par yahi count chalao) aur `three-shops-closest-prices` (3 sorted lists par 3 pointers).

Interview follow-ups:

- **Theek K sum wale pairs gino?** Ye `count(K) − count(K − 1)` hai, wahi code 1 chaudai ke band ke saath. Counts ka hash map bhi bina sort ke O(n) me chalta hai.
- **L aur R ke strictly beech sum wale pairs gino?** Sire khiskao: `count(R − 1) − count(L)`.
- **`i < j < k` triplets gino jinka sum zyada se zyada x ho?** Sabse chhota index `i` fix karo, phir uske right wale hisse par `x − a[i]` ke saath `count` chalao. Ye O(n^2) hai, jo kuch hazaar tak ke `n` ke liye theek hai.
- **K-va sabse chhota pair sum dhoondho?** Value `s` par binary search karo, aur "kitne pair sums ≤ s hain?" poochhne ke liye `count(s)` use karo. Sabse chhota `s` jiske liye `count(s) ≥ k`, wahi jawab hai. Sort ke baad ye O(n log(max sum)) leta hai.
- **Agar prices negative ho sakte hon?** Sorting aur 2 moves phir bhi chalte hain, kyunki argument sirf "`l` aur `r` ke beech sab kuch `a[l]` aur `a[r]` ke beech hai" use karta hai. Sirf `L` aur `R` ki limits badalti hain.
- **Agar 2 plots 2 alag lists se aane chahiye, maan lo 1 village A se aur 1 village B se?** Dono sort karo. "Zyada se zyada x" ke liye `i` ko A ki shuruaat par aur `j` ko B ke ant par rakho. Agar `A[i] + B[j] ≤ x`, to `A[i]` `B[0..j]` ke saath fit hai: `j + 1` jodo aur `i` hilao. Warna `j` ko left le jao. Yahan self pair ho hi nahi sakta, to count `j + 1` hai, `j − i` nahi.
- **Agar plots har baar 1 karke aayein aur har ek ke baad jawab dena ho?** Tab ek baar sort karna mumkin nahi. Compressed prices par balanced search tree ya Fenwick tree har plot ke liye O(log n) me bata deta hai "kitne pehle ke prices `[L − v, R − v]` me hain".

**Revision card:** sort; `count(x)`: `l = 0`, `r = n − 1`, jab tak `l < r`: agar `a[l] + a[r] ≤ x`, `r − l` jodo aur `l` hilao, warna `r` hilao; jawab `count(R) − count(L − 1)`; O(n log n); 64-bit prices, sums aur counts.

**Jab shart ke 2 sire hon, use 2 sharton me todo jinka har ek ka 1 sira ho; sorted data par ek-taraf ginti theek wahi hai jo 2 pointers sabse achha karte hain.**
