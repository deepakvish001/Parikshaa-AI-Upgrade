## Samasya

**`n` laundry bags 1 washing machine share karte hain. Bag `i` `t[i]` minute leta hai aur `w[i]` students uska intezaar karte hain (`w[i]` 0 ho sakta hai). Agar bag `i` minute `C[i]` par ho jaata hai, to wo kul intezaar me `w[i] · C[i]` jodta hai. Sabse kam total wala order dhoondho, total aur order print karo, aur sabse kam total wale orders me se dictionary order me pehla print karo.**

```
Input:
6
3 1
1 2
4 0
2 4
6 3
2 1

Output:
66
2 4 5 6 1 3
```

Pehle bag 2 dho (1 minute, 2 students), phir bag 4 (2 minute, 4 students), phir bags 5, 6 aur 1, aur aakhir me bag 3, jiska koi intezaar nahi karta. Wo minute 1, 3, 9, 11, 14 aur 18 par khatam hote hain, aur total `2 · 1 + 4 · 3 + 3 · 9 + 1 · 11 + 1 · 14 + 0 · 18 = 66` hai. Bags 2 aur 4 total badle bina jagah badal sakte the, aur bags 5 aur 6 bhi; dictionary-order niyam har jodi me chhote bag number ko pehle rakhta hai.

## Samasya samjho

Turant code par mat koodo. Ye weighted cost aur tie rule wala scheduling problem hai, aur in 3 hisson me se har ek apne aap galat ho sakta hai. Chalo ek ek karke dekhte hain.

- **1 machine, ek baar me 1 bag, bina break.** Machine minute 0 par shuru hoti hai aur kabhi khaali nahi khadi rehti, to kisi bag ka finish time order me usse pehle ke aur khud uske saare bags ke times ka jod hai. Aakhri bag hamesha `t[1] + t[2] + ... + t[n]` par khatam hota hai, order chahe jo ho.
- **Bag ki cost `w[i] · C[i]` hai.** Ise aise socho ki `w[i]` students me se har ek apne bag ke hone tak minute gin raha hai. Bahut students wala bag har minute ke intezaar par zyada chot karta hai.
- **`w[i]` 0 ho sakta hai.** Hostel ki apni chaadaron ka koi intezaar nahi karta, to aisa bag finish time chahe jo ho 0 jodta hai. Phir bhi wo machine ka time leta hai, aur apne baad ke har bag ko der karata hai.
- **Order hum azaadi se chunte hain.** `n!` me se koi bhi order allowed hai. Output ke bag numbers asli numbers hain, 1 se `n` tak.
- **Hum 2 cheezein print karte hain:** sabse kam total, aur wo order jo us tak pahunchta hai.
- **Ties asli hain.** Same "har student par minute" wale 2 bags total badle bina swap ho sakte hain (kyun, ye dekhenge). Statement print karne wala order tay karta hai: **dictionary order me pehla**, baayein se bag numbers compare karke.

> **Note:** Interview me jab task kahe "ek order print karo", hamesha poochho "agar kai orders barabar achhe hon to?". Agar koi niyam nahi, to koi bhi sabse achha order maana jaata hai aur checker ko use test karna padta hai. Yahan niyam tay hai, to output unique hai, par tumhare code ko theek wahi order banana hai, bas koi bhi sabse achha nahi.

Hal ka dhaancha, hal jaane se pehle:

```
read n and the bags -> sort the bag numbers by some rule -> walk the order, add up w · finish time -> print total and order
```

Hume abhi niyam nahi pata. Use dhoondhna, saabit karna aur comparison ko safe tareeke se code karna hi poora problem hai.

### Input ke sawaal

- Kitne bags? **1 se 10^5 tak.** To `n = 1` ho sakta hai (akela order `1` hai), aur upar ke kinaare par O(n^2) idea bahut slow hai.
- Ek bag kitna time le sakta hai? **1 se 10^4 minute tak.** Kabhi 0 nahi, jo comparison ke liye maayne rakhta hai, jaisa dekhenge.
- Har bag par kitne students? **0 se 10^4 tak.** 0 allowed hai, aur uska matlab hai "koi intezaar nahi karta".
- Kya 2 bags bilkul same ho sakte hain? **Haan.** Tab wo pakka tie hain, aur chhota number pehle jaata hai.
- Kya input kisi tarah sorted hai? **Nahi.**

### Output ke sawaal

- Pehli line me kya hai? **Sabse kam kul intezaar,** student-minutes ki ek poori ginti.
- Wo kitna bada ho sakta hai? Aakhri bag zyada se zyada `10^5 · 10^4 = 10^9` minute par khatam hota hai. Har finish time zyada se zyada utna hai, to total zyada se zyada `10^4 · 10^5 · 10^9 = 10^18` hai; asal me, kyunki finish times ek ek bag karke badhte hain, tests ka sabse bada total lagbhag `2.4 · 10^17` hai (10^4 minute aur 10^4 students wale 70,000 bags). **Isse 64 bits chahiye:** C++ me `long long`, Java me `long`. Ye phir bhi fit hota hai, kyunki `2^63 - 1` lagbhag `9.2 · 10^18` hai.
- Doosri line me kya hai? **`1..n` ka ek permutation,** dhulai ka order.
- Kya total 0 ho sakta hai? **Haan,** jab har `w[i] = 0`. Tab har order sabse achha hai, aur dictionary order me pehla `1 2 ... n` hai.

### Yahan "dictionary order me pehla" ka matlab

2 orders ko baayein se position dar position compare karo. Pehli position jahan wo alag hon, wahan jis order me chhota bag number hai wo pehle aata hai. To `2 4 5 6 1 3` `4 2 5 6 1 3` se pehle aata hai (position 1: 2 < 4), aur `2 4 5 6 1 3` `2 4 6 5 1 3` se pehle aata hai (position 3: 5 < 6). Ye dictionary me shabd sort karne jaisa hi hai, bag numbers letters ki jagah.

Ab hume task pata hai. Chalo hal dhoondhte hain.

## Hal tak pahuncho

Chalo kuch chhote cases haath se karte hain. Kyunki sirf order maayne rakhta hai, chhote cases har order aazma kar jaanchna aasaan hai.

**Example 1:** bags `(2, 1)` aur `(3, 6)`, `(t, w)` ki tarah likhe → `23`, order `2 1`.

**Kyun ye example?** Ye sabse chhota case hai jahan seedha chunaav galat hai. Bag 1 jaldi hai, par bag 2 ke 6 students hain. Pehle bag 1: `1 · 2 + 6 · 5 = 32`. Pehle bag 2: `6 · 3 + 1 · 5 = 23`. Sirf 2 orders ke saath hum sab kuch dekh sakte hain.

**Example 2:** Sample 1, 6 bags → `66`, order `2 4 5 6 1 3`.

**Kyun ye example?** Isme ties ki 2 jodiyan hain (bags 2 aur 4, bags 5 aur 6), to tie rule do baar maayne rakhta hai. Isme ek bag hai jiska koi intezaar nahi karta (bag 3). Aur iske numbers itne chhote hain ki total haath se jaancha ja sake.

**Example 3:** bags `(4, 0)`, `(1, 0)`, `(2, 0)` → `0`, order `1 2 3`.

**Kyun ye example?** Har order ki cost 0 hai. Ye tie rule ko uske sabse shuddh roop me jaanchta hai, aur ye bhi ki jab har `w` 0 ho to hal crash ya gadbad na kare.

**Example 4:** bags `(6, 3)`, `(2, 1)`, `(4, 2)` → `50`, order `1 2 3`.

**Kyun ye example?** Saare 3 bags ke har student par minute same hain, 2. Wo bahut alag dikhte hain (6, 2 aur 4 minute), phir bhi har order same total deta hai, 50. To order `1 2 3` hona chahiye, dictionary order me pehla. Jo hal "sabse chhota pehle" sort karta hai wo same total ke saath `2 3 1` print karega aur phir bhi galat hoga.

**Example 5:** bags `(5, 2)`, `(4, 2)`, `(1, 1)` → `31`, order `3 2 1`.

**Kyun ye example?** Har student par minute 2.5, 2 aur 1 hain. Integer division me `5 / 2` aur `4 / 2` dono 2 hain, to integers se divide karne wala hal ek aisa tie dekhta hai jo hai hi nahi aur bag 1 ko bag 2 se pehle rakhta hai, jiski cost 31 ki jagah 33 hai. Ye is baat ka test hai ki hum kaise compare karte hain, is baat ka nahi ki kya compare karte hain.

Chalo shuru se Example 5 haath se karte hain, har order aazma kar. 3 bags ke saath 6 orders hain. Finish times `t` ke running sums hain.

- `1 2 3`: finish 5, 9, 10. Total `2 · 5 + 2 · 9 + 1 · 10 = 10 + 18 + 10 = 38`.
- `1 3 2`: finish 5, 6, 10. Total `2 · 5 + 1 · 6 + 2 · 10 = 10 + 6 + 20 = 36`.
- `2 1 3`: finish 4, 9, 10. Total `2 · 4 + 2 · 9 + 1 · 10 = 8 + 18 + 10 = 36`.
- `2 3 1`: finish 4, 5, 10. Total `2 · 4 + 1 · 5 + 2 · 10 = 8 + 5 + 20 = 33`.
- `3 1 2`: finish 1, 6, 10. Total `1 · 1 + 2 · 6 + 2 · 10 = 1 + 12 + 20 = 33`.
- `3 2 1`: finish 1, 5, 10. Total `1 · 1 + 2 · 5 + 2 · 10 = 1 + 10 + 20 = 31`.

Sabse kam total 31 hai, order `3 2 1` ke saath: har student par sabse kam minute pehle (1, phir 2, phir 2.5). Integer-division wala hal bags 1 aur 2 ko bag 3 ke peeche number order me rakhta hai, to wo 33 ke saath `3 1 2` print karta hai. Ye bhi dekho ki 33 total wale 2 orders me har student par minute ke "galat" order me theek 1 jodi bags hai, jabki sabse bure order, 38 wale `1 2 3`, me saari 3 jodiyan ulti hain. Har ulti jodi kuch keemat leti lagti hai. Ye ek mazboot ishaara hai, aur neeche ka proof ise exact banata hai.

Observations:

- **Aakhri finish time tay hai.** Sirf pehle walon ka order badalta hai, to sawaal ye hai ki kaunse bags "shuru ke minute lein".
- **Jaldi wale bags pehle jaana chahte hain, aur bhaari bags bhi.** Jaldi wala bag apne peeche walon ko thoda hi der karata hai. Bahut students wala bag apna finish time chhota chahta hai. Sahi niyam ko dono ko tolna hoga.
- **2 padosiyon ko swap karna sirf un 2 bags ko badalta hai.** Unse pehle ka har bag same samay par khatam hota hai, aur unke baad ka har bag bhi, kyunki wo 2 milkar wahi `t[a] + t[b]` minute lete hain. Isse padosi swaps naapna aasaan hai, aur yahi proof ki chaabi hai.
- **Kam se kam O(n log n) lagta hai.** Jawab ek order hai, aur order banane ka natural tareeka sort hai.

### Do lalchane wale greedy aur unke counter-examples

**Lalchane wala greedy 1: "sabse chhota bag pehle."** Jab har bag ke students ki ginti same ho tab ye sahi jawab hai, aur zyaadatar logon ka pehla idea yahi hai: jaldi walon ko raaste se hatao.

Example 1, `(2, 1)` aur `(3, 6)` par: sabse chhota pehle bag 1 ko pehle dhota hai, total 32. **Lekin ye galat jawab hai!** Pehle bag 2 23 deta hai. Jab bag 1 pehle jaata hai to bag 2 ke 6 students me se har ek 2 extra minute wait karta hai (12 student-minutes gaye), jabki jab bag 2 pehle jaata hai to bag 1 ka akela student sirf 3 extra minute wait karta hai (3 student-minutes gaye). **Seekh: jo niyam 2 numbers me se sirf 1 ko dekhta hai wo tab sahi nahi ho sakta jab dono numbers maayne rakhte hon. Poochho ki jab 2 items jagah badalte hain to kya khote ho aur kya paate ho.**

**Lalchane wala greedy 2: "sabse zyada students pehle."** Ulta idea: sabse badi bheed ko pehle serve karo. Bags `(10, 2)` aur `(1, 1)` aazmao. Sabse zyada students pehle bag 1 ko pehle dhota hai: `2 · 10 + 1 · 11 = 31`. **Lekin ye galat jawab hai!** Pehle bag 2: `1 · 1 + 2 · 11 = 23`. Jab bag 2 pehle jaata hai to bag 1 ke 2 students bas 1 extra minute wait karte hain (2 student-minutes), par jab bag 1 pehle jaata hai to bag 2 ka student 10 extra minute wait karta hai (10 student-minutes). **Seekh: upar wali hi. Koi akela number tay nahi karta; unke beech ka len-den karta hai.**

Dono seekh ek hi kadam ki taraf ishaara karti hain: 2 padosi bags dekho aur theek theek nikaalo ki swap ki keemat kya hai. Ye hum optimal hisse me karenge. Pehle, safe slow tareeke.

### Brute force

Har order aazmao. Har order ke liye us par ek baar chalo, running finish time rakho, aur har bag ke liye `w · finish` jodo. Sabse kam total rakho; sabse achhon me dictionary order ka pehla order paane ke liye, orders ko dictionary order me dekho aur best ko sirf strictly chhote total par badlo.

```
best = infinity
for each order p of 1..n, in dictionary order:
    time = 0, total = 0
    for each bag j in p:
        time += t[j]
        total += w[j] * time
    if total < best: best = total, bestOrder = p
print best, bestOrder
```

Ye saaf taur par sahi hai: ye har order dekhta hai. Python ka `itertools.permutations` sorted list ke orders ko khud hi dictionary order me deta hai, jo tie rule ko automatic bana deta hai.

Ye kitna slow hai? `n!` orders hain, har ek `n` steps ka. 8 bags ke liye ye `40320 · 8` hai, lagbhag `3 · 10^5` steps, theek. 12 bags ke liye lagbhag `5.7 · 10^9`. 20 bags ke liye `20!` lagbhag `2.4 · 10^18` hai. Ye chhote tests ka checker hai aur kuch nahi.

### Better

Ek zyada samajhdaar slow idea: order ek ek bag karke banao. Bags ko number order me lo, aur har naye bag ko **wahan rakho jahan wo ab tak bane order me sabse kam intezaar jode**. Agar bag `j` position `p` par jaata hai (current order ke pehle `p` bags ke baad), to:

- bag `j` `(time of the first p bags) + t[j]` par khatam hota hai, aur uska `w[j]` guna jodta hai;
- position `p` ke baad ka har bag `t[j]` minute baad khatam hota hai, aur `t[j] · (students of the bags after p)` jodta hai.

Positions par 0 se end tak running "time before" aur "students after" ke saath chalo, aur sabse sasti chuno. Barabar sasti positions me se **aakhri** chuno: tab jo bag pehle ke bags se tie karta hai wo unke peeche jaata hai, jo chhote numbers ko pehle rakhta hai.

Ye asal me sahi hai (jo order ye banata hai wo theek wahi sorted order nikalta hai jo hum abhi dhoondhne wale hain), par har insertion list ko scan karta hai aur phir jagah banane ke liye shift karta hai, `n` bags me se har ek ke liye `O(n)` kaam. `10^5` bags ke liye ye lagbhag `n^2 / 2 = 5 · 10^9` steps hain. Iska hamara C++ version aise test par 16 seconds se zyada leta hai, 1 second ki limit ke saamne. Bahut slow, par ye ishaara deta hai ki har bag ki baaki ke beech ek "sahi jagah" hai, aur sahi jagah wahi hai jo sort dhoondhta hai.

### Optimal

**Kadam 1: 2 padosiyon ko swap karne ki keemat kya hai?** Koi bhi order lo, aur 2 bags `a` aur `b` theek bagal bagal, `a` pehle. `S` unse theek pehle wale bag ka finish time ho (agar koi nahi to 0). Tab:

- `a` pehle: `a` `S + t[a]` par aur `b` `S + t[a] + t[b]` par khatam hota hai. Unki cost `w[a] · (S + t[a]) + w[b] · (S + t[a] + t[b])` hai.
- `b` pehle: `b` `S + t[b]` par aur `a` `S + t[b] + t[a]` par khatam hota hai. Unki cost `w[b] · (S + t[b]) + w[a] · (S + t[a] + t[b])` hai.

Har doosra bag achhoota hai: pehle wale pehle jaise khatam hote hain, aur baad wale dono tarah `S + t[a] + t[b]` par shuru hote hain. 2 costs ghataao. `S` wale hisse kat jaate hain (dono me `(w[a] + w[b]) · S` hai), `w[a] · t[a]` aur `w[b] · t[b]` wale hisse kat jaate hain, aur jo bachta hai wo hai:

```
cost(a first) - cost(b first) = w[b] · t[a] - w[a] · t[b]
```

To **`a` pehle theek tab behtar hai jab `t[a] · w[b] < t[b] · w[a]`**, `>` hone par bura, aur wo 2 barabar hone par same. Jab dono `w` positive hon, dono taraf `w[a] · w[b]` se divide karne par ye `t[a] / w[a] < t[b] / w[b]` ban jaata hai: **har intezaar karne wale student par kam minute wala bag pehle jaata hai.** Example 1: `2 / 1 = 2` ke saamne `3 / 6 = 0.5`, to bag 2 pehle jaata hai. Cost ka farak `6 · 2 - 1 · 3 = 9` hai, jo theek `32 - 23` hai.

**Kadam 2: padosiyon se poore order tak.** Order ko "sorted" kaho agar har bag ka ratio `t / w` agle bag ke ratio se zyada na ho (`w = 0` wale bag ka ratio "infinity" hai, har real ratio se bada, aur aise 2 bags barabar gine jaate hain). Ab koi bhi order lo jo sorted nahi. Tab kahin 2 padosi `a, b` order se bahar hain: `t[a] · w[b] > t[b] · w[a]`. Unhe swap karo. Kadam 1 se, total strictly ghat-ta hai. Ye karte raho; ye bubble sort hai, aur ye seemit swaps ke baad rukta hai kyunki har swap 1 ulti jodi theek karta hai. Aakhri nateeja ek sorted order hai, shuru se chhote total ke saath.

To **har order jo sorted nahi use strictly behtar banaya ja sakta hai**, matlab **har sabse achha order sorted hai**. Aur saare sorted orders ka total same hai: 2 sorted orders sirf is baat me alag hain ki barabar ratios wale bags kaise rakhe gaye, aur barabar padosiyon ko swap karna total ko 0 badalta hai (phir Kadam 1), to ek ko bina keemat doosre me badla ja sakta hai. Isliye: **`t / w` se sort karna ek sabse achha order deta hai, aur sabse achhe orders theek sorted wale hain.**

Ye apne "adjacent" roop me **exchange argument** hai: humne greedy ko seedha kisi optimal hal se compare nahi kiya. Humne dikhaya ki koi bhi order padosi swaps se greedy ke order ki taraf dhakela ja sakta hai jo use kabhi bura nahi banate.

**Kadam 3: bina divide kiye compare karna.** Hume kabhi `t / w` nahi nikaalna chahiye:

- **`w` 0 ho sakta hai.** Integer arithmetic me `t / 0` program crash kar deta hai (C++ me ye undefined hai aur aam taur par signal se use maar deta hai). Floating point me ye infinity deta hai, jo yahan sanyog se sahi jawab hai, par us par bharosa karna kamzor hai.
- **Integer division kaat deta hai.** `5 / 2 = 2` aur `4 / 2 = 2`, to bags `(5, 2)` aur `(4, 2)` tie dikhenge, jabki unke ratios 2.5 aur 2 hain. Example 5 par ye 31 ke saath `3 2 1` ki jagah 33 ke saath `3 1 2` print karta hai.
- **Floating point paas paas ke ratios dhundhla sakta hai.** `t, w ≤ 10^4` ke saath, 2 alag ratios me kam se kam `1 / (10^4 · 10^4) = 10^-8` ka farak hai, aur ek `double` lagbhag 16 significant digits rakhta hai, to in limits par doubles asal me chal jaayenge. Par iske liye har baar aisa argument chahiye, aur bade numbers par ye toot jaata hai.

Cross-product test `t[a] · w[b] < t[b] · w[a]` me inme se koi masla nahi. Dono taraf `10^4 · 10^4 = 10^8` tak ke poore numbers hain. Ye `w = 0` ko sahi sambhaalta hai: agar `w[a] = 0` aur `w[b] > 0`, to test `t[a] · w[b] < 0` hai, jo false hai, aur ulta test `t[b] · 0 < t[a] · w[b]` true hai, to jiska koi intezaar nahi karta wo bag baad me jaata hai. Agar dono `w` 0 hain, dono taraf 0: ek tie. Ye theek "infinity barabar infinity" hai.

**Kya ye sahi sort order hai?** Sort ko aisa comparison chahiye jo kabhi khud ko na kaate: agar `a` `b` se pehle aur `b` `c` se pehle, to `a` `c` se pehle aana chahiye. Cross-product test bhes badla hua ratio test hai, aur ratios bas ek line par numbers hain (end me infinity ke saath), to ye consistent hai. Ek case ise tod deta: `t = 0` **aur** `w = 0` wala bag. Har doosre bag ke saath uske cross products `0 · w = 0` aur `t · 0 = 0` hain, to wo sabse "tie" karta, jabki baaki aapas me tie nahi karte. Isiliye is problem me `t ≥ 1` maayne rakhta hai: aisa bag ho hi nahi sakta. (Agar ho sakta, to wo kuch cost nahi karta aur kisi ko der nahi karata, aur kahin bhi ja sakta.)

**Kadam 4: tie rule.** Sabse achhe orders me se dictionary order me pehla kaun aata hai? Sabse achhe orders sorted orders hain. Unme se har ek me sabse chhote ratio ke bags pehle aate hain, ek block ki tarah, phir agla ratio, aur aise hi; sirf barabar ratios ke har block ke **andar** ka order azaad hai. Dictionary order me pehla aane ke liye, pehli position par pehle block ka sabse chhota number hona chahiye, agli position par agla sabse chhota, aur aise hi block ke end tak, phir agle block ke liye bhi wahi. Yaani: **ratio se sort karo, aur ties ko chhote bag number se todo.** Code me index ko comparison ki doosri key ki tarah jodo.

Chalo ise Sample 1 par chalaate hain. Bags apne ratios ke saath:

| bag | t | w | t / w |
|---|---|---|---|
| 1 | 3 | 1 | 3 |
| 2 | 1 | 2 | 0.5 |
| 3 | 4 | 0 | infinity |
| 4 | 2 | 4 | 0.5 |
| 5 | 6 | 3 | 2 |
| 6 | 2 | 1 | 2 |

Sorted, ties number se: 2, 4 (ratio 0.5), 5, 6 (ratio 2), 1 (ratio 3), 3 (infinity). Dhulai:

| dhulai | bag | t | finish | w | jodta | total |
|---|---|---|---|---|---|---|
| 1 | 2 | 1 | 1 | 2 | 2 | 2 |
| 2 | 4 | 2 | 3 | 4 | 12 | 14 |
| 3 | 5 | 6 | 9 | 3 | 27 | 41 |
| 4 | 6 | 2 | 11 | 1 | 11 | 52 |
| 5 | 1 | 3 | 14 | 1 | 14 | 66 |
| 6 | 3 | 4 | 18 | 0 | 0 | 66 |

Total 66 hai aur order `2 4 5 6 1 3` hai, jaisa socha tha. Chalo ek jodi par tie wala daava jaanchte hain: bags 5 aur 6 swap karo. Tab bag 6 5 par khatam hota hai (5 jodta hai), aur bag 5 11 par (33 jodta hai), to wo 2 `27 + 11 = 38` ki jagah 38 jodte hain. Same, jaisa Kadam 1 ne vaada kiya tha, kyunki `6 · 1 = 2 · 3`.

Example 4, `(6, 3)`, `(2, 1)`, `(4, 2)` par: har cross product barabar hai (`6 · 1 = 2 · 3`, `6 · 2 = 4 · 3`, `2 · 2 = 4 · 1`), to saare 3 bags tie karte hain, aur order `1 2 3` hai, finish times 6, 8, 12 aur total `3 · 6 + 1 · 8 + 2 · 12 = 18 + 8 + 24 = 50` ke saath. Chalo ek aur order, `2 3 1`, se dobara jaanchte hain: finish 2, 6, 12, total `1 · 2 + 2 · 6 + 3 · 12 = 2 + 12 + 36 = 50`. Same. Chhote examples dobara jaanchna sasta hai, to jab bhi "saare ties ki keemat same hai" jaisa daava ho, unhe dobara jaancho.

**Ek aur proof: har jodi apne aap me.** Isi niyam ko dekhne ka ek doosra tareeka hai, aur ye jaanne laayak hai kyunki ye samjhaata hai ki local niyam global *kyun* hai. Bag ka finish time usse pehle ke aur khud uske bags ke times ke jod ki tarah likho. Tab total hai

```
total = (w[1] · t[1] + ... + w[n] · t[n]) + (sum over every pair where x is washed before y of t[x] · w[y])
```

Pehla hissa har order ke liye same hai: har bag hamesha apni dhulai ka intezaar karta hai. Doosre hisse me bags ki har jodi ka 1 term hai, aur wo term `t[x] · w[y]` hai, jahan `x` un 2 me se wo hai jo pehle dhulta hai: doosre bag ke students pehle bag ke minuton ka intezaar karte hain. Jodi `a, b` ke liye term `t[a] · w[b]` hai agar `a` pehle jaaye aur `t[b] · w[a]` agar `b` pehle jaaye. To total tab sabse chhota hai jab **har jodi** apne 2 sambhav terms me se chhota le, aur ratio order ek hi samay par saari jodiyon ke liye theek yahi karta hai: `a` `b` se pehle jaata hai jab bhi `t[a] · w[b] < t[b] · w[a]`. Koi order kisi ek jodi par bhi behtar nahi kar sakta, to koi total me bhi behtar nahi kar sakta. Jab 2 terms barabar hon, jodi ko farak nahi padta, aur yahi tie hai. Example 5 par 3 jodiyon ke terms hain `5 · 2 = 10` ke saamne `4 · 2 = 8`, `5 · 1 = 5` ke saamne `1 · 2 = 2`, aur `4 · 1 = 4` ke saamne `1 · 2 = 2`; order `3 2 1` 8, 2 aur 2 leta hai, aur `1 · 1 + 2 · 4 + 2 · 5 + 8 + 2 + 2 = 31`.

**Ek tasveer jo madad karti hai.** Har bag ko ek rectangle ki tarah draw karo: chaudai `t` (uske minute) aur oonchai `w` (uske students). Rectangles ko dhulai ke order me baayein se daayein jamaao. Bag ka intezaar uski oonchai guna uske rectangle ka daaya kinaara hai. Total ek "seedhi" ke neeche ka area hai: har student ek horizontal patti hai jo minute 0 se uske bag ke hone tak chalti hai. 2 padosiyon ko swap karna sirf 2 rectangles hilata hai. Khade, patle rectangles (kam minute, bahut students: chhota `t / w`) pehle aane chahiye, kyunki unki pattiyan bahut aur chhoti hain. Yahi tasveer "sabse chhota pehle" ko sahi banati hai jab saari oonchaiyan barabar hon.

> **Note:** "Sabse achha order dhoondho" wale problems ke liye adjacent exchange sabse kaam ka proof auzaar hai. 2 padosiyon ko swap karne ki keemat nikaalo. Agar us keemat ka sign sirf un 2 items par depend karta hai (is par nahi ki wo kahan khade hain ya pehle kya hai), to tumhare paas sort key hai, aur bubble sort ka tark local niyam ko global bana deta hai. Agar sign position par depend karta hai, to seedha sort nahi chalega, aur problem ko doosra idea chahiye.

**Complexity ke dabbe.** Brute force `O(n! · n)` hai, aur insertion idea `O(n^2)`. Behtar kya ho sakta hai? Jawab ek order hai, aur Kadam 2 kehta hai ki sabse achhe orders theek sorted wale hain, to sort ke saath `O(n log n)` natural target hai. Sort ke baad total 1 pass hai, `O(n)`. Kya hum `O(n log n)` ko hara sakte hain? Output khud `n` items ka kisi bhi comparison se sorted order hai, aur aam taur par uski keemat `O(n log n)` comparisons hai, to yahi sahi dabba hai.

## Code likho

Agar 4 kadam saaf hain, to code ek dhyaan se likhe comparator wala sort aur ek chhota loop hai. Pehle sanity checks:

- Kya hum **bag numbers** (indexes) sort karte hain, sirf `(t, w)` values nahi? Output ke liye hume numbers chahiye.
- Kya comparison `t[a] · w[b] < t[b] · w[a]` hai, kahin koi division nahi?
- Kya cross products aise type me nikle hain jo `10^8` rakh sake? (Yahan `int` chal jaata, par 64-bit sawaal hi hata deta hai.)
- Barabar cross products par kya chhota index jeet-ta hai? Iske bina ties ka order sort par depend karta hai, aur `std::sort` aur C ka `qsort` stable nahi hain.
- Kya comparison strict hai? C++ comparator ko barabar elements ke liye `false` lautana chahiye; ties par `true` lautana `std::sort` ko tod deta hai.
- Kya finish time aur total 64-bit hain? Kya `w[j] * time` 64 bits me nikalta hai (nikalta hai, agar `w` aur `time` `long long` hain)?
- Kya output bag numbers 1 se print karta hai (`index + 1`), 1 line par, spaces se alag?

**C++.**

```cpp
vector<int> order(n);
iota(order.begin(), order.end(), 0);
// a goes first when t[a] / w[a] < t[b] / w[b], compared without division:
// t[a] * w[b] < t[b] * w[a]. Equal ratios keep the smaller bag number first.
sort(order.begin(), order.end(), [&](int a, int b) {
    long long x = t[a] * w[b], y = t[b] * w[a];
    if (x != y) return x < y;
    return a < b;
});
long long time = 0;    // the minute the machine finishes the current bag
long long total = 0;   // student-minutes of waiting so far
for (int k = 0; k < n; k++) {
    int j = order[k];
    time += t[j];
    total += w[j] * time;
}
```

`iota` `order` ko `0, 1, ..., n - 1` se bharta hai. Lambda `t` aur `w` ko reference se capture karta hai. Kyunki index doosri key hai, sort ke liye koi 2 bags kabhi "barabar" nahi, to `std::sort` (jo stable nahi) theek ek nateeja deta hai. Sirf cross-product test ke saath `stable_sort` bhi chalega, kyunki indexes badhte order me shuru hote hain.

**Java.**

```java
Integer[] order = new Integer[n];
for (int i = 0; i < n; i++) order[i] = i;
// a goes first when t[a] / w[a] < t[b] / w[b], compared without division:
// t[a] * w[b] < t[b] * w[a]. Equal ratios keep the smaller bag number first.
Arrays.sort(order, (a, b) -> {
    long x = t[a] * w[b], y = t[b] * w[a];
    if (x != y) return Long.compare(x, y);
    return Integer.compare(a, b);
});
long time = 0;    // the minute the machine finishes the current bag
long total = 0;   // student-minutes of waiting so far
for (int k = 0; k < n; k++) {
    int j = order[k];
    time += t[j];
    total += w[j] * time;
}
```

Java comparator ke saath sirf objects sort kar sakta hai, to `order` ek `Integer[]` hai, `int[]` nahi. Ye sort stable hai, to Java me index tie-break sach me zaroori nahi, par use likhna niyam ko dikhata hai aur agar koi sort badle to code ko sahi rakhta hai. `Long.compare(x, y)` `return (int) (x - y)` se zyada safe hai, jo cast hone par overflow ho sakta hai. `t` aur `w` `long[]` hain, to `t[a] * w[b]` ek `long` product hai.

**Brute force ke khilaaf test karo.** Sort ko har-order-aazmao brute force se 6 bags tak ke random cases par compare karo, `t` `1..6` me aur `w` `0..4` me. Chhoti ranges se ties aur zero weights aam ho jaate hain, aur wahi jagah hai jahan order galat hota hai. Hamare runs me aise saikdon cases mile, dictionary-order niyam ke saath, jo brute force ko bina kisi madad ke `itertools.permutations` se milta hai.

[[code-tabs]]

C version indexes ko `qsort` aur ek aise comparison se sort karta hai jo `t` aur `w` ke liye global arrays use karta hai, wahi index tie-break ke saath (`qsort` stable nahi). Wo print karne se pehle order wali line 1 buffer me banata hai. JavaScript version cross products ke liye plain numbers use karta hai, jo `10^8` tak exact hain, aur finish time aur total ke liye `BigInt`, kyunki total `2^53` se aage ja sakta hai, jo sabse bada poora number hai jise JavaScript number theek theek rakhta hai.

## Jaancho aur seekho

Chalo code ko Sample 1 par chalaate hain. Sort order `2 4 5 6 1 3` deta hai; hum loop ko us order me bags dhote, finish time aur running total ke saath, dekhte hain.

[[visual:dhobi-order-dry-run]]

Finish times 1, 3, 9, 11, 14 aur 18 hain. Bags 2, 12, 27, 11, 14 aur 0 jodte hain. Program 66 aur phir `2 4 5 6 1 3` print karta hai.

**Time complexity:** sort ke liye O(n log n), har comparison par O(1) kaam ke saath, aur total aur output ke liye O(n). `n = 10^5` ke liye ye lagbhag `1.7 · 10^6` comparisons hain, insertion idea ke `5 · 10^9` steps ke saamne aur brute force ke kahin zyada ke saamne.

**Space complexity:** bags aur order ke liye O(n).

Dilchasp observations:

- **2 items ke swap ne poora order bata diya.** Padosiyon ko swap karne ki keemat, `w[b] · t[a] - w[a] · t[b]`, is par depend nahi karti thi ki wo kahan khade hain. Yahi azaadi sort key ko sambhav banati hai.
- **Key ek ratio hai, aur ratios cross-multiply karke compare hote hain.** Jab bhi greedy key ek fraction ho, safe code divide ki jagah multiply karta hai. Ye zeros sambhaalta hai aur rounding se bachta hai.
- **0 ke weights "infinity" par baithte hain.** Wo bina kisi special case ke cross-product test se nikal aate hain, jab tak kisi item ke dono numbers 0 na hon.
- **Ties problem ki property hain, sort ki nahi.** Barabar ratios sach me barabar totals dete hain. Statement ka tie rule un orders me se 1 chunta hai, aur index tie-break theek wahi banata hai.
- **"Sabse chhota pehle" `w = 1` wala special case hai.** Saare weights barabar hon to `t[a] · 1 < t[b] · 1` bas `t[a] < t[b]` hai. General niyam me seedha niyam shaamil hai, jo kisi bhi generalisation ke liye achha sanity check hai.

Humne kaise test kiya:

- Har-order-aazmao brute force ne har chhota test jaancha (8 bags tak), tie rule ke saath.
- Sirf kuch alag ratios wale tests, aur ek test jisme saare `10^5` bags 1 ratio share karte hain, ties ka aisa order pakadte hain jo dictionary order me pehla nahi (index tie-break ke bina unstable sort).
- `w = 0` wale bags, aur ek test jisme har `w` 0 hai, zero se division aur bina intezaar wale bags ki galat jagah pakadte hain.
- Lambe bhaari bags ke saath mile chhote halke bags "sabse chhota pehle" aur integer division ko pakadte hain.
- `10^4` minute aur `10^4` students wale 70,000 bags lagbhag `2.4 · 10^17` ka total dete hain, jo `int` total ko pakadta hai.
- `10^5` bags insertion idea ko time limit se bahut aage chala dete hain.

Aam galtiyan:

- Sirf `t` se, ya sirf `w` se sort karna.
- `t / w` ko integers me nikaalna (kaatna, aur `w = 0` par crash).
- Koi tie-break nahi, to barabar ratios us order me aate hain jisme sort unhe chhod de.
- C++ comparator jo barabar elements ke liye `true` lautaye (`<` ki jagah `<=`), jo `std::sort` ko tod deta hai aur crash bhi kara sakta hai.
- `int` finish time ya total.
- 0-based indexes print karna, ya bag numbers ki jagah `t` values print karna.

Is chapter ke related problems: `two-centre-exam-allotment` (2 costs ke farak se sort, exchange se saabit), `cheapest-pairing-of-rates` (2 jodiyon par exchange argument jo sort tak le jaata hai), `most-shows-one-hall` (lesson ka pehla greedy, unique output ke liye apne tie rule ke saath) aur `distinct-count-sweets-box` (ek exchange jo kisi bhi achhe jawab ko sorted order me laata hai, phir "aage hi rehta hai" wala kadam).

Interview follow-ups:

- **Agar saare `w` 1 hon to?** Tab niyam "sabse chhota pehle" hai, aur total saare finish times ka jod hai. Bahut se textbook scheduling sawaal yahi case hain.
- **Agar bag sirf aane ke baad shuru ho sake (release times)?** Tab machine ko wait karna pad sakta hai, ek padosi swap sabka start time badal sakta hai, aur adjacent-exchange argument toot jaata hai. Weights aur release times ke saath problem aam taur par mushkil maana jaata hai; rokne ki ijaazat aur saare weights 1 ke saath, "sabse kam bacha time pehle" chalta hai, aur use heap chahiye (S5).
- **Agar 2 machines hon to?** Saare weights 1 hone par bhi, sabse achha order alag kism ka sawaal hai (kaunsa bag kis machine par jaaye). Weights ke saath koi seedha sort ise hal nahi karta.
- **Agar kuch bags doosron se pehle aane chahiye (PT kit se pehle school uniforms ka bag)?** Aise niyamon ki chains ke liye ek khoobsurat extension hai jo chain ko jode hue `t` aur `w` wale 1 "super bag" me mila deta hai; general niyamon ke liye problem mushkil ho jaata hai.
- **Agar cost bag ke shuru hone tak ka intezaar gine, khatam hone tak ka nahi?** Start time finish time minus `t[i]` hai, to har order ke liye total tay rakam `w[1] · t[1] + ... + w[n] · t[n]` se ghat jaata hai. Sabse achha order wahi hai.
- **Agar numbers `10^9` tak hote to?** Tab cross products `10^18` tak pahunchte, jo signed 64-bit integer me abhi bhi fit hai, par total nahi hota: use 128-bit arithmetic chahiye (C++ me `__int128`, Java me `BigInteger`), ya problem use kisi prime modulo maangta.

**Revision card:** adjacent exchange: padosi `a, b` ko swap karna total ko `w[b] · t[a] - w[a] · t[b]` badalta hai; to `a` pehle tabhi jab `t[a] · w[b] < t[b] · w[a]` (sabse chhota `t / w` pehle, `w = 0` aakhir me); us cross product se indexes sort karo, ties chhote index se (dictionary order me pehla order); `w · finish` ko 64 bits me jodo; O(n log n); jaal: sabse chhota pehle, sabse bhaari pehle, divide karna, tie-break nahi, `int`.

**Cheezon ka sabse achha order dhoondhne ke liye, 2 padosiyon ko swap karo aur theek theek nikaalo ki kya badalta hai: agar jawab sirf un 2 items par depend karta hai, to wo sort key hai, aur exchange argument us 2-item wale sach ko poore order ke proof me badal deta hai.**
