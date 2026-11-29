## Samasya

**`n` unpaid invoices hain jinke amounts `a_1, …, a_n` hain. Agar inka koi non-empty set theek `T` banata hai to YES print karo, warna NO.**

```
Input:
4 10
6 5 5 2

Output:
YES
```

5 paise ke dono, yani 2 invoices milkar 10 banate hain, to 10 ka payment theek un 2 ko pay kar sakta tha. Baaki sets fail hon to fark nahi padta. YES ke liye ek matching set kaafi hai.

## Samasya samjho

Turant hal par mat koodo. Pehle limits padho. Is samasya me wo lagbhag method haath me thama deti hain.

> **Note:** Interview me "n ≤ 20" jaisi limit ek mazboot ishaara hai. Ise zor se bolo: "n bahut chhota hai, to saare 2^n subsets try karna lagbhag 10^6 cases hai, jo theek hai." Tab interviewer jaanta hai ki tumne limits padhi, aur tum details par baat kar sakte ho.

Statement ko tod kar dekho:

- **Invoices ka koi non-empty set.** Hum invoices ka koi bhi group chun sakte hain, 1 invoice se lekar sab tak. Order maayne nahi rakhta.
- **Har invoice zyada se zyada ek baar.** Ek hi invoice do baar nahi chun sakte. Same amount wale do invoices phir bhi 2 alag invoices hain, aur hum dono chun sakte hain.
- **Theek T banata hai.** T tak nahi. Total T ke barabar hona chahiye.
- **YES ya NO.** Hume batana nahi ki kaunse invoices. Sirf ye jaanna hai ki matching set hai ya nahi.

Hal pata nahi, par dhaancha pata hai:

```
can_pay(a, T) -> "YES" if some non-empty subset of a has total T, else "NO"
```

### Input ke sawaal

- Kitne invoices? **1 se 20 tak.** Yahi asli number hai.
- Ek amount kitna bada? **1 se 10^9 tak.** Ek amount 32-bit `int` me aata hai, jo lagbhag 2.1 · 10^9 tak jaata hai.
- T kitna bada? **1 se 2 · 10^10 tak.** Ye `int` me nahi aata. Ise 64-bit type chahiye: C++ me `long long` aur Java me `long`.
- Kya amounts repeat ho sakte hain? **Haan.** Pehle sample me 5 ke 2 invoices hain.

### Output ke sawaal

- Agar 2 alag sets dono chalein to? **Phir bhi bas YES.** Hum 1 shabd print karte hain.
- Kya khaali set gina ja sakta hai? **Nahi.** Uska total 0 hai, aur T kam se kam 1 hai, to wo waise bhi kabhi match nahi karta.
- Subset total kitna bada ho sakta hai? 10^9 ke saare 20 invoices 2 · 10^10 banate hain. Yahi sabse bada possible T bhi hai.

## Hal tak pahuncho

Chalo kuch cases haath se karte hain.

**Example 1:** amounts `6 5 5 2`, T = 10 → YES, kyunki 5 + 5 = 10.

**Kyun ye example?** Ye sample hai. Isme ek jaal bhi hai. Sabse bada invoice, 6, jawab ka hissa nahi. Jo method sabse bade amount se shuru karta hai wo atak jaayega.

**Example 2:** amounts `2 4 8`, T = 7 → NO.

**Kyun ye example?** Sirf 7 non-empty sets hain: 2, 4, 8, 2 + 4 = 6, 2 + 8 = 10, 4 + 8 = 12 aur 2 + 4 + 8 = 14. Koi bhi 7 nahi. Har amount even hai, to har total even hai, aur 7 odd hai. NO jawab ke liye hume pakka hona chahiye ki **koi bhi** set nahi chalta.

**Example 3:** amounts `10^9 10^9 10^9`, T = 3 · 10^9 → YES.

**Kyun ye example?** Teeno, yani 3 invoices chahiye, aur total 3 · 10^9 `int` ki seema 2147483647 se upar hai. `int` me jodne wala solution yahan fail hota hai.

**Example 4:** amounts `5 4 3`, T = 7 → YES, kyunki 4 + 3 = 7.

**Kyun ye example?** Phir se sabse bada amount, 5, band gali hai: 5 ke baad hume 2 aur chahiye, aur koi invoice 2 ka nahi. Aise chhote cases me hi shortcuts tootte hain.

Observations:

- Har invoice ya to set me hai ya nahi. To n invoices ke saath 2 · 2 · … · 2 = 2^n possible sets hain, khaali set ko gin kar.
- Chunne ka order maayne nahi rakhta. Sirf ye ki kaunse invoices andar hain.
- Totals kisi bhi akele amount se bahut bade ho sakte hain, isliye type maayne rakhta hai.

### Brute force

Sabse seedha idea: har set try karo. Saare sets ki list banane ka ek saaf tareeka hai **bitmask**. Invoices ko 0 se n − 1 tak number do. 0 se 2^n − 1 tak ke number `mask` me n bits hain. Agar bit i 1 hai, to invoice i set me hai.

n = 3 ke liye masks ye hain:

```
mask  bits   set          total for amounts 2 4 8
1     001    {0}          2
2     010    {1}          4
3     011    {0, 1}       6
4     100    {2}          8
5     101    {0, 2}       10
6     110    {1, 2}       12
7     111    {0, 1, 2}    14
```

Mask 0 khaali set hai, jise hum chhod dete hain. Code:

```
for mask from 1 to 2^n - 1:
    total = 0
    for i from 0 to n - 1:
        if bit i of mask is 1:
            total = total + a[i]
    if total == T: print YES and stop
print NO
```

Ab is chapter ka sawaal: kya ye kaafi tez hai? Steps gino. 2^n − 1 masks hain, aur har ek ke liye inner loop n baar chalta hai. n = 20 par ye lagbhag 2^20 · 20 = 1048576 · 20 ≈ 2.1 · 10^7 steps hain.

Lesson ki table dekho: "n 20 se 25 tak → O(2^n) ya O(2^n · n), har subset try karo". Hamara n 20 hai, theek wahi row. 2.1 · 10^7 per second 10^8 steps ke moote budget se kaafi neeche hai. To **har subset try karna ek accepted solution hai**, sirf jaanch nahi. C++ me ye kuch das milliseconds leta hai.

> **Note:** Exponential koi gandi baat nahi. n = 60 par O(2^n) bekaar hai, par n = 20 par ye sirf lagbhag 10^6 hai. Pehle n padho, phir tay karo ki method dheema hai ya nahi.

2^n kitni tezi se badhta hai? Har extra invoice kaam dugna karta hai:

```
n     2^n            2^n * n
10    1024           about 10^4
20    1048576        about 2 * 10^7
25    33554432       about 8 * 10^8
30    about 10^9     about 3 * 10^10
40    about 10^12    far too slow
```

To setter ne 20 jaan boojh kar chuna. 20 par har-subset aaram se pass hota hai. 30 par nahi hota. Dekho kinara kitna tez hai: 10 aur invoices kaam ko lagbhag 1000 guna bada kar dete hain.

Ab 2 lalchaane wale shortcuts. Dono sab kuch try karne se zyada clever lagte hain, aur dono ya to galat hain ya bahut dheeme.

**Shortcut 1: sabse bade invoices pehle lo.** Amounts ko bade se chhote sort karo. Unpar chalo, aur har wo invoice lo jo T ke bache hisse me abhi bhi fit ho. Ye tez hai aur natural lagta hai, jaise sikkon se pay karna. **Lekin ye galat jawab deta hai!** Example 1, amounts 6, 5, 5, 2 aur T = 10 par: ye 6 leta hai, to 4 bachta hai. 5 fit nahi, doosra 5 fit nahi, aur 2 fit hota hai, to 2 bachta hai. Ye 2 paise unpaid ke saath khatam hota hai aur NO print karta hai. Sahi jawab YES hai, 5 + 5 se. Example 4 par ye 5 leta hai, phir bache 2 me na 4 fit hota hai na 3, aur ye phir NO print karta hai.

Greedy chunna kuch coin systems me chalta hai, jaise 1, 2, 5, 10 rupaye, kyunki wo values isi tarah chuni gayi hain ki ye chale. Invoice amounts manmaane numbers hain, aur tab sabse bada pehle lena tumhe asli jawab se bahar band kar sakta hai. Ek baar 6 le liya, to tum kabhi 5 + 5 par wapas nahi aa sakte.

**Shortcut 2: saare reachable totals ki table.** Subset sums ka ek textbook method 0 se T tak har total s ke liye ek array `reachable[s]` rakhta hai, aur use invoice by invoice bharta hai. Ye n · T steps aur T + 1 slots memory me chalta hai. Jab T chhota ho, jaise 10^4, to ye badhiya hai. Yahan T 2 · 10^10 tak ho sakta hai. Akeli table ko 2 · 10^10 bytes chahiye, lagbhag 20 GB, jabki memory limit 256 MB hai. Aur n · T 4 · 10^11 steps hote. Method sahi hai, par limits use rok deti hain. **Kaunsa method chalega ye T ka size tay karta hai, n nahi**, isliye dono limits padho.

### Optimal

Bitmask brute force pehle se pass hai. Phir bhi ek observation se hum ise aasaan aur tez bana sakte hain: kai sets ke zyada tar invoices common hote hain, to hum wahi amounts baar baar jodte rehte hain.

Saare subset totals ki list kadam kadam banao. List [0] se shuru karo, khaali set ka total. Jab naya invoice x aata hai, har purana set x ko chhod sakta hai ya le sakta hai. Chhodne se purana total rehta hai. Lene se x judta hai. To nayi list purani list hai, uske baad purani list jisme har total me x juda ho:

```
sums = [0]
for each invoice x:
    size = length of sums
    for i from 0 to size - 1:
        append sums[i] + x to sums
answer YES if T is in sums, else NO
```

Chalo ise Example 2, amounts 2, 4, 8 aur T = 7 par chalate hain:

```
start:        [0]
after x = 2:  [0, 2]
after x = 4:  [0, 2, 4, 6]
after x = 8:  [0, 2, 4, 6, 8, 10, 12, 14]
```

List me 2^3 = 8 totals hain, har set ka ek, khaali set ke liye 0 samet. 7 usme nahi, to jawab NO. Example 1 ki aakhri list me 10 hai (5 + 5 se), to jawab YES.

Har set list me theek ek baar kyun hai? Pehle k invoices ke baad, list me un k me se chunne ke 2^k tareekon me se har ek ka ek total hai. Agla invoice ise dugna karta hai: har purana chunaav ek baar bina x ke aur ek baar x ke saath aata hai. Yahi pehle k + 1 invoices me se 2^(k + 1) chunaav hain. To saare n invoices ke baad list me saare 2^n subset totals hain.

Ye kitna kaam hai? Har total **1** addition se banta hai, ek pehle se maujood total se. 2^n totals hain, to banana 2^n − 1 additions leta hai, lagbhag 10^6. T dhoondhna aur 2^n steps leta hai. To method O(2^n) time hai, bitmask method ke O(2^n · n) se n guna kam. Keemat memory hai: hum saare 2^n totals rakhte hain, 8 bytes ke 1048576 numbers, lagbhag 8 MB. 256 MB ke saath ye theek hai.

Khaali set list me total 0 ki tarah hai. Kyunki T ≥ 1, ye kabhi match nahi kar sakta, to use hatane ki zaroorat nahi.

**Kaunsa type?** Total 20 · 10^9 = 2 · 10^10 tak ja sakta hai, aur T bhi itna bada ho sakta hai. `int` 2147483647 par rukta hai. 10^9 ke 3 invoices hi 3 · 10^9 dete hain, jo us seema se paar hai. C++ aur Java me agar totals `int` hon, to wo wrap around karte hain. Tab do cheezein bigadti hain. 2^31 se upar ka asli total kisi aur number ki tarah store hota hai, to bada T kabhi nahi milta aur code NO kehta hai. Usse bura, wrap hua total theek kisi chhote T par gir sakta hai. Jaise, 32-bit `int` me 5 · 10^9 5 · 10^9 − 2^32 = 705032704 ban jaata hai. To 10^9 ke 5 invoices aur T = 705032704 ke liye `int` version YES print karta hai, jabki koi set sach me utna nahi banata. Isliye `T`, amounts aur totals sab C++ me `long long` aur Java me `long` hain. Java me T ko `Integer.parseInt` se padhna bhi fail hota, isliye reference use `long` ki tarah padhta hai.

> **Note:** Ek item ka nahi, total ka type check karo. Har amount `int` me aata hai, par unme se 20 ka jod nahi. Poochhne wala sawaal hai "ye variable sabse badi kaunsi value rakh sakta hai?"

**Kya hum jaldi ruk sakte hain?** Haan: har naya total banate hi check karke T dikhte hi ruk sakte hain. YES cases me isse samay bachta hai. NO cases me waise bhi sab banana padta hai, to worst case O(2^n) hi rehta hai. Reference dono, yani 2 phases alag rakhta hai, kyunki wo padhne me aasaan hai.

**Teesra tareeka: recursion.** Tum ek function `go(i, total)` bhi likh sakte ho jo invoice i ke baare me faisla karta hai. Ye invoice chhodne ke liye `go(i + 1, total)` aur lene ke liye `go(i + 1, total + a[i])` call karta hai. Jab i n tak pahunchta hai, ye check karta hai ki total T ke barabar hai ya nahi. Calls 2^n leaves wala ek tree banate hain, har set ki ek leaf, to ye bhi O(2^n) leta hai aur call stack ke liye sirf O(n) memory. Ye doubling list wala hi idea hai, upar se neeche likha hua. Teeno, yani 3 versions n = 20 par pass hote hain, aur unme chunna pasand ki baat hai. Wo chuno jo tum time pressure me bina bugs ke likh sako.

## Code likho

Code se pehle sanity checks:

- Kya T **64-bit** number ki tarah padha aur rakha gaya? Ye 2 · 10^10 ho sakta hai.
- Kya subset totals bhi **64-bit** hain?
- Kya inner loop sirf **purane** size par chalta hai? Agar wo badhti length use karta, to wo un totals me bhi x jodta rehta jinme x pehle se hai, aur kabhi nahi rukta.
- Kya khaali set nuksaan nahi karta? Haan, kyunki T ≥ 1.

[[code-tabs]]

C++ aur Java code line by line ek jaisa hai. C++ `push_back` ke saath `vector<long long>` use karta hai, `reserve(1 << n)` ke baad taaki use kabhi move na hona pade. Java 2^n size ka `long[]` aur ek variable `size` use karta hai jo har invoice ke baad dugna hota hai. Python me list `append` se badhti hai, aur integers kabhi overflow nahi hote. JavaScript me totals 2^53 se neeche rehte hain, to seedha `Number` exact hai, `Float64Array` me rakha hua.

> **Note:** Inner loop se pehle `size` save karna hi poori trick hai. Loop x sirf un totals me jodta hai jo x ke aane se pehle the. Code me "har invoice zyada se zyada ek baar" ka yahi matlab hai.

## Jaancho aur seekho

Chalo code ko invoices 2, 3 aur 4 aur T = 9 par chalate hain, aur totals ki list ko dugna hote dekhte hain.

[[visual:invoices-dry-run]]

Invoice 2 ke baad list 0, 2 hai. Invoice 3 ke baad 0, 2, 3, 5. Invoice 4 ke baad 0, 2, 3, 5, 4, 6, 7, 9. Ye 8 totals hain, har set ka ek. Aakhri total, 9, teeno, yani 3 invoices lene se aata hai: 2 + 3 + 4 = 9. To jawab YES.

**Time complexity:** O(2^n): n = 20 par lagbhag 10^6 additions aur 10^6 comparisons. Bitmask brute force O(2^n · n) hai, lagbhag 2 · 10^7 steps, aur wo bhi pass hota hai.

**Space complexity:** totals ki list ke liye O(2^n), lagbhag 8 MB. Bitmask version ko sirf O(1) chahiye.

Dilchasp baatein:

- **n ne method chuna.** n ≤ 20 hume table ki "har subset" row me rakhta hai. Totals ki table ko doosri limit, T ≤ 2 · 10^10, ne rok diya.
- **Clever galat ho sakta hai.** Largest-first sab try karne se tez hai, par manmaane amounts ke liye sahi nahi.
- **Doubling kaam dobara use karta hai.** Har naya total ek purana total plus 1 amount hai, to koi total shuru se nahi banta.

Humne kaise test kiya:

- Bitmask brute force ne har chhota case jaancha, n 12 tak.
- Aise banaye cases jinme largest-first fail ho, greedy shortcut ko pakadte hain. Example 1 unme se ek hai.
- 10^9 ke paas ke bahut amounts aur 2^31 ke paar T wale cases `int` totals ko pakadte hain, aur ek case jahan wrap hua total theek T par girta hai, jhoothe YES ko pakadta hai.
- T ki badi values table-of-totals method ko crash karti hain, jise gigabytes chahiye honge.

Aam galtiyan:

- Sabse bade invoices pehle lena.
- T ya totals ko `int` me rakhna.
- T bahut bada hone par T + 1 slots ki table banana.
- Inner loop ko badhti list par chalne dena, jisse ek invoice kai baar judta hai.

Is chapter ki related samasyayein: `triple-sum-small` (ek aur samasya jahan n itna chhota hai ki sab try karna hi jawab hai) aur `square-tiles-count` (jahan n bahut bada hai, to limits O(1) ki taraf ishaara karti hain).

Interview follow-ups:

- **Agar n 40 ho to?** 2^40 lagbhag 10^12 hai: bahut dheema. Invoices ko 20 ke 2 hisson me baanto. Har hisse ke saare 2^20 totals ki list banao, ek list sort karo, aur doosre hisse ke har total s ke liye T − s binary search karo. Ise **meet in the middle** kehte hain, aur ye lagbhag 2^20 · 20 steps leta hai.
- **Agar amounts chhote hon, jaise T ≤ 10^5, aur n 1000 ho to?** Tab 2^n namumkin hai, par reachable totals ki table perfect hai: n · T = 10^8 simple steps aur 10^5 slots. Limits badal gayi, to method badalta hai.
- **Kaunse invoices pay hue, ye kaise print karein?** Bitmask version use karo aur match hue mask ke bits print karo. Doubling list me list me T ka index khud wahi mask hai: index ka bit j batata hai ki invoice j liya gaya ya nahi.
- **Kitne sets T banate hain?** Pehle match par rukne ki jagah matches gino. Doubling list me ye list me T kitni baar aata hai, wo ginti hai.

**Revision card:** n ≤ 20 → 2^n ≈ 10^6 subsets, to sab try karo: bitmask (2^n · n) ya doubling list (2^n). Totals 2 · 10^10 tak: `long long` / `long` lo. Largest-first 6, 5, 5 aur T = 10 par fail hota hai. Totals ki table ko T slots chahiye: sirf chhote T ke liye.

**Jab n chhota ho, sab try karo. Jab T chhota ho, totals ki table banao. Chunne se pehle dono limits padho.**
