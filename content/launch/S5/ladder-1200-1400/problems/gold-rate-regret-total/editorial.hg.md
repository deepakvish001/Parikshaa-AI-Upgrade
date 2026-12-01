## Samasya

**`n` sone ki keematein dinon ke kram me di gayi hain. Dinon ke har pair `i < j` jisme `p[i] > p[j]` ho, wo pair `p[i] - p[j]` rupees ka regret karta hai. In saare regrets ka jod print karo.**

```text
Input          Output
5              14
5 3 8 2 6
```

Regret wale pairs hain `5` aur `3` (2), `5` aur `2` (3), `3` aur `2` (1), `8` aur `2` (6), aur `8` aur `6` (2). Baaki har pair ya to badhat hai ya barabar, aur kuch nahi jodta. `2 + 3 + 1 + 6 + 2 = 14`.

## Samasya samjho

Turant code par mat koodo. Agar pehle ek system se samasya samjhoge, to baad me galti kam hogi.

> **Note:** Ye ek ladder problem hai: topic jaan-boojh kar chhupaya gaya hai. Aage padhne se pehle khud se poochho ki clue kis S5 auzaar ki taraf ishaara karta hai. Yahan clue hai "har pair `i < j` jisme `p[i] > p[j]`". Ye vaakya ek **inversion** ki pehchaan hai, aur inversions **merge sort** se gine jaate hain.

Chalo statement ko uske **key hisson** me todte hain:

- Din ek tay **kram** me aate hain. Pair hamesha "pehla din, baad ka din" hota hai.
- Pair tabhi ginta hai jab **pehle** din ki keemat **strictly zyada** ho. Barabar keematein kuch nahi jodtin.
- Gina gaya pair **farak** `p[i] - p[j]` jodta hai, sirf 1 nahi. Saade inversion count par yahi twist hai.
- Hume saare pairs ka **jod** chahiye.
- `100000` tak din, `10^6` tak keematein. Jod lagbhag `2.5 · 10^15` tak ja sakta hai.

Kisi bhi logic se pehle, us function ka shape likhte hain jo hum bharenge:

```cpp
long long totalRegret(vector<long long> p);  // sum of p[i] - p[j] over pairs i < j with p[i] > p[j]
```

### Input ke baare me sawaal

- Kya `n` 1 ho sakta hai? **Haan.** Koi pair nahi, to jawab 0 hai.
- Kya keematein dohra sakti hain? **Haan.** Barabari `0` jodti hai, kisi bhi tarah dekho.
- Kya keematein sorted hain? **Nahi.** Wo dinon ke kram me hain, aur poori baat yahi hai.
- Kya keemat 0 ya negative ho sakti hai? **Nahi.** Har keemat 1 se `10^6` tak hai.

### Output ke baare me sawaal

- Ek number? **Haan**, total.
- Kya ye 32 bits me aata hai? **Nahi.** `10^6` par `50000` din lo, phir 1 par `50000` din. `50000 · 50000 = 2.5 · 10^9` cross pairs me se har ek lagbhag `10^6` ka regret karta hai. Ye lagbhag `2.5 · 10^15` hai.
- Kya jawab 0 ho sakta hai? **Haan**, jab keematein kabhi neeche na jaayein.

### Speed ke baare me sawaal

- Kitne pairs hain? Lagbhag `n^2 / 2`, jo `n = 100000` par `5 · 10^9` hai. 1 second me ek-ek karke check karne ke liye **bahut zyada**.
- Kya clue jaana-pehchana hai? **Haan.** "Pairs `i < j` jisme `a[i] > a[j]`" merge sort chapter ka inversion count hai. Hume wahi auzaar chahiye, count ki jagah sum ke saath.

Ab hum input aur output samajh gaye. Chalo hal dhoondhte hain.

## Hal tak pahuncho

Pehle kuch examples dekhte hain.

```text
p = 5 3 8 2 6   ->  14
```

**Kyun ye example?** Ye pehla sample hai. Isme badhat hai (`3` ke baad `8`), giravat hai (`8` ke baad `2`), aur door ka ek pair bhi (din 0 par `5` aur din 3 par `2`). Haath se pairs ki list banana ab bhi aasaan hai, to kisi bhi idea ko iske against check kar sakte hain.

```text
p = 4 4 1 7 7 2   ->  20
```

**Kyun ye example?** Ye doosra sample hai, aur barabariyon se bhara hai. Do `4` ek doosre ko koi regret nahi dete, aur do `7` bhi nahi. `2` se pehle ka `1` badhat hai, to wo bhi kuch nahi jodta. Barabari kisi bhi tarah handle karo, `0` hi jodti hai, isliye barabariyaan apne aap sum nahi tod saktin. Phir bhi wo aise merge step ko pakad sakti hain jo bhool jaata hai ki left ki kaun si values ruki hui hain, isliye ye sample code ke us hisse ka accha check hai.

```text
p = 6 5 4 3 2 1   ->  35
```

**Kyun ye example?** Har pair regret karta hai. 15 pairs `1 · 5 + 2 · 4 + 3 · 3 + 4 · 2 + 5 · 1 = 35` dete hain (1 ke gap wale 5 pairs, 2 ke gap wale 4 pairs, aur aise hi). Girti keematein dheeme idea ka sabse bura case hain, kyunki koi pair chhoda nahi ja sakta.

### Kaunsa auzaar, aur kyun

Clue ek pair shart hai jo position aur value dono par ek saath hai: `i < j` **aur** `p[i] > p[j]`. Ek sort positions bhool jaata; ek scan values bhool jaata. **Merge sort** dono rakhta hai: ye position se todta hai, aur value se merge karta hai. Jab ye do halves ko merge karta hai, to har left value har right value se pehle ki hai, to aadhon ke aar-paar wale pairs ke liye position wala hissa pehle se sach hai, aur sirf value wala hissa bachta hai. Is samasya ka shape theek yahi hai. Is tarah pairs ginna S5 ka "merge sort counting" auzaar hai; yahan hum 1 ki jagah farak jodte hain.

### Brute force

Seedha idea do loops hai:

```text
total = 0
for i in 0 .. n - 1:
    for j in i + 1 .. n - 1:
        if p[i] > p[j]:
            total += p[i] - p[j]
```

Ye saaf taur par sahi hai: har pair ko ek baar dekhta hai. Ye saaf taur par bahut dheema bhi hai: `n = 100000` par `5 · 10^9` pairs. Ek kasa hua C++ loop best case me bhi ek second me kuch guna `10^9` simple steps karta hai, to isse kai second lagte hain. Hamare anti tests aise bane hain ki ise TLE mile. Phir bhi ye hamara `brute.py` hai, kyunki chhote inputs par isi par sabse aasaani se bharosa hota hai.

### Optimal

**Step 1: pairs ko baanto.** Dinon ko beech me, `m = n / 2` par kaato. Har pair `i < j` teen me se ek tarah ka hai:

- dono din left half me;
- dono din right half me;
- `i` left half me aur `j` right half me (ek **cross pair**).

Total regret teeno tarah ka jod hai. Pehle do chhoti list par wahi samasya hain, to recursion unhe sambhaal leta hai. Sirf cross pairs ko naya kaam chahiye.

**Step 2: halves ko sort karne se cross pairs nahi badalte.** Cross pair me `i` hamesha left half me aur `j` right half me hai, chahe har half ke **andar** dinon ka kram kuch bhi ho. To agar hum left half sort karein aur right half sort karein, cross pairs ka set wahi rehta hai: ab bhi har left value har right value ke saath. Cross pair ka regret sirf uski do values par nirbhar hai. To cross regret values ke do **multisets** ki property hai, halves ke andar unke kram ki nahi.

Poore tareeke ki yahi key baat hai. Isi se recursive call apna half **sorted** lauta sakti hai, jaisa merge sort karta hai, aur cross step do sorted lists par kaam karta hai.

**Step 3: do sorted lists ka cross regret.** Maan lo `L` aur `R` sorted halves hain. Hume chahiye

```text
cross = sum over l in L, r in R, l > r, of (l - r)
```

Ek right value `r` tay karo. `r` se badi left values `L` ka ek **suffix** banati hain, kyunki `L` sorted hai. Agar us suffix me `c` values hain jinka sum `s` hai, to `r` ka hissa hai

```text
(l1 - r) + (l2 - r) + ... + (lc - r) = s - c · r
```

To har `r` ke liye hume sirf do numbers chahiye: kitni left values badi hain, aur unka sum.

**Step 4: `c` aur `s` merge ke dauraan muft me lo.** Merge me hum baar-baar chhoti front value ko output me bhejte hain. Jab right value `r` bheji jaati hai, to left ki har ruki hui value `> r` hai (agar koi `<= r` hoti, to wo pehle chali jaati). Aur left ki har bheji ja chuki value `<= r` thi. To us pal:

- `c` = left ki ruki hui values ki ginti = `nl - i`;
- `s` = left ki ruki hui values ka sum.

Hum `s` ko poore `L` ke sum se shuru karte hain, aur har left value ke jaane par use ghatate hain. Phir har right value O(1) me `s - c · r` jodti hai.

Ye raha `L = 3 5` aur `R = 2 6 8` ka merge, pehle sample ka aakhri merge:

```text
start: waiting left = 3 5, s = 8
r = 2: 3 > 2 waits, so c = 2, s = 8  -> add 8 - 2 * 2 = 4   (5 - 2 and 3 - 2)
       move 3 (3 <= 6): s = 5
r = 6: 5 <= 6 leaves too: s = 0, c = 0 -> add 0
r = 8: c = 0 -> add 0
cross regret = 4
```

Halves ke andar ke regrets ke saath (`5 3` se 2, aur `8 2 6` se 8), total `2 + 8 + 4 = 14` hai. Mel khaata hai.

**Step 5: barabariyaan.** Jab `L[i] == r` ho, to pehle kaun jaata hai? Hamara code left value ko pehle bhejta hai (`left[i] <= r`). Tab `r` sirf strictly badi left values dekhta hai, jo statement ka niyam hai. Agar hum right value pehle bhejte, to `r` barabar left values ko bhi ginta, har ek `r - r = 0` ke regret ke saath. Sum nahi badalta. Is samasya ki ye acchi baat hai: **sum** ke liye barabariyaan bekhatar hain. Agar tum regret pairs ki ginti bhi print karo, jaisa neeche ek follow-up poochhta hai, to wo bekhatar nahi.

### Recursion sahi kyun hai

`sortCount(a)` ko ek vaada samjho: "mujhe ek list do, main use sorted lautaunga, uske andar ke pairs ke total regret ke saath". Base case 0 ya 1 din ki list hai: pehle se sorted, koi pair nahi, regret 0. Lambi list ke liye hum dono halves par vaade par bharosa karte hain (S5 ka leap of faith), Step 4 se cross regret jodte hain, aur merged list lautate hain. Har pair theek ek baar gina jaata hai, us ek level par jahan uske do din alag halves me bant jaate hain. Har pair ka aisa level hota hai, kyunki do alag din jaise hi unke beech koi kaat padti hai, alag ho jaate hain.

### Barabariyon wala merge, step by step

Doosre sample me barabariyaan hain, to uska top merge bhi chalate hain. Left half `4 4 1` sort hokar `1 4 4` banta hai; right half `7 7 2` sort hokar `2 7 7`. Left half ke andar do `4` me se har ek `1` ke against 3 ka regret karta hai: 6. Right half ke andar har `7` `2` ke against 5 ka regret karta hai: 10. Ab cross step:

```text
start: waiting left = 1 4 4, s = 9
r = 2: 1 <= 2 leaves first, s = 8; 4 > 2 waits
       c = 2, s = 8 -> add 8 - 2 * 2 = 4   (4 - 2 and 4 - 2)
r = 7: 4 and 4 leave, s = 0, c = 0 -> add 0
r = 7: c = 0 -> add 0
cross regret = 4
```

Total `6 + 10 + 4 = 20` hai, expected jawab. Dhyan do ki left ka `1` `r = 2` sambhalne se pehle chala gaya: `1` aur `2` badhat hain (din 2 din 5 se pehle), regret nahi. Agar code `1` ke jaane par `s -= 1` bhool jaata, to `r = 2` ke liye 4 ki jagah `9 - 2 · 2 = 5` jodta, aur aakhri jawab bahut bada aata.

### Wrong turns

**Wrong turn 1: poore left sum se ghatana.** Ek lubhaavna shortcut hai `cross += sum(L) - c · r`. Ye sahi count par galat sum use karta hai: left ki jo values pehle ja chuki hain wo `<= r` hain, aur wo `l - r <= 0` ke regret ke saath aati hain, jo jawab ko neeche kheenchta hai. Pehle sample par top merge `r = 2` ke liye `8 - 2 · 2 = 4` jodega (sahi), par `r = 6` ke liye `8 - 0 · 6 = 8` (galat: `3` aur `5` 6 se neeche hain). Seekh: sum ko bhi wahi "abhi ruki hui" set follow karna chahiye jo count karta hai.

**Wrong turn 2: product ke liye `int`.** C++ me do `int` wala `(mid - i) * r` `int` me hi compute hota hai, chahe tum use `long long` me jodo. 50000 ruki values aur `10^6` ke paas `r` ke saath product `5 · 10^10` hai, `2^31 - 1` se bahut upar. C++ me signed overflow undefined behaviour hai, to nateeja kuch bhi ho sakta hai. Pehle cast karo: `(long long)(mid - i) * r`.

**Wrong turn 3: `int` total.** Khud total `2.5 · 10^15` ho sakta hai. Java me `int` total bina kisi error ke ghoom kar galat number ban jaata hai.

**Wrong turn 4: pehle poori list sort karna.** Saari keematein sort karne se dinon ka kram kho jaata hai, aur kram hi tay karta hai ki kaun se pairs ginte hain. Merge sort isliye chalta hai kyunki ye sirf halves ke **andar** sort karta hai, aur halves left-pehle-right wala kram rakhte hain.

## Code likho

Agar examples aur plan ho gaye, to ye hissa aasaan hai. Likhne se pehle kuch sanity checks:

- Kya left value tab bahar jaati hai jab wo `<= r` ho? Haan, to `r` sirf strictly badi values dekhta hai.
- Kya har baar left value ke bahar jaane par `s` ghatta hai? Haan, to `s` hamesha ruki hui values ka sum hai.
- Kya `c = nl - i` (ya `mid - i`) hai? Haan.
- Kya product `c · r` 64 bits me compute hota hai? Haan, cast ke saath.
- Kya total 64-bit hai? Haan.
- Kya `n = 1` 0 lautata hai? Haan, base case.

Languages par kuch baatein:

- **C++**: ek `vector<long long>` aur ek buffer `tmp`, usi jagah merge. Recursion lagbhag 17 levels gehri hai.
- **Java**: `long[]` arrays aur `long` total. `(long) (mid - i) * r` product ko 64 bits me le jaata hai.
- **Python**: integers kabhi overflow nahi hote. Recursive version sorted list aur regret ko ek pair ki tarah lautata hai, aur `100000` keematein ek second se kaafi kam me chalata hai.
- **C**: `long long` aur `%lld`, ek `malloc` kiya hua buffer.
- **JavaScript**: jawab zyada se zyada lagbhag `2.5 · 10^15` hai, `2^53` se thoda neeche, par surakshit aadat hai ki har merge step ko `BigInt` me jodo. Har ek step `2^53` se bahut neeche rehta hai, to merge ke andar ke numbers exact hain.

[[code-tabs]]

Code ek saada merge sort hai. Sirf do lines nayi hain: left value ke jaane par `ls -= left[i]`, aur right value ke jaane par `tot += ls - (nl - i) * r`.

## Jaancho aur seekho

Chalo pehle sample par code dekhte hain. Recursion akele dinon tak neeche jaati hai, aur wapas aate waqt har merge apne cross pairs ka regret jodta hai.

[[visual:gold-regret-dry-run]]

### Time complexity kya hai?

Recursion ka har level kul `n` values wali lists merge karta hai, har value par O(1) kaam: ek compare, ek move, aur zyada se zyada ek jod. Lagbhag `log2 n`, yaani 17, levels hain. **Time complexity** O(n log n) hai: `n = 100000` par lagbhag `1.7 · 10^6` value moves. Brute force `5 · 10^9` pair checks karta hai, lagbhag 3000 guna zyada.

### Space complexity kya hai?

Buffer ke liye O(n) (ya Python me nayi lists ke liye), aur recursion stack ke liye O(log n).

### Poore pehle sample ka haath se run

Chalo `5 3 8 2 6` par har call follow karte hain:

```text
sortCount(5 3 8 2 6)
  sortCount(5 3)
    sortCount(5) -> (5), 0
    sortCount(3) -> (3), 0
    merge: r = 3, waiting 5, c = 1, s = 5 -> add 5 - 3 = 2
    -> (3 5), 2
  sortCount(8 2 6)
    sortCount(8) -> (8), 0
    sortCount(2 6)
      r = 6: 2 leaves first, c = 0 -> add 0
      -> (2 6), 0
    merge (8) with (2 6):
      r = 2: c = 1, s = 8 -> add 6
      r = 6: c = 1, s = 8 -> add 2
    -> (2 6 8), 8
  merge (3 5) with (2 6 8):
    r = 2: c = 2, s = 8 -> add 4
    3 and 5 leave, s = 0
    r = 6: add 0;  r = 8: add 0
  -> (2 3 5 6 8), 2 + 8 + 4 = 14
```

Har regret pair ek baar aata hai: `5,3` pehle chhote merge me, `8,2` aur `8,6` beech wale merge me, aur `5,2` aur `3,2` top merge me. Ye statement ke saare paanch pairs hain.

### Code ko ek baar phir padho

Code ki teen cheezein lagbhag sahi likhna aasaan hai.

Merge loop ke andar **do moves ka kram** maayne rakhta hai. `while` loop pehle har woh left value bhejta hai jo `<= r` hai, aur tabhi `r` sambhala jaata hai. To jis pal `r` apna regret jodta hai, ruki hui left values theek wahi hain jo `r` se badi hain. Agar tum `r` pehle sambhalte aur phir left values bhejte, to ruka hua set `r` ke barabar ya usse chhoti values se galat ho jaata.

Loop ke baad **bachi hui left values** (`out.extend(left[i:])`) koi regret nahi jodtin. Wo har right value se badi hain, par un har pair ko tab gina ja chuka tha jab uski right value gayi: us pal left value ruki hui thi. Unke liye dobara kuch jodna un pairs ko do baar ginna hota.

**Base case** list khud aur 0 lautata hai. Python me ye `a` hai, slicing se bani nayi list, to baad me use badalna caller ko nuksaan nahi pahunchata. C++, Java aur C me merge ek array ke andar buffer ke saath hota hai, aur base case bas kuch nahi karta.

### Dheema idea sach me dheema kyun hai

Ek baar ginna faayde ka hai, taaki faisla andaaza na ho. `n = 100000` par pair loop `n · (n - 1) / 2`, lagbhag `5 · 10^9`, andar ke steps chalata hai. Har step ek compare hai, aur aadhon me ek ghatana aur ek jodna. Hamare judge par aisa C++ loop lagbhag 3 second leta hai; Java aur Python aur bhi dheeme hain. Merge sort lagbhag `n · log2 n`, yaani lagbhag `1.7 · 10^6`, moves karta hai, har ek kuch simple steps. Yahi kuch milliseconds aur kai seconds ka farak hai.

### Dilchasp observations

- Jawab har giravat ke size se **weighted** inversion count hai. Agar har keemat ko uske rank se badlo (sabse chhoti ke liye 1, aur aise hi), to alag number milta hai, kyunki gaps badal jaate hain. Asli keematein maayne rakhti hain.
- Total ko aise bhi likh sakte hain: `sum over i of p[i] · (later smaller days) - sum over j of p[j] · (earlier bigger days)`. Merge theek yahi do tarah ke counts milakar nikaalta hai.
- Agar har keemat me ek hi rakam jodo to jawab nahi badalta, kyunki har farak wahi rehta hai. To `10^6` ke paas keematon wala test aur 1 ke paas wahi shape wala test same total dete hain. Aisa test banane ka ye tez tareeka hai jiska jawab tumhe pehle se pata ho.
- Har keemat dugni karo to jawab dugna ho jaata hai. Upar wali baat ke saath, jawab sirf keematon ke beech ke gaps aur unke kram par nirbhar hai.
- List ulti karne se wahi jawab nahi milta. Ulti list me har regret badhat ban jaata hai aur har badhat regret.
- Price values par ek Fenwick tree (BIT) bhi O(n log n) me chalta hai. Dinon par left se right chalo; din `j` ke liye tree se poochho ki kitni pehle ki keematein `p[j]` se upar hain aur unka sum kya hai. Isme counts ka ek tree aur sums ka ek tree chahiye. Merge sort ko koi extra structure nahi chahiye, isliye S5 ise pehle sikhata hai.

### Kisi bhi jawab ke tez checks

Print hue number par bharosa karne se pehle, kuch checks seconds me zyaadatar bugs pakad lete hain.

- **Kabhi negative nahi.** Har gina gaya pair positive rakam jodta hai. Negative jawab ka matlab galat sum (wrong turn 1) ya overflow hai.
- **Badhti list ke liye zero.** Agar keematein kabhi neeche nahi jaatin, to jawab 0 hona chahiye. Jo code kuch aur print kare, wo badhat ginta hai.
- **Girti list ka formula.** List `n, n - 1, ..., 1` me `g` ka gap `n - g` baar aata hai, to jawab `g = 1 .. n - 1` ke liye `g · (n - g)` ka jod hai. `n = 6` par ye 35 hai, jaisa upar. `n = 100` par ye 166650 hai.
- **Ek upper bound.** Koi pair `max(p) - min(p)` se zyada regret nahi karta, aur zyada se zyada `n · (n - 1) / 2` pairs hain. Agar tumhara jawab inke product se bada hai, to kuch do baar gina ja raha hai.
- **Half ke andar shuffle.** Agar pehle half ko aapas me shuffle karo, to cross hissa wahi rehna chahiye. Ye Step 2 ek test ke roop me hai.

### Hamare anti tests kaise bane hain

- **Girti keematein, `n = 100000`**: har pair regret karta hai, lagbhag `5 · 10^9`, to pair loop ko TLE milta hai.
- **Do halves**: `10^6` ke paas `50000` keematein, phir 1 ke paas `50000` keematein. Jawab lagbhag `2.5 · 10^15` hai, jo `int` total tod deta hai. Isme ruki hui values ki ginti bhi bahut badi hai, jo `int` product `c · r` tod deti hai.
- **Random keematein** bade `n` ke saath: sab kuch mila-jula, aur `2^31` se upar ke kai products `c · r`.
- **Badhti keematein**: jawab 0 hai, aur jo code ruki values galat ginta hai wo turant dikh jaata hai.

### Apna code kaise test karo

Pehle brute force likho; ye 6 lines ka hai. Phir use apne merge sort se 1 se 10 lambai ki kuch hazaar random lists par compare karo, 1 se 5 tak keematon ke saath, taaki barabariyaan har jagah hon. Agar dono milte hain, to speed ke liye ek badi girti list, `n = 100000`, aur overflow ke liye ek "do halves" list test karo. Do-halves list ke expected jawab ka andaaza haath se lagana aasaan hai: lagbhag `2.5 · 10^9` pairs guna lagbhag `10^6`.

### Aam galtiyan

Inme se zyaadatar merge step se aati hain, recursion se nahi.

- Saare pairs check karna: sahi, par bahut dheema.
- Ruke hue hisse ki jagah poore left half ke sum se ghatana.
- Left value ke jaane par `ls -= left[i]` bhool jaana.
- `int` total, ya `int` product `count × price`.
- Poori list ek baar sort kar dena, jisse dinon ka kram kho jaata hai.
- Farak jodne ki jagah pairs ginna (1 jodna).

### Hamare tests ke edge cases

Ek din, do din girte aur badhte, saari keematein barabar, badhti aur girti lists, barabariyon wala zigzag, aakhir me ek gehri giravat, pehle din ke turant baad giravat, giravaton ke aas-paas kai barabariyaan, sabse bada akela regret `10^6 - 1`, aur `2.5 · 10^15` ke paas ke totals.

### Asli duniya me ye kahan dikhta hai

Har "kram ne hume kitna nuksaan kiya" wala sawaal ek weighted inversion sum hai. Jo teacher students ko roll number se line me lagati hai, wo poochh sakti hai: "har lambe student ke liye jo kisi chhote ke aage khada hai, chhota kitne centimetre chhup jaata hai?" Jis dukaan ne stock galat kram me becha, wo poochh sakti hai ki har baad ki, sasti bikri me kitna paisa gaya. Jo ranking kisi doosri ranking se asahmat hai, use un pairs ke score gaps ke total se naapa ja sakta hai jinhe wo galat kram me rakhti hai.

### Interview follow-ups

- "Ye bhi print karo ki kitne pairs regret karte hain." Har right value ke liye `c` (ruki ginti) jodo. Ab barabariyaan maayne rakhti hain: `left[i] <= r` pehle jaane se barabar values nahi ginti, jo statement chahta hai.
- "Har din `j` ko apna regret chahiye: pehle ke din `i` jinme `p[i] > p[j]` ho, unka jod." Merge me har value ke saath uska asli index le chalo, aur `s - c · r` ek total ki jagah us index me jodo.
- "Sirf zyada se zyada `d` din door ke pairs." Halves wali chaal fail hoti hai, kyunki ab doori maayne rakhti hai. Values par BIT ke saath sliding window chalta hai.
- "Keematein online update hoti hain, aur har update ke baad total print karna hai." Merge sort offline hai. Values par BIT ya balanced tree, kram ka dhyan rakhte hue, agla auzaar hai.
- "Wo pairs gino jinme giravat `k` se zyada ho." Ye merge sort chapter ki `gap-above-k-pairs` problem hai: merge ke andar two pointers.

**Reflection: clue "pairs `i < j` jinme `p[i] > p[j]`" hamesha merge sort ki taraf ishaara karta hai. Position se todna aur value se merge karna har cross pair ko ek jaisa bana deta hai, aur ruki hui left values ka chalta sum har ek ko `s - c · r` bana deta hai.**
