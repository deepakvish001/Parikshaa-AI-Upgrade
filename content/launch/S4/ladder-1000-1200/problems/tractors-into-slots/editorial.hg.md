## Samasya

**`n` tractor ek road par positions `x[1..n]` par khade hain (positions negative ho sakti hain ya repeat ho sakti hain). Slots 1, 2, ..., `n` ko theek 1-1 tractor milna chahiye, aur `p` se `s` tak chalaane ka kharch `|p - s|` metre hai. Sabse kam kul doori print karo.**

```
Input:
6
4 -2 9 4 1 6

Output:
9
```

Badhte order me likhne par positions `-2 1 4 4 6 9` hain. Pehli ko slot 1 par bhejo, doosri ko slot 2 par, aur aise hi. Kharch `3, 1, 1, 0, 1, 3` hai, aur total 9 hai. Koi aur plan isse chhota nahi.

## Samasya samjho

Ye ladder ki problem hai: statement koi method ka naam nahi leta. To pehle ise ek paheli ki tarah padhte hain. Hum asal me chun kya rahe hain?

Hum chun rahe hain **kaunsa tractor kis slot par jaata hai**. Ye ek matching hai: har tractor ko 1 slot, har slot ko 1 tractor. Matching tay hote hi kharch seedha hai: sab jodon par `|x - s|` jodo. Chalaane ka koi order nahi, koi traffic nahi, koi samay nahi. Tractor aazaadi se ek doosre ko paar kar sakte hain, to sirf matching maayne rakhti hai.

Kitni matchings hain? Pehla tractor `n` me se koi bhi slot le sakta hai, doosra bache `n - 1` me se koi bhi, aur aise hi: `n!` matchings. `n = 20` par ye pehle hi 2 · 10^18 se zyada hai. Hume sabko aazmaaye bina 1 matching chunne ki wajah chahiye.

Wo details jo output tay karti hain:

- **Positions negative ya 0 ho sakti hain.** Gate ke peeche khada tractor aage chalkar apne slot tak jaata hai. `|p - s|` dono dishaayein sambhaalta hai.
- **Positions repeat ho sakti hain.** Ek hi jagah ke 2 tractors ko bhi 2 alag slots chahiye.
- **Slots 1 se `n` hain, 0 se `n - 1` nahi.** Ye code ke liye maayne rakhta hai.
- **Jawab bahut bada ho sakta hai.** Lagbhag `2 · 10^5 · (10^9 + 2 · 10^5)` tak, yaani lagbhag `2 · 10^14`. Iske liye 64-bit type chahiye.

Hal ka dhaancha, hal jaanne se pehle:

```
read n, x -> choose the matching tractor -> slot -> add |x - slot| over all pairs -> print the total
```

> **Note:** Jab problem 2 lists ko jodne ko kahe (log aur seats, jobs aur machines, tractors aur slots) sabse kam kul kharch par, to pehle poochho: "Agar 2 jode kaatte hain, to kya unhe suljhaane se fayda hai?" Agar haan, to jawab hai dono lists sort karo aur order me jodo.

### Input ke baare me sawaal

- Kitne tractor? **1 se `2 · 10^5` tak.** To `O(n log n)` theek hai aur `O(n^2)` nahi.
- Tractor kitni door khada ho sakta hai? **`-10^9` se `10^9` tak.** Ye `int` me aata hai, par dooriyan judengi.
- Kya positions repeat ho sakti hain? **Haan.**
- Kya positions order me di gayi hain? **Nahi.** Sample 1 `4 -2 9` se shuru hota hai, jo sorted nahi hai.

### Output ke baare me sawaal

- Kya print hota hai? **1 integer, sabse kam total.**
- Kya ye 0 ho sakta hai? **Haan,** jab tractor pehle se slot 1 se `n` par khade hon, ek-ek, kisi bhi input order me (Sample 2).
- Kya jawab unique hai? **Haan.** Kai matchings barabar ho sakti hain, par hum sirf total print karte hain.

## Hal tak pahuncho

Pehle kuch cases haath se karte hain.

**Example 1:** positions `4 -2 9 4 1 6` → `9`.

**Kyun ye example?** Isme ek negative position hai, ek repeat hai (4 par 2 tractor) aur input sorted nahi hai. Ye haath se check karne layak chhota hai, aur isme problem ka har idea chahiye.

**Example 2:** positions `3 1 2` → `0`.

**Kyun ye example?** Tractor pehle se 3 slots par khade hain, bas order se bahar likhe hain. Jo hal "input ke pehle tractor ko slot 1 par" bhejta hai wo sabko chalwaata hai: `2 + 1 + 1 = 4`. Sahi jawab 0 hai.

**Example 3:** positions `1000000000 -1000000000 1000000000` → `2999999996`.

**Kyun ye example?** Total 32-bit `int` me nahi aata (uski seema 2147483647 hai). Ye total ka type check karta hai.

Index 0 se shuru karke sirf 2 tractors ke saath main idea dekhte hain. Maan lo tractor `p < q` par khade hain aur slots `s < t` hain. Sirf 2 matchings hain:

- **Order me:** `p → s` aur `q → t`. Kharch `|p - s| + |q - t|`.
- **Kaata hua:** `p → t` aur `q → s`. Jo tractor peeche tha wo aage pahunch jaata hai. Kharch `|p - t| + |q - s|`.

Numbers aazmao. `p = 1, q = 5, s = 2, t = 3`. Order me: `1 + 2 = 3`. Kaata hua: `2 + 3 = 5`. Order wala jeet ta hai. `p = 10, q = 20, s = 1, t = 2` aazmao. Order me: `9 + 18 = 27`. Kaata hua: `8 + 19 = 27`. Barabar. Koi bhi numbers aazmao: kaata hua version **kabhi strictly behtar nahi** hota.

Kyun? Road ki tasveer socho. Jab 2 raaste kaatte hain, dono tractor unke beech ke hisse par kisi tarah chalte hain; raaston ko suljhaane se wo road ko bina ek doosre ko overtake kiye baant lete hain, aur isse kabhi doori nahi badhti. Isse saaf tarike se kehne ka ek chhota case check hai. Line par `p < q` aur `s < t` ke 6 orders me se har ek `|p - s| + |q - t| ≤ |p - t| + |q - s|` deta hai. Jaise, agar `p, q` dono `s, t` ke baayein hain, to dono plan `(s + t) - (p + q)` kharch karte hain, barabar. Agar `p ≤ s ≤ q ≤ t`, to order wala plan `(s - p) + (t - q)` kharch karta hai aur kaata hua `(t - p) + (q - s)`, jo `2(q - s) ≥ 0` se bada hai. Baaki cases bhi aise hi chalte hain.

Isse hume **exchange argument** ke zariye poora hal milta hai:

1. Sabse acchi matching lo.
2. Agar uske 2 jode kaatte hain, to unke slots badlo. Kharch nahi badhta, to matching ab bhi sabse acchi hai.
3. Tab tak dohraao jab tak kuch na kaate.

Jis matching me kuch nahi kaatta, wo theek "sabse chhoti position ko slot 1, agli ko slot 2, ..., sabse badi ko slot `n`" hai. To wo matching optimal hai.

Observations:

- **Jawab `i = 1..n` ke liye `sum of |sorted x[i] - i|` hai.**
- **Matching ke liye sirf positions ka order maayne rakhta hai,** input ka order nahi.
- **Barabar positions ke beech tie se fark nahi padta.** 4 par khade 2 tractor slot 3 aur 4 kisi bhi order me le sakte hain; kharch same hai.
- **Total `2 · 10^5` tak dooriyon ka jod hai, har ek lagbhag `10^9` tak,** to isse 64 bits chahiye.

### Brute force

Seedha tarika har matching aazmaata hai.

```
best = infinity
for every order (s[1], ..., s[n]) of the slots 1..n:
    cost = |x[1] - s[1]| + ... + |x[n] - s[n]|
    best = min(best, cost)
print best
```

Ye saaf taur par sahi hai, aur yahi hamara `brute.py` hai. Par ye `n!` orders karta hai, har ek me `n` jod. `n = 8` par ye 40320 orders hain, theek. `n = 12` par lagbhag 479 million orders: C++ me bhi bahut dheema. `n = 2 · 10^5` par to ye aisa number bhi nahi jo hum likh sakein. Brute force sirf chhote tests ka checker hai.

Ek chaalaak brute force bhi hai: minimum-cost matching ek general assignment algorithm se `O(n^3)` me mil sakti hai. `n = 2 · 10^5` par ye 8 · 10^15 kadam hai. Ab bhi bahut dheema. Hume is problem ki banawat chahiye, line aur absolute values, koi general tool nahi.

### Optimal

Exchange argument se:

```
sort x
total = 0
for i = 1 to n:
    total = total + |x[i] - i|
print total
```

Example 1 par sorted `x` `-2 1 4 4 6 9` hai:

- slot 1: `|-2 - 1| = 3`, total 3.
- slot 2: `|1 - 2| = 1`, total 4.
- slot 3: `|4 - 3| = 1`, total 5.
- slot 4: `|4 - 4| = 0`, total 5.
- slot 5: `|6 - 5| = 1`, total 6.
- slot 6: `|9 - 6| = 3`, total 9.

Hum 9 print karte hain. Example 2 par sorted `x` `1 2 3` hai, har doori 0, total 0.

Example 3 par sorted `x` `-1000000000 1000000000 1000000000` hai. Gate ke peeche wala tractor slot 1 tak `1000000001` metre chalta hai. `10^9` wale 2 tractor slot 2 aur 3 tak `999999998` aur `999999997` metre chalte hain. Total `2999999996` hai. Har akeli doori `int` me aati hai; sirf jod nahi aata. Overflow bug ki yahi aam shakal hai: har tukda surakshit lagta hai, aur total nahi hota.

Sorted plan sahi hai, ise mehsoos karne ka ek aur tarika. Slot 1 dekho. Koi tractor wahan jaana hi hai. Agar wo sabse peeche khada tractor nahi hai, to sabse peeche wala tractor kisi slot `t > 1` par jaata hai, aur jisne slot 1 liya wo kam se kam utna aage khada hai. Ye 2 raaste kaatte ya chhoote hain. 2-tractor check se, inhe badalna kabhi zyada kharch nahi karta. To hum slot 1 sabse peeche wale tractor ko de sakte hain, dono hata sakte hain, aur bache tractors ke saath slot 2 ke liye wahi soch dohra sakte hain. "Pehla chunaav tay karo, phir baaki hal karo" wala ye nazariya kai greedy proofs ka tarika hai.

Is problem ko uske ek rishtedaar se milaana bhi madad karta hai. Agar sab `n` tractors ko **1** point par milna hota, to sabse accha point median position hoti, kyunki point ko zyada tractors wali taraf khiskaana total ko hamesha chhota karta hai. Yahan har tractor ka **apna** target hai, to chunne ke liye koi ek point nahi; targets tay hain, aur sirf matching aazaad hai. Dono problems pehle sort karti hain, par alag wajahon se.

**Ye sahi kyun hai?** Exchange argument dikhata hai ki kisi optimal matching me koi crossing nahi hai. Bina crossing ki sirf 1 matching hai (ek hi jagah ke tractors ki adla-badli chhodkar, jiska kharch same hai). Hamara loop theek usi matching ka kharch nikaalta hai, to wahi optimum hai.

Ab lalchaane wale galat raaste.

Pehla hai sort chhod dena. Input tractors ko pehle se 1, 2, ..., `n` ki tarah likhta hai, to tractor `i` ko slot `i` par bhejna natural lagta hai. Example 1 par iska kharch `|4 - 1| + |-2 - 2| + |9 - 3| + |4 - 4| + |1 - 5| + |6 - 6| = 3 + 4 + 6 + 0 + 4 + 0 = 17` hai. **Par ye galat jawab deta hai!** Raaste kaatte hain (9 wala tractor slot 3 par jaata hai, 1 wala slot 5 par), aur kaatna extra kharch karta hai. Seekh: input ki numbering road ka order nahi hai.

Doosra hai slot number. 0-based code me loop index `0, 1, ..., n - 1` chalta hai, aur `|x[i] - i|` likhna aasaan hai. Wo slot 0 se `n - 1` ko nishaana banata hai. Example 2 par ye 0 ki jagah `|1 - 0| + |2 - 1| + |3 - 2| = 3` deta hai. Theek hai `|x[i] - (i + 1)|`. Jab index aur value ek variable baantte hain, to sabse chhote case par check karo: pehla tractor slot 1 par jaana chahiye.

Teesra hai total ka type. Example 3 ko 2999999996 chahiye, aur Java ka `int` ise bina kisi error ke ghumaakar negative number bana deta hai. C++ `int` overflow to undefined behaviour bhi hai. Total ko pehle jod se **pehle** `long long` / `long` declare karo. Absolute value bhi 64 bits me lo: C++ me `llabs` (ya `long long` par `std::abs`) use karo, C wala `abs` nahi, jo `int` leta hai.

> **Note:** `10^9` tak ki `2 · 10^5` values ka jod lagbhag `2 · 10^14` tak pahunch sakta hai. Jab bhi kai badi values jodo, apne variable ke paas andaaza "ginti × sabse badi value" likho, aur usi number se type chuno.

**C++: sort karo, phir 64-bit total ke saath order me jodo.**

```cpp
sort(x.begin(), x.end());
long long total = 0;
for (int i = 0; i < n; i++) {
    long long slot = i + 1;
    total += llabs(x[i] - slot);
}
cout << total << "\n";
```

`x` ek `vector<long long>` hai, to `x[i] - slot` 64 bits me banta hai aur `llabs` use wahin rakhta hai.

**Java: wahi, objects ki tarah sort karke.**

```java
List<Long> list = new ArrayList<>(n);
for (int i = 0; i < n; i++) list.add(in.nextLong());
Collections.sort(list);
long total = 0;
for (int i = 0; i < n; i++) {
    long slot = i + 1;
    total += Math.abs(list.get(i) - slot);
}
System.out.println(total);
```

`long[]` par `Arrays.sort` ki jagah `List<Long>` kyun? Primitive arrays par `Arrays.sort` ek dual-pivot quicksort hai. Normal data par tez hai, par jaan-boojhkar banaya gaya test use lagbhag `n^2` kadmon tak dhakel sakta hai. Jis judge par doosre log aise tests jod sakte hain, wahan objects sort karo (merge sort, hamesha `O(n log n)`), ya sort se pehle array shuffle karo. Hamara reference sorted list ko `long[] x` me copy karta hai taaki loop primitives par chale.

## Code likho

Agar exchange argument saaf hai, to code 5 lines ka hai. Pehle sanity checks:

- Kya matching se pehle positions **sorted** hain?
- Kya index `i` (0-based) ka slot `i + 1` hai?
- Kya total aur antar dono 64-bit hain?
- Kya absolute value 64-bit numbers par li gayi hai (C++ me `llabs`, Java me `Math.abs(long)`)?
- Kya sort numbers compare karta hai, text nahi (JavaScript)?

[[code-tabs]]

Sab 5 programs positions sort karte hain, `i`-th sabse chhoti ko slot `i` par bhejte hain, aur dooriyan 64 bits me jodte hain. JavaScript numbers 2^53 tak exact hain, lagbhag 9 · 10^15, aur hamara total zyada se zyada lagbhag 2 · 10^14 hai, to saadha number surakshit hai; sort `(a, b) => a - b` use karta hai, kyunki default sort `-2, 1, 10, 9` ko text ki tarah order karega. C `qsort` aur aise comparator se sort karta hai jo -1, 0 ya 1 lautata hai, kyunki 2 badi values ke liye `p - q` lautana overflow kar sakta hai.

## Jaancho aur seekho

Example 1 par code chalaate hain aur total ko badhte dekhte hain.

[[visual:tractor-slots-dry-run]]

Sort ke baad har position order me apne slot se milti hai: `-2 → 1`, `1 → 2`, `4 → 3`, `4 → 4`, `6 → 5`, `9 → 6`. Chalta total 3, 4, 5, 5, 6 aur aakhir me 9 hai.

**Time complexity:** sort ke liye O(n log n) aur jod ke liye O(n). `n = 2 · 10^5` par ye lagbhag 4 · 10^6 kadam hai. Brute force ko `n!` orders chahiye.

**Space complexity:** positions ke liye O(n).

Dilchasp observations:

- **Line par suljhaana kabhi nuksaan nahi karta.** Ye 1 tathya `n!` chunaavon ko 1 bana deta hai.
- **Sorting hi poora algorithm hai.** Uske baad matching tay hai, aur baaki ek jod hai.
- **Repeat positions se koi nuksaan nahi.** Barabar positions ke beech koi bhi order same kharch deta hai.
- **Input ka order shor hai.** Sample 2 ise saabit karta hai: wahi 3 tractor alag likhe jaane par 0 kharch karte hain.

Humne kaise test kiya:

- Brute force ne, har matching aazmaakar, `n ≤ 8` wala har test check kiya.
- Jin tests me tractor shuffled `1..n` hain unhe 0 dena chahiye; ye chhoota hua sort pakadte hain.
- Ulte order me likhi positions wale tests bina sort wale plan ko jitna ho sake utna bura banate hain.
- `±10^9` ke paas, `6 · 10^4` tak `n` wale tests total ko 2^31 se aage dhakelte hain aur `int` total pakadte hain.
- Chhote tests jahan slot 1 maayne rakhta hai (sab tractor 0 par, ya 1 par 1 tractor) 0 se gine slots pakadte hain.

Aam galtiyan:

- Bina sort kiye input order me jodna.
- 0-based index ko slot banana. Ye stage ka "off-by-one" parivaar hai: index aur value jinme 1 ka fark hai.
- Total ko `int` me rakhna: stage ki overflow galti. Har tractor ki value fit hoti hai, par jod nahi.
- C++ me 64-bit antar par aise header ke zariye `abs` bulaana jisme sirf `int` wala version hai.
- Java me anti-quicksort tests ke saamne primitive array par `Arrays.sort` (stage ki "10 common mistakes" me se ek).
- JavaScript me bina comparator ke `sort()`.

Yahan ka tool S4 ke chapter **Greedy basics** me sikhaaya gaya tha (exchange argument: "2 kaate hue chunaav badlo aur dikhao ki bura nahi hota"), aur ye **Counting sort and sort thinking** ki pehle-sort-karo aadat use karta hai. Us chapter me ek kareebi rishtedaar `meeting-point-on-road` hai, jahan kai log `n` slots bharne ki jagah 1 point par milte hain.

Interview follow-ups:

- **Agar slots 1 se `n` ki jagah kisi bhi di gayi positions `s[1..n]` par hon?** Wahi argument chalta hai: dono lists sort karo aur order me jodo.
- **Agar tractors se zyada slots hon, `m > n`?** Tab ye "order me jodo" nahi raha: tumhe ye bhi chunna hai ki kaun se `n` slots use hon. Iske liye dono sorted lists par dynamic programming chahiye, `O(n · m)`.
- **Agar aage aur peeche chalne ka kharch alag ho?** Suljhaane ka argument us kharch ke liye ab bhi chalta hai jo sirf signed doori par nirbhar ho aur convex ho; us par bharosa karne se pehle 2-jode wala case phir se check karo.
- **Agar road ek gola ho?** Tab "order me" ke `n` possible rotations hain; sort karo, phir har rotation aazmao, ya ek chaalaak jod se sabse acchi rotation dhoondho.

**Revision card:** Positions sort karo; `i`-th sabse chhoti slot `i` par jaati hai; jawab `sum |x[i] - i|` (1-based) 64 bits me; exchange argument: 2 jode suljhaana kabhi zyada kharch nahi karta; O(n log n).

**Jab line par 2 lists ko sabse kam kul doori par jodna ho, to suljhaana kabhi nuksaan nahi karta: sort karo, order me jodo, aur antar 64-bit total me jodo.**
