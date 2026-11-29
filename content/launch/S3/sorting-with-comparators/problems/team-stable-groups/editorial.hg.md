## Samasya

**Players ko club by club print karo, clubs sheet par pehli appearance ke order me; club ke andar zyada rating pehle; barabar ratings sheet ka order rakhti hain.**

```
Input:
6
anu kings 2100
bala rooks 2300
chitra kings 2400
dev rooks 2300
esha pawns 1800
farid kings 2100

Output:
chitra
anu
farid
bala
dev
esha
```

Club kings line 1 par hai, rooks line 2 par aur pawns line 5 par, to line-up me pehle kings, phir rooks, phir pawns. kings ke andar chitra ki 2400 hai aur wo pehle jaati hai. anu aur farid dono ki 2100 hai, aur anu ne pehle sign up kiya, to anu farid se pehle jaati hai. bala aur dev 2300 par barabar hain aur apna sheet order rakhte hain.

## Samasya samjho

Turant code par mat koodo. Output ek sorted list hai, to kaam hai wo **rule** dhoondhna jo 2 players ko order kare, aur phir aisa sort jo use follow kare.

Statement ko tod kar dekho:

- **Ek player 4 cheezein hai:** naam, club, rating aur sheet par jagah. Jagah input me likhi nahi hai, par zaroori hai: wo ties ka faisla karti hai.
- **Pehla level club hai, par uske naam se nahi.** Clubs us order me jaate hain jis order me pehli baar dikhte hain. `alpha` naam ka club `zeta` naam ke club ke baad aa sakta hai.
- **Doosra level rating hai, zyada pehle.**
- **Teesra level sheet par jagah hai, pehle wala pehle.** Ye sirf same club aur same rating ke 2 players ke liye maayne rakhta hai.

Hal pata nahi, par dhaancha pata hai:

```
read n players -> give each player a club number -> sort by (club number, -rating, place) -> print names
```

> **Note:** "Ties ke liye input ka order rakho" bilkul **stable** sort ki definition hai. Jab statement ye kahe, turant stable sorting socho.

### Input ke sawaal

- Kitne players? **1 se 4 · 10^4 tak.**
- Names aur clubs kaise dikhte hain? **1 se 8 lowercase letters.** Club ka naam kisi player ke naam jaisa word bhi ho sakta hai. Dono alag cheezein hain.
- Kya names unique hain? **Haan.** To output saaf batata hai kaunsa player kahan gaya.
- Rating kitni badi? **0 se 3000 tak.** Chhote numbers: unhe negate karna safe hai.

### Output ke sawaal

- Kitni lines? **`n`**, har line me 1 naam.
- Kya order unique hai? **Haan.** 2 players hamesha sheet par apni jagah me alag hote hain, to 3 levels har jodi ka faisla karte hain.

Ab kaam pata hai. Chalo hal dhoondhte hain.

## Hal tak pahuncho

Chalo kuch line-ups haath se banate hain.

**Example 1:** upar wala sample → `chitra anu farid bala dev esha`.

**Kyun ye example?** Isme har level kaam aata hai. 3 clubs kings, rooks, pawns ke order me dikhte hain. kings ke andar rating chitra aur baaki ke beech faisla karti hai. anu aur farid rating par barabar hain, to unka sheet order faisla karta hai. Sheet par clubs mile jule hain, to har club ke players alag alag lines se ikatthe karne padte hain.

**Example 2:** `zoya zeta 1500`, `amit alpha 2900`, `yash zeta 1600`, `bina alpha 2900` → `yash zoya amit bina`.

**Kyun ye example?** zeta sheet par pehle hai, to zeta pehle aata hai, bhale hi alphabet me `alpha < zeta`. Jo hal clubs ko naam se sort kare wo `amit bina yash zoya` print karta hai. zeta ke andar rating faisla karti hai: 1600 1500 se pehle.

**Example 3:** 5 players, sab `owls` me, sab ki rating 1900, sign up order `pia om lata kiran jai` → `pia om lata kiran jai`.

**Kyun ye example?** In players ko sheet par jagah ke alawa kuch alag nahi karta. Jawab input order hai. Ye naamon ka order nahi hai, jo `jai kiran lata om pia` hota.

Haath se humne kya kiya? Pehle clubs ko us order me likha jis order me wo mile. Phir har club ke liye uske players liye, sabse zyada rating se neeche tak, aur tie par wo liya jo sheet par upar tha.

Observations:

- Line-up me club ki jagah **uske pehle player ki sheet position** hai. kings line 1 par shuru hota hai, rooks line 2 par, pawns line 5 par. Agar har player ko number "mera club pehli baar kahan dikha?" de dein, to us number se sort karne par clubs sahi order me aa jaate hain.
- Us number ke baad rule hai: rating zyada pehle, phir sheet position.
- Aakhri level bilkul input order hai. Stable sort use free me rakhta hai.

### Brute force

Seedha tareeka haath wale method ko follow karta hai.

```
clubs = clubs in order of first appearance (scan the sheet, add a club when it is new)
for each club c:
    left = players of c, in sheet order
    while left is not empty:
        take the highest rating in left (the first one on a tie)
        print its name and remove it
```

Ye saaf taur par sahi hai. Sheet scan karne se clubs sahi order me milte hain. Pehla maximum lene se barabar ratings me sabse pehla player milta hai.

Par ye dheema hai. "Kya ye club naya hai?" check har player ke liye clubs ki list par chalta hai, aur baar baar maximum chunna selection sort hai. 1 club me 4 · 10^4 players ho to ye lagbhag 8 · 10^8 steps hain. Bahut dheema, par chhote tests jaanchne ke liye perfect.

### Optimal

Hume 1 comparator ke saath 1 sort chahiye. Mushkil hissa pehla level hai: har player ke liye wo sheet position jahan club pehli baar dikha. Ise `first[i]` kaho.

**Sort se `first[i]` dhoondhna.** Agla chapter maps deta hai, jinse ye 1 line ka lookup ban jaata hai. Sirf sorting se bhi ye ho sakta hai. Positions 0 se n − 1 ko **(club, position)** se sort karo. Ab har club ke players 1 run me saath baithe hain, aur run ke andar sheet order me. To har run ki pehli position us club ki pehli appearance hai. Sorted list par ek baar chalo: jab club badle, naya start yaad rakho; run ke har player ko wahi start do.

Example 1 me positions 0 se 5 hain. (club, position) se sort karne par wo 0, 2, 5 (kings), 4 (pawns), 1, 3 (rooks) ban jaati hain. Runs 0, 4 aur 1 par shuru hote hain. To `first` anu, chitra aur farid ke liye 0 hai, bala aur dev ke liye 1, aur esha ke liye 4.

**Main sort.** Ab har player ki key **(first[i], −rating[i])** hai, aur hum positions ko isse sort karte hain. Same club aur same rating wale 2 players ki key same hai. Sort ko unhe sheet order me rakhna hai, to hum **stable** sort use karte hain.

**C++: lambda ke saath `stable_sort`.**

```cpp
stable_sort(order.begin(), order.end(), [&](int a, int b) {
    if (first[a] != first[b]) return first[a] < first[b];   // earlier club first
    return rating[a] > rating[b];                           // higher rating first
});
```

`std::sort` aur `std::stable_sort` same comparator lete hain. Fark ek vaade ka hai. `stable_sort` vaada karta hai ki jin 2 items ko comparator barabar kahe wo apna order rakhenge. `sort` aisa koi vaada nahi karta. Wo aam taur par thoda tez hai, kyunki barabar items ko aazaadi se idhar udhar kar sakta hai.

Ye comparator sahi kyun hai? Alag clubs ke 2 players me jiska club pehle dikha wo pehle jaata hai. Same club me zyada rating pehle jaati hai. Same club aur rating ke liye ye dono taraf `false` lautata hai, matlab "barabar", aur tab `stable_sort` sheet order rakhta hai. Bilkul rule ke 3 levels. Ye strict bhi hai: `comp(a, a)` false hai, jaisa `sort` ko chahiye. `>` wala `rating[a] > rating[b]` zyada rating pehle rakhta hai. Koi ghatav nahi chahiye.

**Java: `Integer[]` par `Arrays.sort`.**

```java
Arrays.sort(order, (a, b) -> {
    if (first[a] != first[b]) return Integer.compare(first[a], first[b]);
    return Integer.compare(rating[b], rating[a]);   // sides swapped: high first
});
```

Java me **objects** ke array par `Arrays.sort` stable hai. Java documentation iska vaada karta hai, aur iske peeche merge par based sort hai. To barabar players sheet order rakhte hain. `int[]` jaise **primitive** array par `Arrays.sort` quicksort use karta hai aur stable nahi hai. Plain numbers ke liye isse fark nahi padta, kyunki 2 barabar `int` values ko alag pehchana nahi ja sakta. Par isi wajah se hum positions ka `Integer[]` sort karte hain, jo comparator lene wala akela array bhi hai.

Ye comparator sahi kyun hai? Jab `a` pehle aaye tab negative number, jab `b` pehle aaye tab positive, aur same club aur rating ke liye 0 lautata hai. Stable sort us 0 ko "sheet order rakho" bana deta hai. `Integer.compare(rating[b], rating[a])` ke 2 sides badle hue hain, jo zyada rating pehle rakhta hai.

**Python.** `sorted` stable hai, aur tuple key field by field compare hoti hai. To key `(first[i], -rating[i])` hi poora rule hai. JavaScript ka `sort` ES2019 se stable hai, par reference phir bhi position ko aakhri level ki tarah jodta hai, taaki har engine par safe rahe.

**Doosra tareeka: position ko key me daalo.** Position ko 3rd level ki tarah jod kar stability ki zaroorat hata sakte ho: `(first[i], −rating[i], i)`. Ab koi 2 keys barabar nahi, aur `std::sort` ya C ka `qsort` bhi, jo stable nahi hain, sahi jawab dete hain. C reference yahi karta hai. Dono tareeke sahi hain. `stable_sort` 1 word me kehta hai "ties input order rakhti hain". `i` jodna ye baat key me kehta hai. Interview me dono theek hain agar tum samjha sako.

Chalo Example 2 par rule check karte hain. Positions 0 se 3: zoya (zeta), amit (alpha), yash (zeta), bina (alpha). (club, position) se sort: 1, 3 (alpha), 0, 2 (zeta). To `first` amit aur bina ke liye 1 hai, zoya aur yash ke liye 0. Keys: zoya (0, −1500), amit (1, −2900), yash (0, −1600), bina (1, −2900). Stable sort: yash (0, −1600), zoya (0, −1500), phir amit aur bina, barabar, sheet order me. Line-up hai yash, zoya, amit, bina. Sahi.

Ab lalchaane wale galat mod. Pehla hai club ke **naam** se sort karna: key (club, −rating). Ye players ko club se group karta hai, aur har club ke andar sahi hai. **Lekin ye galat jawab deta hai!** Example 2 me ye amit, bina, yash, zoya print karta hai, kyunki alphabet me `alpha` `zeta` se pehle aata hai. Statement ne pehli appearance ka order maanga tha, aur alphabet ek alag order hai.

Doosra galat mod shaant hai: key (first[i], −rating[i]) sahi hai, par C++ code `std::stable_sort` ki jagah `std::sort` call karta hai. 5 players wale chhote test par ye pass bhi ho sakta hai, kyunki bahut chhoti ranges ke liye `std::sort` insertion sort use karta hai, jo sanyog se barabar items nahi badalta. Bade inputs par wo quicksort jaisa partitioning use karta hai, aur barabar players ghul mil jaate hain. Hamare tests me, jahan same club aur rating ke bahut players hain, galat hal unhe sheet order se bahar print karta hai. Bug sirf bade inputs par dikhta hai, isliye khatarnaak hai.

> **Note:** `std::sort` stable nahi hai, `std::stable_sort` hai. Java ka objects par `Arrays.sort` aur Python ka `sorted` stable hain. Agar statement ties ko input order se define kare, to ya stable sort use karo ya position ko key me daalo.

Teesra galat mod ye sochna hai ki sirf stability kaafi hai, sirf `−rating` key ke saath, is ummeed me ki clubs saath rahenge. Nahi rehte. Alag clubs ke same rating wale players paas paas aa jaate hain, aur clubs bikhar jaate hain. Stability sirf un items ka order rakhti hai jinhe comparator barabar kahe. Baaki har level comparator me hona chahiye.

**Poora method sahi kyun hai?** Chalo 2 steps ek ek karke check karein. Step 1: sort 1 ke baad club ke saare players 1 run banate hain, kyunki club pehla level hai. Run ke andar wo sheet order me hain, kyunki position doosra level hai. To run ka pehla item us club ki sabse chhoti position hai, yaani uski pehli appearance. Step 2: 2 clubs kabhi ek `first` value share nahi karte, kyunki 2 clubs ek hi line par pehli baar nahi dikh sakte. To `first` se sort karne par har club saath rehta hai aur clubs pehli appearance ke order me aate hain. 1 club ke andar `first` barabar hai, to rating faisla karti hai, zyada pehle. Jab rating bhi barabar ho, stable sort sheet order rakhta hai. Statement ke 3 levels me se har ek sambhala gaya, aur sahi priority me.

**Stability ki keemat kitni hai?** `std::stable_sort` merge sort use karta hai. Use n tak extra items ka buffer chahiye. Buffer ke saath ye O(n log n) me chalta hai. Agar memory bahut kam ho aur buffer na mile, to ye dheeme O(n log² n) tareeke par chala jaata hai. 4 · 10^4 integers ke liye buffer lagbhag 160 KB hai, chinta ki baat nahi.

## Code likho

Plan saaf ho to code chhota hai. Pehle sanity checks:

- Kya sort 1 (club, position) se order karta hai, taaki har run ka pehla item club ki pehli appearance ho?
- Kya walk `start` sirf tab set karta hai jab club badle?
- Kya sort 2 `first` ko `<` se aur rating ko `>` (C++) ya badle sides (Java) se compare karta hai?
- Kya sort 2 stable hai: C++ me `stable_sort`, Java me `Integer[]` par `Arrays.sort`?
- Kya hum names print karte hain, positions ya clubs nahi?
- Kya input tez padha jaata hai, aur output ek string me banakar ek baar print hota hai?

[[code-tabs]]

C++ aur Java code milte hain: 3 arrays padho, (club, position) par lambda ke saath sort 1, `first` bharne wala walk, sort 2, print. Sort 1 strings compare karta hai: C++ me `team[a] < team[b]` aur Java me `team[a].compareTo(team[b])`. Dono letter by letter compare karte hain. Sort 1 me position aakhri level hai, to use stable hone ki zaroorat nahi, wahan plain `sort` theek hai. C me `qsort` stable nahi hai, to C reference position ko dono compare functions me daalta hai.

> **Note:** Java me strings ko `equals` ya `compareTo` se compare karo, kabhi `==` se nahi. `==` check karta hai ki 2 references ek hi object ki taraf hain ya nahi, letters milte hain ya nahi ye nahi.

## Jaancho aur seekho

Chalo code ko 4 players par chalate hain: `ravi lions 2000`, `sara tigers 2200`, `meena lions 2500` aur `kunal lions 2000`. Hum `first` ka bharna, stable sort, aur line-up dekhte hain.

[[visual:lineup-dry-run]]

Sort 1 positions 0, 2, 3 (lions) aur 1 (tigers) deta hai. To `first` ravi, meena aur kunal ke liye 0 hai, aur sara ke liye 1. Sort 2 meena (2500) ko pehle rakhta hai. ravi aur kunal dono ki (0, −2000) hai, aur stable sort ravi ko pehle rakhta hai, kyunki wo sheet par upar hai. sara ka club doosra dikha, to wo aakhir me hai. Line-up hai meena, ravi, kunal, sara.

**Time complexity:** 2 sorts me se har ek O(n log n), aur walk O(n). n = 4 · 10^4 par ye har sort me lagbhag 6 · 10^5 comparisons hain. Sort 1 zyada se zyada 8 letters ki strings compare karta hai, to har comparison O(1) hai. `stable_sort` O(n log n) rehne ke liye extra memory use karta hai.

**Space complexity:** arrays, 2 position lists aur output ke liye O(n).

Dilchasp observations:

- **Club ki jagah ek number hai jo tum nikalte ho.** "Pehli appearance ka order" ko `first[i]` me badalne se wo plain sort key ban jaata hai.
- **Sorting group kar sakti hai.** Sort 1 barabar clubs ko 1 run me laata hai, aur isi se humne bina map ke har run ki pehli position dhoondhi.
- **Stability ties ke baare me ek vaada hai.** Ye key ke aakhri level ki jagah le leti hai. Jaano kaunse sorts ye dete hain.

Humne kaise test kiya:

- Brute force, haath wala method likha hua, har chhote test ko jaanchta hai.
- Jin tests me clubs ulte alphabetical order me pehli baar dikhte hain, wo alphabetical club order pakadte hain.
- 4 clubs aur sirf 3 alag ratings wale tests barabar players ke lambe runs banate hain, jo `std::sort` ko pakadte hain.
- Sabke liye 1 club, har player ka apna club, aur 1 rating wala 1 club grouping ki extremes test karte hain.

Aam galtiyan:

- Clubs ko naam se sort karna.
- Jahan ties ko input order rakhna ho wahan `std::sort` use karna.
- Sirf rating se sort karna aur ummeed karna ki clubs saath rahenge.
- Java me `int[]` sort karke comparator dene ki koshish: use `Integer[]` chahiye.
- Java strings ko `==` se compare karna.

Is chapter ke related problems: `stable-roll-call` (stable sort hi poora idea) aur `word-frequency-rank` (barabar items ko saath laane ke liye sort, phir dobara sort).

Interview follow-ups:

- **Agar map use kar sakte ho?** Padhte waqt har club ki pehli position `map` ya `unordered_map` (C++) ya `HashMap` (Java) me rakho. Tab sirf sort 2 bachta hai.
- **Agar clubs ko unke best player ki rating se order karna ho?** Sort 1 ke baad walk me har club ki best rating nikalo, aur `first[i]` ki jagah use pehle level ki tarah use karo, zyada pehle.
- **Agar naye players sign up karte rahein aur har ek ke baad line-up print karna ho?** Har club ki list (−rating, position) key wale ordered structure me rakho, taaki har naya player O(log n) kaam me andar jaaye.
- **Agar `n` 10^7 ho?** Strings par sort 1 mehenga ho jaata hai. Pehle har club ko ek chhota integer id do, map se ya hashing se, phir integers sort karo.

**Revision card:** (club, position) se sort 1 `first[i]` deta hai; (first[i], −rating) se sort 2 `stable_sort` ya Java ke object `Arrays.sort` ke saath; ya position ko 3rd level ki tarah jodo aur koi bhi sort use karo; O(n log n).

**Jab ties ko input order rakhna ho, to code me saaf kaho: stable sort use karo, ya position ko key me daalo.**
