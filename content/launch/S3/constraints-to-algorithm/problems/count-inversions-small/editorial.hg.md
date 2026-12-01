## Samasya

**`n` passengers ek line me khade hain, aage se peeche tak token numbers `a_1, …, a_n` ke saath. Positions ke aise pairs i < j gino jahan aage wale ke paas strictly bada number ho: a_i > a_j.**

```
Input:
5
4 2 5 1 3

Output:
6
```

Token 4 2, 1 aur 3 se aage khada hai, jo sab chhote hain: 3 pairs. Token 2 1 se aage hai: 1 pair. Token 5 1 aur 3 se aage hai: 2 pairs. Peeche ke tokens 1 aur 3 kuch nahi jodte. Kul 3 + 1 + 2 = 6 pairs ulte kram me hain.

## Samasya samjho

Turant hal par mat koodo. Ye chapter pehle limits padhne ke baare me hai, to wahin se shuru karte hain.

> **Note:** Interview me ye samasya aksar ye dekhne ke liye poochhi jaati hai ki tum clever method ki taraf bhaagte ho ya nahi. Pehle limit bolo: "n zyada se zyada 3000 hai, to saare pairs lagbhag 4.5 · 10^6 checks hain." Phir tez method ko follow-up ki tarah do, pehle jawab ki tarah nahi.

Statement ko tod kar dekho:

- **Positions ka pair i < j.** Hum 2 alag logon ko dekhte hain, position i wala position j wale se aage. Logon ka har pair ek baar dekha jaata hai.
- **a_i > a_j, strictly.** Aage wale ka number bada hai. Agar dono ke paas same number hai, to pair ulte kram me **nahi** hai. Families token numbers share karti hain, to barabar numbers aate hain.
- **Line ka kram maayne rakhta hai.** Agar chhota number aage hai, to pair theek hai. 2 logon ko swap karne se jawab badal sakta hai.

Aise pairs ko aksar **inversions** kehte hain. Ginti batati hai ki line sorted hone se kitni door hai. Sorted line me 0 hote hain. Bilkul ulti line me sabse zyada.

Hal pata nahi, par dhaancha pata hai:

```
out_of_order(a) -> number of (i, j) with i < j and a[i] > a[j]
```

### Input ke sawaal

- Kitne log? **1 se 3000 tak.** 1 insaan ke saath koi pair nahi.
- Token kitna bada? **1 se 10^9 tak.** Ye 32-bit `int` me aata hai.
- Kya tokens repeat ho sakte hain? **Haan.** Yahi asli jaal hai.

### Output ke sawaal

- Sabse chhota jawab kya hai? **0**, sorted line ya barabar tokens ki line ke liye.
- Sabse bada kya hai? Jab har pair ulta ho, jawab pairs ki ginti hai, n · (n − 1) / 2. n = 3000 par ye 3000 · 2999 / 2 = 4,498,500 hai. Ye `int` me aata hai, par reference `long long` aur `long` leta hai, ek aadat jisme kuch kharch nahi.

## Hal tak pahuncho

Chalo kuch lines haath se karte hain.

**Example 1:** `4 2 5 1 3` → 6.

**Kyun ye example?** Ye sample hai, bina barabar numbers ke. Humne ise upar insaan by insaan gina: har insaan ke liye uske peeche ke chhote numbers gino.

**Example 2:** `7 7 3 7` → 2.

**Kyun ye example?** Isme barabar numbers hain. Aage ke dono, yani 2 7s 3 se aage hain, to 2 pairs. Pairs (7, 7) barabar hain aur nahi ginte. 3 aakhri 7 se aage hai, jo sahi kram hai. Barabar wale ginne wala solution yahan 5 deta hai.

**Example 3:** `10 8 6 2` → 6.

**Kyun ye example?** Line bilkul ulte kram me hai, to 4 · 3 / 2 = 6 pairs me se har ek ulta hai. 4 logon ke liye ye sabse bada jawab hai.

**Example 4:** `5 5 5 5` → 0.

**Kyun ye example?** Har pair barabar hai. Jawab 0 hai, sorted line jaisa hi. Strict `>` yahan sabse zyada maayne rakhta hai.

Observations:

- Har insaan ke liye hum ginte hain ki uske **peeche** kitne logon ke paas **chhota** number hai. Jawab un ginatiyon ka jod hai.
- Barabar wale kabhi nahi ginte.
- Jawab zyada se zyada n · (n − 1) / 2 hai, pairs ki ginti.

Example 1 ke liye pehla observation table ki tarah:

```
position  token  smaller tokens behind   count
0         4      2, 1, 3                 3
1         2      1                       1
2         5      1, 3                    2
3         1      -                       0
4         3      -                       0
total                                    6
```

Har row line me sirf peeche dekhti hai, peeche khade logon ko. To koi pair do baar nahi gina jaata: pair (4, 1) 4 ki row me gina jaata hai, aur 1 ki row me kabhi nahi.

### Brute force

Seedha tareeka: har pair check karo.

```
total = 0
for i from 0 to n - 1:
    for j from i + 1 to n - 1:
        if a[i] > a[j]:
            total = total + 1
print total
```

Inner loop `i + 1` se shuru hota hai. To j hamesha i ke peeche hai, aur har pair ek baar check hota hai.

Ab is chapter ka sawaal: kya ye kaafi tez hai? Steps gino. i = 0 par inner loop n − 1 baar chalta hai, i = 1 par n − 2 baar, aur aise hi 0 tak. Kul (n − 1) + (n − 2) + … + 1 + 0 = n · (n − 1) / 2. n = 3000 par ye 4,498,500 checks hain, lagbhag 4.5 · 10^6.

Lesson ki table dekho: "n 5000 tak → O(n^2), har pair check karo". Hamara n 3000 hai, usi row ke andar. 4.5 · 10^6 un 10^8 simple steps ka lagbhag 1/20 hai jo computer lagbhag 1 second me karta hai. To **pair loop ek accepted solution hai**. Hamari machine par C++ version kuch milliseconds me chalta hai, aur Python version bhi ek second se kaafi kam leta hai.

Kitni jagah bachi hai? Chalo dimaag me limit badhate hain. n = 10^4 par loop lagbhag 5 · 10^7 checks karta. C++ aur Java use phir bhi ek second se kaafi kam me pass karte hain. Python ko lagbhag 3 seconds ya zyada chahiye honge, theek apni limit par, kyunki har Python step machine step se bahut dheema hai. To table ki row "n 5000 tak" har language ke liye safe kinara hai, aur n = 3000 uske safely andar hai. Isiliye Python ki time limit 3 guna badi hai: setter har language me wahi O(n^2) method expect karta hai, alag nahi.

> **Note:** n = 3000 setter ka jaan boojh kar chuna hua number hai. Ye itna bada hai ki O(n^3) fail hota (2.7 · 10^10 steps), par itna chhota ki O(n^2) pass ho. Jab aisi limit dekho, setter keh raha hai: "pairs theek hain, triples nahi".

Ab 2 lalchaane wale galat mod. Dono sirf 1 character ya 1 number badalte hain, aur dono galat jawab dete hain.

**Galat mod 1: barabar wale ginna.** Tum `a[i] >= a[j]` likh sakte ho, shayad aadat se, ya kyunki "aage wala chhota nahi hai" sahi lagta hai. **Lekin ye galat jawab deta hai!** Example 2, `7 7 3 7`, par ye ye pairs ginta hai:

```
(0,1): 7 >= 7  yes   <- a tie, wrongly counted
(0,2): 7 >= 3  yes
(0,3): 7 >= 7  yes   <- a tie, wrongly counted
(1,2): 7 >= 3  yes
(1,3): 7 >= 7  yes   <- a tie, wrongly counted
(2,3): 3 >= 7  no
```

Ye 2 ki jagah 5 print karta hai. Example 4, `5 5 5 5`, par ye 0 ki jagah 6 print karta hai. Kam alag numbers wali lines, jahan zyada tar pairs barabar hain, is bug ko buri tarah fail karti hain.

**Galat mod 2: j ko 0 se shuru karna.** Tum dono loops 0 se n − 1 tak likh sakte ho. Tab position i par bade number aur position j par chhote number ke liye, pair tab gina jaata hai jab outer loop bade wale par ho, **chahe wo aage ho ya peeche**. To ye alag numbers ka har pair ginta hai, sirf ulte wale nahi. Example 1 me saare 5 numbers alag hain, to ye saare 10 pairs ginta hai aur 6 ki jagah 10 print karta hai. Ye sirf tab sahi hai jab line bilkul ulte kram me ho, jaise Example 3, aur wo bhi kismat se.

j ko i se shuru karne ka kya? Tab loop har insaan ko khud se bhi check karta hai. Strict `>` ke saath `a[i] > a[i]` hamesha false hai, to jawab nahi badalta. Ye n checks barbaad karta hai, par bug nahi hai. `>=` ke saath ye barabar walon ke upar n aur galat pairs jod deta.

### Optimal

In limits ke liye pair loop **hi** sahi jawab hai. Ek tez method hai, aur har interviewer uske baare me poochhega, par yahan uski zaroorat nahi. Chalo dekhte hain pair loop sahi kyun hai, phir bade n ke liye tez idea ka khaka banate hain.

**Pair loop sahi kyun hai.** p < q wale positions ka har pair {p, q} theek ek baar dekha jaata hai: jab i = p aur j = q. Loop kabhi j ≤ i nahi dekhta. Us baar ye 1 tabhi jodta hai jab a[p] > a[q]. To aakhri total ulte pairs ki ginti hai, na zyada na kam.

Chalo Example 2, `7 7 3 7`, par niyam row by row jaanchte hain, jaise loop use dekhta hai:

```
i = 0 (7): behind are 7, 3, 7 -> only 3 is smaller -> 1
i = 1 (7): behind are 3, 7    -> only 3 is smaller -> 1
i = 2 (3): behind is 7        -> nothing smaller   -> 0
i = 3 (7): nobody behind                           -> 0
total 2
```

Har barabar pair, 7 ke saamne 7, dekha jaata hai aur strict test se reject hota hai. Pair (3, 7) ek baar dekha jaata hai, 3 se, aur reject hota hai kyunki 3 chhota hai. To loop 2 deta hai, sahi jawab, aur jo 3 pairs isne barabar maan kar reject kiye, theek wahi `>=` jod deta.

**Constant kam karna.** Class badle bina hum har step thoda sasta kar sakte hain. Inner loop se pehle a[i] ko ek baar local variable `ai` me padho, taaki inner loop `ai` ko `a[j]` se compare kare. Reference code yahi karta hai. Python me iska thoda fark padta hai, jahan har list read samay leta hai. C++ aur Java me compiler aksar ye hamare liye kar deta hai. Ye O(n^2) nahi badalta, aur 4.5 · 10^6 steps par time limit ke liye zaroori nahi. Ye bas inner loop ko saaf rakhta hai.

> **Note:** Pehle table se complexity class chuno. Uske baad hi constants ke baare me socho. Yahan O(n^2) pehle se kaafi hai, to sabse achha code sabse seedha sahi code hai.

**Jab n 2 · 10^5 ho.** Tab n^2 / 2 2 · 10^10 hai, bahut dheema. Table O(n log n) kehti hai. Classic tareeka hai **merge sort** ke dauraan ginna. Merge sort line ko 2 hisson me baanta hai, har hissa sort karta hai, aur unhe merge karta hai. Har ulte pair me ya to dono log left hisse me hain, ya dono right me, ya ek ek har taraf. Pehli 2 qism hisson ke andar gini jaati hain. Teesri qism merge ke dauraan gini jaati hai: jab right hisse ka koi number left hisse ke kuch abhi intezaar kar rahe numbers se pehle rakha jaata hai, to wo har intezaar karne wala number bada hai aur aage khada hai, to har ek ek ulta pair banata hai.

Chalo ek merge dekhte hain. Left hissa `2 4 5` hai (pehle se sorted) aur right hissa `1 3`:

```
take 1 from the right: 3 left numbers wait (2, 4, 5) -> 3 pairs
take 2 from the left
take 3 from the right: 2 left numbers wait (4, 5)    -> 2 pairs
take 4, take 5 from the left
cross pairs: 3 + 2 = 5
```

Haath se jaancho: cross pairs (left aage, right peeche, left bada) hain (2, 1), (4, 1), (5, 1), (4, 3) aur (5, 3). Ye 5 hain. Barabar numbers par dhyan chahiye: jab aage ke 2 numbers barabar hon, pehle left wala lo, taaki barabar pair kabhi na gina jaaye. Ye method O(n log n) leta hai. Tum ise S5 me poora banaoge. Values par Fenwick tree ek aur O(n log n) method deta hai.

Is samasya ke liye, lekin, wo machinery bina faayde ke extra code aur extra khatra hai.

## Code likho

Code se pehle sanity checks:

- Kya inner loop **i + 1** se shuru hota hai?
- Kya test **strict** hai, `a[i] > a[j]`, taaki barabar wale na gine jaayein?
- Kya count ka type 4,498,500 ke liye kaafi bada hai? `int` kaafi hai; follow-ups ke liye `long long` aur `long` zyada safe hain.
- Kya input seedhe, safe tareeke se padha gaya? Zyada se zyada 3001 numbers hain, to seedha padhna bhi tez hai. Reference phir bhi aadat ke liye C++ me sync band karta hai, aur Java me bytes haath se padhta hai.

[[code-tabs]]

C++ aur Java code line by line ek jaisa hai: 2 loops, 1 strict comparison, 1 counter. Python me wahi 2 loops 4.5 · 10^6 checks ek second se kaafi kam me chalate hain. JavaScript me tokens ek `Int32Array` me jaate hain, aur count seedha `Number` hai, jo 4,498,500 se bahut aage tak exact hai.

> **Note:** Jab samasya seedhe loops ke liye kaafi chhoti ho, apna samay details par lagao: har loop kahan se shuru hota hai, aur test `>` hai ya `>=`. Yahi 2 details yahan ke galat solutions galat karte hain.

## Jaancho aur seekho

Chalo code ko line 3, 1, 3, 2 par chalate hain aur har ulta pair milte hi dekhte hain.

[[visual:tokens-dry-run]]

Pehla 3 1 aur 2 se aage hai, jo chhote hain: 2 pairs. Ye doosre 3 se bhi aage hai, par wo barabar hai, to chhoot jaata hai. 1 3 aur 2 se aage hai, jo bade hain: koi pair nahi. Doosra 3 2 se aage hai: 1 pair. Total 3 hai.

**Time complexity:** O(n^2): n = 3000 par n · (n − 1) / 2 ≈ 4.5 · 10^6 checks. Merge sort counting O(n log n) hota.

**Space complexity:** input ke alawa O(1).

Dilchasp baatein:

- **Limit ne method ka naam liya.** n ≤ 3000 O(n^2) row me baithta hai. Tez method hai, par zaroorat nahi.
- **Ek character jawab tay karta hai.** `>` aur `>=` har barabar pair par alag hain.
- **Ek number jawab tay karta hai.** j ko 0 ki jagah i + 1 se shuru karna hi pair ko ordered banata hai.

Humne kaise test kiya:

- Brute force, jo Python ke `combinations` se saare pairs ki list banata hai, ne har chhoti line jaanchi.
- Sirf 3 alag values wali lines, aur saare barabar tokens wali lines, `>=` ko pakadti hain.
- Saari alag values wali lines j ko 0 se shuru karne wale loop ko pakadti hain.
- Bilkul ulte kram me 3000 tokens ki line sabse bada jawab deti hai, 4,498,500.

Aam galtiyan:

- `>=` se barabar wale ginna.
- Inner loop 0 se shuru karke dono dishaon ke pairs ginna.
- Pehle hi merge sort ki taraf bhaagna, aur barabar ka niyam ya merge ki ginti galat karna.

Is chapter ki related samasyayein: `triple-sum-small` (jahan n ≤ 300 3 nested loops ko pass hone deta hai) aur `many-small-tests` (jahan kaam saare test cases par milakar ginna padta hai).

Interview follow-ups:

- **Agar n 2 · 10^5 ho to?** n^2 / 2 2 · 10^10 hai: bahut dheema. Merge sort ke dauraan gino, O(n log n) me, jaisa upar khaka banaya. Tab jawab lagbhag 2 · 10^10 tak ja sakta hai, to wo **zaroor** `long long` ya `long` ho.
- **Line sort karne ke liye padosiyon ke kam se kam kitne swaps chahiye?** Theek inversions ki ginti. Ulte kram wale 2 padosiyon ka har swap theek 1 inversion theek karta hai aur kisi aur pair ko nahi badalta. Bubble sort yahi karta hai, isiliye wo theek utne swaps karta hai.
- **Agar sirf wo pairs chahiye jahan aage wala kam se kam 2 bada ho?** Test ko `a[i] - a[j] >= 2` kar do. Pair loop 2 numbers ke kisi bhi niyam ko sambhal leta hai. Merge sort counting ko aise niyamon ke liye alag pass chahiye, jo n chhota hone par pair loop ko pasand karne ka ek aur kaaran hai.
- **Sahi kram me kitne pairs hain, a_i < a_j?** Har pair ya to ulta hai, ya barabar, ya sahi kram me. To sahi kram = saare pairs − ulte − barabar. Barabar pairs har value ke aane ki ginti se gine ja sakte hain: c baar aane wali value c · (c − 1) / 2 barabar pairs banati hai. `7 7 3 7` me 6 pairs hain, 2 ulte aur 3 barabar (teen 7s), to 1 pair sahi kram me hai: aakhri 7 se aage wala 3.
- **Agar tokens sirf 1, 2 ya 3 hon to?** Line par ek baar chalo aur ab tak dekhi har value ki ginti rakho. Jab token v par pahuncho, pehle dekhi har badi value uske aage khadi hai aur ek ulta pair banati hai. Ye O(n · 3) kaam hai, to cost n nahi, values ki range tay karti hai.
- **Agar line badalti rahe, ek swap ek baar, aur har ke baad query ho to?** Count jaldi update karne ke liye Fenwick tree jaisa data structure chahiye. Ye bahut mushkil samasya hai.

**Revision card:** n ≤ 3000 → O(n^2): 4.5 · 10^6 checks. Inner loop i + 1 se, strict `>`. Barabar wale ulte nahi. n = 2 · 10^5 ke liye merge sort ke dauraan inversions gino, O(n log n), 64-bit jawab ke saath.

**Tez algorithm ek auzaar hai, manzil nahi. Jab limits kahein ki seedhe loops pass hote hain, seedhe loops likho aur details sahi karo.**
