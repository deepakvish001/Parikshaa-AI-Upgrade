## Samasya

**`n` clubs ko win ratio `w / g` se rank karo, zyada ratio pehle, exact compare karke. Same ratio ho to zyada games pehle. Same ratio aur games ho to dictionary order me naam. Names print karo.**

```
Input:
5
mumbai 7 10
delhi 3 4
pune 14 20
agra 0 2
surat 3 4

Output:
delhi
surat
pune
mumbai
agra
```

delhi aur surat dono ne 4 me se 3 games jeete, ratio 0.75, table me sabse achha. Dono ne games bhi barabar khele, to naam faisla karta hai: delhi pehle. pune ne 20 me se 14 jeete aur mumbai ne 10 me se 7. Dono ratios bilkul 0.7 hain, to games faisla karte hain, aur pune, 20 games ke saath, pehle jaata hai. agra ne 2 me se 0 jeete aur aakhri hai.

## Samasya samjho

Turant code par mat koodo. Sorting ek library call hai. Kaam **comparator** hai: 2 clubs me kaun upar jaata hai? Aur is baar pehla level plain number nahi balki ek **fraction** hai. Statement ka word "exact" hi poori mushkil hai.

Statement ko tod kar dekho:

- **Ek club 3 values hai:** naam, uski jeet `w` aur uske games `g`.
- **Level 1 ratio `w / g` hai, zyada pehle.** Ye fraction hai, integer nahi. 7 / 10 aur 14 / 20 same ratio hain, bhale hi koi value nahi milti.
- **Level 2 games `g` hai, zyada pehle.** Ye sirf tab maayne rakhta hai jab ratios bilkul barabar hon.
- **Level 3 naam hai, dictionary order me.** Ye sirf tab maayne rakhta hai jab ratio aur games dono barabar hon.
- **Names sab alag hain**, to 3 levels har jodi ka faisla karte hain, aur table unique hai.

Ratio hi kyun, sirf jeet kyun nahi? Jis club ne 1000 games khele uski jeet aam taur par 10 games wale club se zyada hogi, bhale hi wo zyada tar haare. Ratio har size ke clubs ko ek scale par rakhta hai. Phir games level bade record ko inaam deta hai jab 2 ratios bilkul same hon: 20 games me 14 jeet 10 me 7 jaisa hi ratio hai, par wo mazboot saboot hai, to upar rank hota hai. Naam sirf table ko unique banane ke liye hai.

Hal pata nahi, par dhaancha pata hai:

```
read n clubs -> sort with 1 comparator: ratio (exact), then games, then name -> print the names
```

> **Note:** "Exact compare karke" ek bada ishaara hai. Ye kehta hai ki seedha auzaar, floating-point division, yahan kaafi nahi. Jab statement ye kahe, khud se poochho ki bina divide kiye compare kaise karein.

### Input ke sawaal

- Kitne clubs? **1 se 3 · 10^4 tak.**
- `w` aur `g` kitne bade? **`g` 1 se 10^9 tak, `w` 0 se `g` tak.** Har ek 32-bit `int` me aata hai.
- Kya `g` 0 ho sakta hai? **Nahi.** Har ratio defined hai. `w = 0` wale club ka ratio 0 hai, aur 0 / 1 aur 0 / 5 **same** ratio hain.
- Ek `w` aur ek `g` ka product? 10^9 · 10^9 = 10^18 tak. Ye `int` (lagbhag 2.1 · 10^9) me nahi aata par 64-bit `long long` ya `long` (lagbhag 9.2 · 10^18) me aata hai. Ye number poori samasya ki chaabi hai.

### Output ke sawaal

- Kitni lines? **`n`**, har line me 1 naam.
- Kya order unique hai? **Haan**, kyunki names sab alag hain.

Ab kaam pata hai. Chalo hal dhoondhte hain.

## Hal tak pahuncho

Chalo kuch chhoti tables haath se rank karte hain.

**Example 1:** `mumbai 7 10`, `delhi 3 4`, `pune 14 20`, `agra 0 2`, `surat 3 4` → `delhi surat pune mumbai agra`.

**Kyun ye example?** Isme saare 3 levels kaam aate hain. Ratios 0.75, 0.7 aur 0 clubs ko baant dete hain. delhi aur surat ratio aur games dono me barabar hain, to naam faisla karta hai. pune aur mumbai ratio me barabar hain par games me nahi, to games faisla karte hain, zyada pehle. Aur pune ka ratio, 14 / 20, mumbai ke 7 / 10 jaisa bilkul nahi dikhta: barabari dekhne ke liye reduce ya cross-multiply karna padta hai.

**Example 2:** `x 1 1`, `y 1000000000 1000000000`, `z 0 1` → `y x z`.

**Kyun ye example?** x aur y dono ne har game jeeta, to dono ke ratios bilkul 1 hain. Games faisla karte hain, aur y, 10^9 games ke saath, pehle jaata hai. Isme sabse badi possible values bhi hain: 10^9 · 1 aur 1 · 10^9 wo cross products hain jo hum compare karenge, to code ko 10^9 size ke numbers bina dikkat sambhalne chahiye.

**Example 3:** `kites 478319535 987890107`, `eagles 476244493 983604450` → `eagles kites`.

**Kyun ye example?** Jahan tak calculator dikhata hai, 2 ratios dono 0.48418293857861... hain. Wo barabar **nahi** hain: eagles ka ratio theek 1 / (983604450 · 987890107) se bada hai, lagbhag 10^-18. To eagles pehle jaata hai, bhale hi kites ne zyada games khele. Yahi test exact hal ko approximate hal se alag karta hai.

Haath se humne 7 / 10 aur 14 / 20 kaise compare kiya? School 2 tareeke deta hai. Dono fractions reduce karo: 14 / 20 = 7 / 10. Ya cross-multiply karo: 7 · 20 = 140 aur 14 · 10 = 140, barabar. Doosre tareeke me division bilkul nahi chahiye, aur ye positive denominators wale kinhi bhi 2 fractions par chalta hai.

Observations:

- Level 1 2 fractions compare karta hai. Fractions 2 multiplications se exact compare ho sakte hain.
- Products 10^18 tak hain, to unhe 64-bit integers chahiye.
- Level 1 ke baad baaki 2 levels aam integer aur string comparisons hain.

### Brute force

Seedha tareeka exact fractions aur selection sort use karta hai. Python ka `fractions.Fraction` ratio ko integers ki reduced jodi ki tarah exact rakhta hai, aur 2 fractions ko exact compare karta hai.

```
clubs = [(name, Fraction(w, g), g) for each club]
while clubs are left:
    best = the club with the highest Fraction; on a tie the most games; then the smallest name
    print best's name and remove it
```

Ye saaf taur par sahi hai: fractions exact hain, aur selection 3 rules ek ek karke follow karta hai.

Isme lagbhag n · (n − 1) / 2 comparisons lagte hain, n = 3 · 10^4 par lagbhag 4.5 · 10^8, har ek me fraction arithmetic. Bahut dheema, par chhote tests jaanchne ke liye achha. Ye hamare comparator ko ek alag tareeke se bhi jaanchta hai: ye kabhi haath se cross-multiply nahi karta.

### Optimal

**Bina divide kiye 2 fractions compare karna.** 2 clubs `a` aur `b` lo. Hume jaanna hai ki kya

```
w_a / g_a  >  w_b / g_b
```

Dono sides ko `g_a · g_b` se guna karo. Dono games kam se kam 1 hain, to `g_a · g_b` positive hai, aur inequality ko positive number se guna karne se uski disha wahi rehti hai. Milta hai

```
w_a * g_b  >  w_b * g_a
```

Yahi `<` aur `=` ke liye bhi sach hai. To 2 **products** compare karna bilkul batata hai ki 2 ratios kaise compare hote hain, aur products poore numbers hain. Koi rounding nahi ho sakti.

Chalo Example 1 par check karte hain: pune banaam mumbai. 14 · 10 = 140, aur 7 · 20 = 140. Barabar products, to barabar ratios, aur level 2 faisla karta hai. delhi banaam pune: 3 · 20 = 60 aur 14 · 4 = 56. 60 > 56, to delhi ka ratio bada hai, jo 0.75 > 0.7 se milta hai.

Ab mushkil wala, Example 3. eagles banaam kites ke liye 2 products hain:

- eagles ki jeet guna kites ke games: 476244493 · 987890107 = 470477223147930751.
- kites ki jeet guna eagles ke games: 478319535 · 983604450 = 470477223147930750.

Pehla theek 1 se bada hai. To eagles ka ratio bada hai, aur eagles pehle jaata hai. Dono numbers lagbhag 4.7 · 10^17 hain, 64 bits ke andar, aur 2 integers ki comparison 1 ka fark utna hi saaf dekhti hai jitna koi aur. Cross-multiplying ka poora matlab yahi hai.

**Kya products fit hote hain?** Har product ek `w` guna ek `g` hai, zyada se zyada 10^9 · 10^9 = 10^18. Signed 64-bit integer 9223372036854775807 tak rakhta hai, lagbhag 9.2 · 10^18. To wo fit hote hain, jagah bachi rehti hai. Par 32 bits me nahi aate, to values guna hone se **pehle** 64-bit honi chahiye.

**C++: 3 strict levels wala lambda.**

```cpp
sort(teams.begin(), teams.end(), [](const Team& a, const Team& b) {
    long long left = a.w * b.g, right = b.w * a.g;
    if (left != right) return left > right;   // better ratio first
    if (a.g != b.g) return a.g > b.g;         // same ratio: more games first
    return a.name < b.name;                   // then the name
});
```

`Team` struct `w` aur `g` ko `long long` me rakhta hai, to `a.w * b.g` 64-bit product hai. Level 1 `>` use karta hai, kyunki zyada ratio pehle jaata hai. Level 2 bhi `>` use karta hai: zyada games pehle. Level 3 strings par `<` use karta hai, jo dictionary order hai. Struct `const` reference se liya jaata hai, to har comparison par naam ki string copy nahi hoti.

**Ye comparator sahi kyun hai?** `std::sort` ko **strict weak ordering** chahiye. Iska ek saaf matlab hai, aur har hissa ek baar check karna faayde ka hai:

1. **Irreflexive:** `comp(a, a)` false hai. `a` ko khud se compare karo to `left == right`, `a.g == a.g`, aur `a.name < a.name` false hai. To result false hai.
2. **Asymmetric:** agar `comp(a, b)` true hai, to `comp(b, a)` false hai. Pehle level par jahan `a` aur `b` alag hain, `comp(a, b)` `>` ya `<` use karta hai, aur `a` aur `b` badalne se 2 sides badal jaate hain, jo sach strict comparison ko jhootha bana deta hai.
3. **Transitive:** agar `a` `b` se pehle aur `b` `c` se pehle, to `a` `c` se pehle. Hamara comparator bilkul triple (ratio, games, name) ka dictionary order hai, jahan ratio aur games "zyada pehle" aur naam "kam pehle" chalte hain. Har level asli order hai, ratios isliye kyunki wo numbers hain aur cross-multiplying unhe exact compare karta hai. Asli orders se bane triples ka dictionary order asli order hai.
4. **"Barabar" consistent hai:** 2 clubs "barabar" hain jab koi doosre se pehle na jaaye. Yahan ye sirf tab hota hai jab ratio, games aur naam sab same hon, matlab wahi club. To order asal me **total** order hai: alag clubs ki har jodi ka faisla hota hai.

Hissa 3 hi wo jagah hai jahan exactness maayne rakhti hai. Doubles ke saath "barabar" ka matlab kabhi kabhi "paas" hota, aur paas hona transitive nahi. Club A B ke "barabar" ho sakta hai, aur B C ke "barabar", jabki A saaf C se upar hai. Tab 4 rules toot jaate hain, aur sort ka result defined nahi rehta.

**Java: har level ke liye chune sides ke saath `Long.compare`.**

```java
record Team(String name, long w, long g) {}

Arrays.sort(teams, (a, b) -> {
    int c = Long.compare(b.w() * a.g(), a.w() * b.g());   // sides swapped: high ratio first
    if (c != 0) return c;
    if (a.g() != b.g()) return Long.compare(b.g(), a.g());  // more games first
    return a.name().compareTo(b.name());
});
```

Record ke fields `long` hain, to products 64-bit hain. `Long.compare(x, y)` negative number lautata hai jab `x < y`. Hume `a` pehle chahiye, negative result, jab `a` ka ratio **bada** ho, yaani jab `a.w · b.g > b.w · a.g`. To hum 2 products sides badal kar dete hain: `Long.compare(b.w * a.g, a.w * b.g)`. Ye theek tab negative hai jab `b.w · a.g < a.w · b.g`, jo hume chahiye. Games me bhi yahi trick: `Long.compare(b.g(), a.g())` zyada games pehle rakhta hai. Naam `compareTo` use karta hai, jo dictionary order hai.

Ye comparator sahi kyun hai? Ye negative number theek tab lautata hai jab `a` ko pehle jaana ho, positive theek tab jab `b` ko pehle jaana ho, aur 0 sirf club ko khud se compare karne par. `compare(a, b)` aur `compare(b, a)` ke sign hamesha ulte hote hain, kyunki har level ek `Long.compare` ya `compareTo` hai jiske 2 arguments badle hue hain. `Arrays.sort` ko yahi chahiye.

**Python aur JavaScript.** Python ka `sort` key leta hai, to reference ek comparator ko `functools.cmp_to_key` se lapetta hai. Comparator `before(a, b)` wahi 3 levels karta hai. Python integers kabhi overflow nahi hote, to `a[1] * b[2]` hamesha exact hai. JavaScript ka `Number` sirf 2^53 tak exact hai, lagbhag 9 · 10^15. Products 10^18 tak jaate hain, to reference `w` aur `g` ko `BigInt` ki tarah padhta hai aur `BigInt` products compare karta hai.

**Kya key use kar sakte hain?** Key ko har ratio ko 1 aisi value me badalna hoga jo sahi sort ho. Doubles kaafi exact nahi, jaisa hum dekhenge. Reduced fraction `(w / d, g / d)` jahan `d = gcd(w, g)` exact hai, aur barabari check karne ke liye achha hai, par 2 reduced fractions ko **order** karne ke liye phir bhi cross-multiply karna padta hai. To ordering ke liye yahan comparator natural auzaar hai, aur comparators bane hi aisi samasyaon ke liye hain.

### Lalchaane wale galat mod

**Galat mod 1: `w / g` ko doubles ki tarah compare karna.**

```cpp
double ra = (double)a.w / a.g, rb = (double)b.w / b.g;
if (ra != rb) return ra > rb;
```

Ye chhota hai, aur zyada tar tests pass karta hai. **Lekin ye galat jawab deta hai!** Example 3 dekho. Doubles me 476244493 / 983604450 aur 478319535 / 987890107 dono 0.48418293857861255 nikalte hain. Comparator barabar ratios dekhta hai, level 2 par girta hai, aur kites ko pehle rakhta hai kyunki kites ne zyada games khele. Sahi order me eagles pehle hai.

Aisa kyun hota hai? 2 ratios ke beech asli fark `|w_a · g_b − w_b · g_a| / (g_a · g_b)` hai. Upar wala hissa poora number hai. Agar ratios alag hain, to wo kam se kam 1 hai. Yahan wo theek 1 hai, aur neeche wala lagbhag 9.7 · 10^17, to fark lagbhag 1.03 · 10^-18 hai. Double me 53 bits precision hai. 0.48 ke paas 2 padosi doubles ka fark 2^-54 hai, lagbhag 5.6 · 10^-17. Ye hamare ratios ke fark se lagbhag 50 guna bada hai. To dono divisions ek hi double par round hote hain, aur comparator ke dekhne se pehle hi jaankari kho jaati hai.

Asli tests me iski sambhavna kitni hai? Chhote games, jaise 3 / 4 aur 7 / 10, ke saath doubles theek hain, kyunki alag ratios ke beech fark bade hain. Games ke saath khatra badhta hai: jab `g_a · g_b` lagbhag 10^16 se zyada ho, 2 alag ratios ek double share kar sakte hain. Hamari limits `g` ko 10^9 tak jaane deti hain, to aisi jodiyan hoti hain, aur tests me unme se bahut si hain.

> **Note:** Fractions compare kar rahe ho? Integers me cross-multiply karo. Check karo ki 2 products tumhare type me aate hain: yahan zyada se zyada 10^18, 64 bits ke andar.

**Galat mod 2: C++ comparator me `<=`.** Koi sochta hai: "ratios barabar hon to farak nahi padta kaun pehle jaaye", aur level 1 ke liye `return left >= right;` likhta hai, ya kahin aur `<=`. Ab `comp(a, a)` **true** hai, jo strict weak ordering ka rule 1 todta hai. C++ standard kehta hai ki tab `std::sort` ka behaviour **undefined** hai.

Asal me kya galat hota hai? `std::sort` ek quicksort hai jiske end me insertion sort hai. Tez rehne ke liye uske andar ke loops bounds checks chhod dete hain. "Jab tak element pivot se chhota hai, left chalo" jaisa loop is baat par tika hai ki pivot khud se chhota nahi, to loop zyada se zyada pivot par ruk jaana chahiye. `<=` ke saath "chhota ya barabar" pivot ke liye bhi sach hai, to bahut se barabar elements wale array par loop array ki shuruaat ya end se aage chal sakta hai. Tab wo aisi memory padh sakta hai jo vector ka hissa nahi, galat order de sakta hai, ya segmentation fault se crash ho sakta hai. Ye compiler, input aur kismat par nirbhar hai. Kyunki result ka andaaza nahi lagaya ja sakta, hum ise test case ki tarah use nahi karte, par tumhe ise kabhi nahi likhna chahiye.

Barabar items ko `<=` nahi chahiye. `<` ke saath barabar items "na pehle na baad" hain, aur sort unhe kisi bhi order me rakhne ko aazaad hai. Bilkul wahi matlab jo hume chahiye.

**Galat mod 3: games level bhoolna.** Ratio exact compare hota hai, par barabar ratios ke liye comparator seedha naam par jaata hai. Example 1 me ye mumbai ko pune se pehle rakhta hai, kyunki `mumbai < pune`. Statement kehta hai pune pehle, kyunki 20 games 10 se aage hain. Statement ka har level comparator me hona chahiye, sahi order me.

**Galat mod 4: Java me ghatao aur cast karo.** Chhote numbers ki aadat: `return (int) (b.w * a.g - a.w * b.g);`. Products `long` hain aur sahi. Difference bhi `long` ki tarah sahi hai, size me lagbhag 10^18 tak. Par `int` me cast sirf neeche ke 32 bits rakhta hai. 4294967297 ka difference 1 ban jaata hai, aur 2147483648 ka difference −2147483648. Sign ab random hai, order galat nikalta hai, aur bade inputs par Java ka sort "Comparison method violates its general contract!" bhi phenk sakta hai. Fix hai kabhi difference return na karna: 2 products ka `Long.compare` lautao.

**Galat mod 5: `int` fields.** `int w, g` ke saath product `a.w * b.g` 32 bits me nikalta hai aur kuch aur hone se pehle overflow ho jaata hai, C++ aur Java dono me. C++ me signed overflow undefined behaviour hai; Java me wo chupchaap ghoom jaata hai. Dono tarah, values ko `long long` ya `long` me rakho, ya pehle 1 factor cast karo: `(long long) a.w * b.g`.

## Code likho

Comparator sahi ho to code chhota hai. Pehle sanity checks:

- Kya `w` aur `g` guna karne se **pehle** `long long` (C++) ya `long` (Java) me rakhe hain?
- Kya level 1 `w_a · g_b` ko `w_b · g_a` se compare karta hai, zyada ratio pehle?
- Kya level 2 **zyada** games pehle rakhta hai, aur kya level 3 names par dictionary order use karta hai?
- Kya har C++ level strict `>` ya `<` use karta hai, kabhi `>=` ya `<=` nahi?
- Kya Java comparator `Long.compare` ya `compareTo` lautata hai, kabhi difference nahi?
- JavaScript me kya products `BigInt` hain?
- Kya input tez padha jaata hai, aur output ek string me banakar ek baar print hota hai?

[[code-tabs]]

C++ aur Java code line by line milte hain: har club ko 64-bit numbers wale struct ya record me padho, 3-level comparator ke saath 1 sort, names print karo. C++ me reader ek chhota `fread` parser hai; Java me `BufferedReader` aur `StringTokenizer`. C reference `long long` fields wala `struct` aur wahi 3 levels wala `qsort` compare function use karta hai, comparisons se −1 ya 1 lautata hai aur naam ke liye `strcmp`.

> **Note:** `cmp_to_key` har comparison par ek Python function call karta hai. 3 · 10^4 clubs ke liye ye lagbhag 4.5 · 10^5 calls hain, ek second se kaafi kam, 3000 ms limit ke andar.

## Jaancho aur seekho

Chalo code ko 4 clubs par chalate hain: `hawks 3 4`, `bulls 6 8`, `lions 2 3` aur `owls 0 5`. Hum har club ka padha jaana, sort, aur table dekhte hain.

[[visual:standings-dry-run]]

hawks aur bulls dono ka ratio 3 / 4 hai: cross products 3 · 8 = 24 aur 6 · 4 = 24 hain, barabar. bulls ne 8 games khele aur hawks ne 4, to bulls pehle jaata hai. lions ka 2 / 3 hai: hawks ke saamne 2 · 4 = 8 aur 3 · 3 = 9, to lions neeche hai. owls ka 0 hai, sabse neeche. Table hai bulls, hawks, lions, owls.

**Time complexity:** sort ke liye O(n log n) comparisons, n = 3 · 10^4 par lagbhag 4.5 · 10^5. Har comparison 2 multiplications aur zyada se zyada 3 comparisons hai, O(1), kyunki names me zyada se zyada 8 letters hain. Padhna aur print karna O(n) hai.

**Space complexity:** clubs aur output ke liye O(n).

Dilchasp observations:

- **Fraction 2 integers hai.** Use waise hi rakho. Divide karna 2 exact numbers ko 1 approximate number bana deta hai.
- **Cross-multiplying ko positive denominators chahiye.** Agar denominator negative ya 0 ho sakta, to guna karne se inequality palat jaati ya mit jaati. Yahan `g ≥ 1`, to safe hai.
- **Comparator ke rules hain.** Irreflexive, asymmetric, transitive. `<=` pehla todta hai, aur inexact barabari teesra.
- **Har level, order me.** Sirf ratio table rank nahi karta; games aur naam rule ka hissa hain.

Humne kaise test kiya:

- Brute force, exact `Fraction`s aur selection, har chhote test ko jaanchta hai.
- "Near" tests clubs ki aisi jodiyan hain jinke ratios theek 1 / (g_a · g_b) se alag hain, games 10^9 ke paas. Kam ratio wale ke hamesha zyada games hain, to double comparator, jo unhe barabar dekhta hai, games level par girta hai aur unhe galat order me rakhta hai.
- "Equal" tests bahut se clubs ko alag sizes me same ratio dete hain, jaise 3 / 7, 6 / 14 aur 3000 / 7000, to zyada tar jodiyon ka faisla games level aur naam level karte hain. Ye missing games level pakadte hain.
- "Big" tests me `w` aur `g` 10^9 ke paas hain, to cross products ke differences bahut bade hain. Ye subtract-and-cast comparator pakadte hain.
- "Ends" tests sirf ratios 0 aur 1 use karte hain, jahan bahut se clubs ratio aur games dono par barabar hain, to naam level faisla karta hai.
- Boundary tests `g = 1` aur `g = 10^9`, `w = 0` aur `w = g` use karte hain.

Aisi jodi kaise banayein jiske ratios theek 1 / (g_a · g_b) se alag hon? Hume `w_a · g_b − w_b · g_a = 1` chahiye. 10^9 ke paas 2 game counts `g_a < g_b` chuno jinka koi common factor na ho. Tab `g_b` ka `g_a` modulo inverse hai: ek number `w_a` jisse `w_a · g_b` ko `g_a` se divide karne par remainder 1 bache. Python use `pow(g_b, -1, g_a)` ki tarah deta hai, aur extended Euclid method kisi bhi language me deta hai. Tab `w_b = (w_a · g_b − 1) / g_a` poora number hai, aur 2 clubs `(w_a, g_a)` aur `(w_b, g_b)` utne paas hain jitne in games ke saath 2 ratios ho sakte hain. Generator wahi jodiyan rakhta hai jahan `w_b ≤ g_b`, to dono clubs valid hain. Aisi jodiyon ko Farey sequence me padosi kehte hain, aur wo har us comparison ke liye sabse mushkil inputs hain jo exact nahi.

Humne har galat hal ko tests par chalaya aur check kiya ki har ek apne expected verdict se fail hota hai. Double comparator near tests par fail hota hai. Missing games level equal aur ends tests par aur sample 1 par fail hota hai. Subtract-and-cast comparator big aur random tests par fail hota hai.

Aam galtiyan:

- `w / g` ko `double` ki tarah divide karna, ya aur bura, integers ki tarah (integer division me `7 / 10` 0 hai).
- C++ comparator me `>=` ya `<=` likhna.
- Games level bhoolna, ya kam games pehle rakhna.
- Java comparator se difference return karna.
- 2 `int` values guna karna.
- JavaScript me `BigInt` bhoolna.
- Galat jodiyan guna karna: `w_a · g_a` banaam `w_b · g_b` kuch kaam ka compare nahi karta. Har club ki jeet **doosre** club ke games ke saath jaati hai.
- Ratio ulta padhna, `g / w`, jo bina jeet wale club ke liye 0 se divide bhi karta hai.

Is chapter ke related problems: `weighted-job-order` (exchange argument jo wahi cross-multiplied comparison tak le jaata hai) aur `team-stable-groups` (kai sort levels aur ties ke rules).

Interview follow-ups:

- **Agar `w` aur `g` 10^18 tak ho sakein?** Products 10^36 tak jaate hain. C++ me unhe `__int128` ki tarah compare karo, jo lagbhag 1.7 · 10^38 tak rakhta hai. Java me low product ke saath `Math.multiplyHigh`, ya `BigInteger` use karo.
- **Agar `g` 0 ho sake?** Tab ratio defined nahi, aur statement ko batana hoga ki aise clubs kahan jaayein, jaise neeche. Use cross-multiplying se pehle alag level ki tarah sambhalo, kyunki 0 se guna karne par har comparison barabar dikhta hai.
- **Agar ratio aur games barabar hone par 2 clubs ek rank share karein?** Pehle jaisa sort karo, phir table par chalo: club ko naya rank sirf tab milta hai jab uska ratio ya games upar wale club se alag hon, phir se cross-multiply karke check.
- **Agar sirf top 10 chahiye?** C++ me usi comparator ke saath `partial_sort` use karo, ya size 10 ka heap.
- **Double comparison me ek chhota epsilon kyun na jodein?** Epsilon "barabar" ko "paas" bana deta hai, jo transitive nahi, aur epsilon se paas ratios par phir bhi fail hota hai. Exact integers ki aisi koi seema nahi.

**Revision card:** 1 comparator: `long long` / `long` me `w_a · g_b` banaam `w_b · g_a`, zyada pehle; phir zyada games; phir naam; sirf strict `>` aur `<`, Java me `Long.compare`, JavaScript me `BigInt`; O(n log n); kabhi doubles nahi, kabhi `<=` nahi, kabhi difference ka `(int)` nahi.

**Fractions ko 64-bit integers me cross-multiply karke compare karo, aur comparator ka har level strict rakho.**
