## Samasya

**Ek shelf par `n` items hain jinki keematein `a_1, …, a_n` hain. 3 alag items i < j < k chunne ke kitne tareeke hain jinki keematon ka jod theek `T` ho, ye gino.**

```
Input:
5 10
2 3 5 4 1

Output:
2
```

Shelf par 2, 3, 5, 4 aur 1 keemat wale items hain, aur customer ko 10 rupaye ka hamper chahiye. Items 2, 3 aur 5 milkar 10 ke hain. Items 5, 4 aur 1 bhi. 3 items ka koi aur chunaav 10 ka nahi, isliye jawab 2 hai.

## Samasya samjho

Turant hal par mat koodo. Ye chapter code likhne se pehle limits padhne ke baare me hai, to chalo theek wahi karte hain.

> **Note:** Interview me koi bhi idea bolne se pehle limits zor se bolo. "n zyada se zyada 300 hai" ek bada ishaara hai. Isse interviewer ko pata chalta hai ki method chunne se pehle tumhe pata hai kaunse methods allowed hain.

Statement ko tod kar dekho:

- **3 alag items.** Ek hamper shelf ki 3 positions leta hai. Ek item ek hi hamper me do baar nahi ja sakta.
- **i < j < k.** Hum positions ko left se right naam dete hain. To hamper {1, 2, 3} wahi hamper hai jo {3, 1, 2} hai. Har 3 positions ke set ko hum ek baar ginte hain.
- **Keemat same, items alag.** Do items dono 4 rupaye ke ho sakte hain. Wo phir bhi 2 items hain. Pehle wale ke saath hamper aur doosre wale ke saath hamper, ye 2 alag hamper hain.
- **Theek T.** T tak nahi. Total T ke barabar hona chahiye.

Hal pata nahi, par dhaancha pata hai:

```
count_hampers(a, T) -> number of (i, j, k) with i < j < k and a[i] + a[j] + a[k] == T
```

### Input ke sawaal

- Kitne items? **3 se 300 tak.** To kam se kam 1 hamper hamesha ban sakta hai.
- Keemat kitni badi? **0 se 1000 tak.** 0 keemat ek free sample hai, aur wo asli item hai.
- T kitna bada? **0 se 3000 tak.** 3 items ka sabse bada total 1000 + 1000 + 1000 = 3000 hai, to T kabhi isse zyada nahi maangta.
- Kya keematein repeat ho sakti hain? **Haan.** Ye bahut maayne rakhta hai, aage dekhenge.

### Output ke sawaal

- Agar koi hamper na bane? **0 print karo.**
- Jawab kitna bada ho sakta hai? 300 me se 3 items chunne ke tareeke C(300, 3) = 300 · 299 · 298 / 6 = 4,455,100 hain. Ye tab hota hai jab har keemat 0 ho aur T = 0. Ye 32-bit `int` me aaram se aata hai, jo lagbhag 2.1 · 10^9 tak jaata hai. Reference code phir bhi count ke liye `long long` aur `long` leta hai, jisme kuch kharch nahi.

## Hal tak pahuncho

Chalo kuch shelves haath se karte hain.

**Example 1:** keematein `2 3 5 4 1`, T = 10 → jawab 2.

**Kyun ye example?** Ye sample hai. 3 items chunne ke sirf C(5, 3) = 10 tareeke hain, to hum sab ki list bana kar apna method us list se jaanch sakte hain.

**Example 2:** keematein `2 2 2 2`, T = 6 → jawab 4.

**Kyun ye example?** Har keemat same hai. Koi bhi 3 items 6 ke hain. 1 item chhodne ke 4 tareeke hain, to 4 hamper. Jo method sochta hai "keematein 2, 2, 2 se 1 hamper banta hai", wo 4 ki jagah 1 deta hai.

**Example 3:** keematein `1 2 3 4 4`, T = 6 → jawab 1.

**Kyun ye example?** Sirf 1 + 2 + 3 chalta hai. Par 1 + 1 + 4 aur 2 + 2 + 2 ka jod bhi 6 hai. Ye ek item ko do baar lete hain, isliye asli hamper nahi. Laparwah loop inhe gin leta hai.

**Example 4:** keematein `0 0 0 0 0`, T = 0 → jawab C(5, 3) = 10.

**Kyun ye example?** Isme sabse zyada hamper hain. n = 300 par ye sabse bada jawab deta hai, 4,455,100.

Observations:

- Jawab **positions** par depend karta hai, alag keematon ki list par nahi.
- Har hamper **ek baar** gina jaana chahiye, har order ke liye ek baar nahi.
- Ek hamper ke andar koi item **dobara** nahi aana chahiye.

### Brute force

Seedha idea: har 3 positions ka set try karo aur uska total check karo.

```
count = 0
for i from 0 to n - 1:
    for j from i + 1 to n - 1:
        for k from j + 1 to n - 1:
            if a[i] + a[j] + a[k] == T:
                count = count + 1
print count
```

Dekho har loop kahan se shuru hota hai. `j` `i + 1` se shuru hota hai aur `k` `j + 1` se. To hamesha i < j < k. Har 3 positions ka set theek ek baar aata hai, badhte kram me. Koi item do baar nahi aata. Dono jaal in 2 starting points se band ho jaate hain.

Ab is chapter ka sawaal: kya ye kaafi tez hai? Chalo steps ginte hain.

Sabse andar wali line har triple i < j < k ke liye ek baar chalti hai. Yani C(n, 3) = n · (n − 1) · (n − 2) / 6 baar. n = 300 par ye 4,455,100 hai, lagbhag 4.5 · 10^6. Lesson ka moota niyam: computer 1 second me lagbhag 10^8 simple steps karta hai. 4.5 · 10^6 uska lagbhag 1/20 hai.

Lesson ki table dekho: "n 500 tak → O(n^3) theek hai". Hamara n 300 hai, usi row ke andar. To brute force sirf jaanch nahi hai. **Ye ek sahi, accepted solution hai.** Hamari machine par C++ version kuch milliseconds leta hai, aur Python version bhi lagbhag aadha second.

Table O(n^3) ke liye 500 par kyun rukti hai, 1000 par kyun nahi? n = 1000 par 3 loops C(1000, 3), lagbhag 1.7 · 10^8 baar chalte. Ye pehle hi 10^8 se upar hai, aur har check kuch machine steps leta hai: 2 additions, ek comparison aur ek jump. To n = 500, lagbhag 2.1 · 10^7 checks ke saath, ek safe kinara hai, aur n = 300 uske bahut andar hai. `/ 6` bhi hamari madad karta hai. i < j < k wala loop n^3 ka sirf 1/6 kaam karta hai, kyunki wo har triple ke baaki 5 orders chhod deta hai. Safe rehne ke liye table n^3 ginti hai, to asli kaam table ke vaade se bhi kam hai.

> **Note:** "Brute force" ka matlab "bahut dheema" nahi. Iska matlab "sab kuch try karta hai". Jab limits chhoti hon, sab kuch try karna hi sahi jawab hai, aur fancy method sirf bugs badhata hai.

Ab 2 lalchaane wale galat mod, dono is baare me ki loops kahan se shuru hon.

**Galat mod 1: har loop ko poori shelf par chalne do.** Tum `for i, for j, for k` 0 se n − 1 tak likh sakte ho aur phir `i != j && j != k && i != k` check kar sakte ho. Isse item dobara nahi aata. **Lekin ye galat jawab deta hai!** Hamper {0, 1, 2} ab (0, 1, 2), (0, 2, 1), (1, 0, 2), (1, 2, 0), (2, 0, 1) aur (2, 1, 0) ban kar aata hai. Ye 3! = 6 orders hain. Example 1 par ye 2 ki jagah 12 print karta hai. Tum aakhir me 6 se bhaag de sakte ho, aur wo sahi hoga. Par wo 6 guna dheema hai aur bhoolna aasaan hai. Har loop ko pichhle ke baad shuru karna zyada saaf hai.

**Galat mod 2: har loop ko bahar wale loop ki hi position se shuru karo.** Tum `j` ko `i` se aur `k` ko `j` se likh sakte ho. Ab har order ek baar gina jaata hai, par ek item do ya 3 baar aa sakta hai. Example 3 par loop (0, 0, 3) paata hai, jo 1 + 1 + 4 hai, aur (0, 0, 4), jo 1 + 1 + 4 hai doosre 4 keemat wale item ke saath, aur (1, 1, 1), jo 2 + 2 + 2 hai. Ye 1 ki jagah 4 print karta hai.

Chalo ye daava jaanchte hain. j ke i se shuru hone par i = j wale pairs allowed hain, aur k ke j se shuru hone par j = k wale pairs allowed hain. Asli hamper (0, 1, 2) ab bhi milta hai. 3 nakli upar se jud jaate hain. To 1 + 3 = 4. Bahut repeat keematon wala test ye bug jaldi pakad leta hai.

### Optimal

Brute force pehle se pass hai. To aage kyun dekhein? 2 kaaran. Pehla, tez method follow-up "agar n 5000 ho to?" ke liye achhi practice hai. Doosra, ye ek trick dikhata hai jo hum baar baar use karenge: **kuch choices fix karo aur baaki ko table se gino.**

Beech wala item j aur aakhri item k fix karo. Tab pehle item i ko ye maanna hoga:

```
a[i] = T - a[j] - a[k]
```

Is value ko `need` kaho. Hume i par loop nahi chahiye. Hume sirf ye jaanna hai ki **position j se pehle kitne items ki keemat theek `need` hai**.

Keematein 0 aur 1000 ke beech hain. To hum 1001 numbers ka ek array `cnt` rakh sakte hain, jahan `cnt[p]` ab tak dekhe gaye p keemat wale items ki ginti hai. Ise hum j ke right badhne ke saath bharte hain:

```
cnt = 1001 zeros
total = 0
for j from 0 to n - 1:
    for k from j + 1 to n - 1:
        need = T - a[j] - a[k]
        if 0 <= need <= 1000:
            total = total + cnt[need]
    cnt[a[j]] = cnt[a[j]] + 1
```

`cnt[a[j]]` k loop ke **baad** kyun badhta hai, pehle kyun nahi? Kyunki jab hum pairs (j, k) dekh rahe hain, array me sirf positions 0 se j − 1 tak ke items hone chahiye. Theek yahi positions i ban sakti hain, kyunki i < j. Agar hum a[j] pehle jod dete, to item j khud ke saath pehla item ban kar jud sakta. Ye phir se galat mod 2 hai.

Har hamper theek ek baar kyun gina jaata hai? Ek hamper i < j < k lo. Ye tab gina jaata hai jab outer loop j par aur inner loop k par ho. Us waqt item i pehle se `cnt` me hai kyunki i < j, aur items j aur k nahi. Ye kisi aur (j, k) par nahi gina ja sakta, kyunki positions sort karne par hamper ka beech wala aur aakhri item fix ho jaata hai. To har hamper theek 1 jodta hai.

Chalo ise Example 3 par chalate hain: keematein `1 2 3 4 4`, T = 6.

```
j = 0 (price 1): cnt is empty. Pairs (0,1),(0,2),(0,3),(0,4) add 0. Then cnt[1] = 1.
j = 1 (price 2): pair (1,2): need = 6 - 2 - 3 = 1, cnt[1] = 1, total = 1.
                 pair (1,3): need = 6 - 2 - 4 = 0, cnt[0] = 0.
                 pair (1,4): need = 0, cnt[0] = 0. Then cnt[2] = 1.
j = 2 (price 3): pairs (2,3),(2,4): need = -1, skipped. Then cnt[3] = 1.
j = 3 (price 4): pair (3,4): need = -2, skipped. Then cnt[4] = 1.
j = 4: no k. Then cnt[4] = 2.
answer: 1
```

Nakli hamper 2 + 2 + 2 kabhi nahi aata. Jab j = 1, keemat 2, beech wala item hai, tab position 1 wala item abhi `cnt` me nahi. To wo saath me pehla item nahi ban sakta.

**Range check optional nahi hai.** `need` negative ho sakta hai: Example 3 me ye −1 aur −2 tha. Ye 1000 se upar bhi ja sakta hai: T = 3000 aur 2 saste items ke saath, `need` 3000 ke paas hota hai. C++ aur Java me `cnt[-1]` ya `cnt[2999]` padhna array ke bahar padhna hai. Java exception phenkta hai. C++ koi random memory padhta hai aur galat jawab deta hai, ya crash hota hai. Python zyada chalaak hai: `cnt[-1]` legal hai aur aakhri slot, `cnt[1000]`, padhta hai. To wahan check bhoolne se chupchaap galat jawab milta hai, aur `IndexError` sirf tab jab `need` 1000 paar kare.

> **Note:** Jab bhi kisi value ko array index banao, poochho "ye value sabse chhoti aur sabse badi kitni ho sakti hai?" Yahan `need` 0 − 1000 − 1000 = −2000 se 3000 − 0 − 0 = 3000 tak jaata hai, par array sirf 0 se 1000 tak hai.

Ab kitne steps? 2 loops har pair j < k ko ek baar dekhte hain. n = 300 par ye n · (n − 1) / 2 = 44,850 pairs hain. Har pair ek subtraction, ek check aur ek array read leta hai. To method O(n^2) time aur O(1001) extra memory hai, jo O(1) hai kyunki 1001 n ke saath nahi badhta.

Kuch sizes par 2 methods ki tulna:

```
n        n^3 / 6          n^2 / 2       verdict for 3 loops
300      4.5 * 10^6       4.5 * 10^4    fine
500      2.1 * 10^7       1.25 * 10^5   fine
2000     1.3 * 10^9       2 * 10^6      too slow
5000     2.1 * 10^10      1.25 * 10^7   far too slow
```

Is samasya ki limits par dono theek hain. Table dikhati hai ki setter ne 300 kyun chuna: ye wo size hai jahan seedha idea pass hota hai, to samasya ye test karti hai ki tum limits **padh** sakte ho ya nahi, ye nahi ki tumhe koi trick aati hai.

**Kya overflow ka khatra hai?** 3 keematon ka sabse bada total 3000 hai, aur sabse bada jawab 4,455,100. Dono `int` me aate hain. Count array ke har slot me zyada se zyada 300 hote hain. To har jagah `int` kaafi hai. Reference phir bhi count ke liye C++ me `long long` aur Java me `long` leta hai. Ye sasti aadat hai: agar follow-up n ko 5000 kar de, to jawab C(5000, 3), lagbhag 2.1 · 10^10, tak ja sakta hai, jo `int` me nahi aata.

## Code likho

Code chhota hai. Pehle sanity checks:

- Kya k loop **j + 1** se shuru hota hai, taaki k > j?
- Kya `cnt[a[j]]` k loop ke **baad** badhta hai, taaki array me sirf j se pehle ki positions hon?
- Kya `need` ko index banane se pehle check kiya ki wo **0 aur 1000 ke beech** hai?
- Kya input seedhe, safe tareeke se padha gaya? Sirf 302 numbers hain. Bina trick ke `cin` bhi tez hoga. Reference phir bhi aadat ke liye C++ me sync band karta hai, aur Java me bytes haath se padhta hai.

[[code-tabs]]

C++ aur Java code line by line ek jaisa hai. C++ me count array 1001 size ka `vector<long long>` hai, aur Java me `long[]`; dono zeros se shuru hote hain. Python me `[0] * 1001` yahi karta hai. JavaScript seedha `Number` use karta hai, kyunki jawab 2^53 se bahut neeche hai.

> **Note:** Agar tez method par bharosa na ho, to pehle 3 loops submit karo. n = 300 par wo pass hote hain, aur accepted seedha jawab aadhe-adhure clever jawab se zyada keemti hai.

## Jaancho aur seekho

Chalo code ko keematein 1, 2, 3, 3 aur T = 6 par chalate hain aur har pair ke liye `need` aur `total` dekhte hain.

[[visual:hamper-dry-run]]

Jab j = 0, array khaali hai, to pehle item ko beech me rakhne wale 3 pairs kuch nahi jodte. Phir keemat 1 `cnt` me jaati hai. Jab j = 1 (keemat 2), pairs (1, 2) aur (1, 3) dono ko 6 − 2 − 3 = 1 chahiye, aur dono baar `cnt[1]` 1 hai. To total 2 ho jaata hai. Pair (2, 3) ko 0 chahiye, aur pehle ka koi item free nahi, to aur kuch nahi judta. Dono, yani 2 hamper 1 + 2 + 3 hain, ek baar har 3 keemat wale item ke saath.

**Time complexity:** O(n^2), n = 300 par lagbhag 45,000 pairs. 3 loops O(n^3) hain, lagbhag 4.5 · 10^6 checks, aur wo bhi pass hote hain.

**Space complexity:** input ke alawa O(1): 1001 counts ka 1 array.

Dilchasp baatein:

- **Limit ne method tay kiya.** n ≤ 300 samasya ko table ki O(n^3) row me rakhta hai. Ye dekhne se wo samay bachta hai jo tum kuch clever dhoondhne me lagate.
- **Loop ke starting points logic uthate hain.** `j = i + 1` aur `k = j + 1` dono baatein kehte hain, "alag items" aur "har set ek baar gino".
- **Kuch fix karo, baaki gino.** 3 me se 2 items fix karke teesra table me dekhne se O(n^3) O(n^2) ban gaya.

Humne kaise test kiya:

- Brute force ne har chhoti shelf jaanchi, un shelves samet jahan har keemat same hai.
- Sirf 4 alag keematon wali shelves, jo baar baar aati hain, un loops ko pakadti hain jo i + 1 ya j + 1 ki jagah i ya j se shuru hote hain.
- T 3000 ke paas aur bahut saste items wale tests `need` ko 1000 ke paar le jaate hain, jo range check bhoolne par crash karta hai.
- n = 300 wali all-zero shelf sabse bada jawab deti hai, 4,455,100.

Aam galtiyan:

- Har hamper ko 6 baar ginna, har order ke liye ek baar.
- Loop ko i ya j se shuru karke ek item do baar lena.
- a[j] ko uske pairs check hone se pehle count array me jodna.
- `need` ko 0 ≤ need ≤ 1000 check kiye bina index banana.

Is chapter ki related samasyayein: `pair-sum-target-exists` (2 items ke saath wahi "jo kam hai use dhoondho" idea) aur `count-inversions-small` (ek aur pair count jahan n ≤ 3000 O(n^2) ko pass hone deta hai).

Interview follow-ups:

- **Agar n 5000 ho to?** 3 loops ko lagbhag 2.1 · 10^10 checks chahiye: bahut dheema. Count-array method ko lagbhag 1.25 · 10^7 steps: theek. Upar dikhaye mutabik count ko 64-bit type me bhi badlo.
- **Agar keematein 10^9 tak jaayein to?** Count array ko 10^9 slots chahiye honge. Uski jagah price se count ka hash map lo, ya keematein sort karke har fix i ke liye 2 pointers se gino. Dono lagbhag O(n^2) rehte hain.
- **Agar sirf ye jaanna ho ki hamper hai ya nahi?** Pehle `cnt[need] > 0` par ruk jao aur YES print karo. Worst case phir bhi O(n^2) hai.
- **Hamper me 4 items hon to?** Aakhri 2 positions j < k fix karo aur un pairs ke totals ki table rakho jinke dono items j se pehle aate hain. Ye wahi idea ek level upar hai, aur pair totals ki table ke saath O(n^2) time me chalta hai.

**Revision card:** n ≤ 300 O(n^3) allow karta hai: 4.5 · 10^6 checks. j ko i + 1 se aur k ko j + 1 se shuru karo. Tez: j aur k fix karo, pehle ki keematon ke count array me T − a_j − a_k dekho, range check ke baad.

**Pehle n padho. Jab n chhota ho, seedhe loops kamzori nahi hain: wahi jawab hain.**
