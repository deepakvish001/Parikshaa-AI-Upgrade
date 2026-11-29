## Samasya

**`n` orders 1 machine par ek ke baad ek chalte hain. Order `i` `t` minute leta hai aur taiyar hone tak har minute `w` rupaye ki keemat rakhta hai. Kaam ka wo order chuno jo total `w · C` ko sabse chhota banaye, jahan `C` finish time hai, aur wo total 10^9 + 7 modulo print karo.**

```
Input:
3
3 1
1 2
2 2

Output:
14
```

Best plan pehle order 2 silta hai. Wo minute 1 par taiyar hota hai aur 2 · 1 = 2 ki keemat rakhta hai. Phir order 3 minute 1 + 2 = 3 par taiyar hota hai aur 2 · 3 = 6. Phir order 1 minute 3 + 3 = 6 par taiyar hota hai aur 1 · 6 = 6. Total 2 + 6 + 6 = 14 hai. Baaki 5 plans sab zyada mehnge hain.

## Samasya samjho

Turant code par mat koodo. Input orders ka ek set hai, aur output 1 number. Beech me ek chunaav hai: plan, yaani `n` orders ka ek order. n! plans hain, to sab try nahi kar sakte. Hume samajhna hai ki **kaunsa** plan best hai, aur ye samasya ye saabit karne ke baare me hai ki ek sort use dhoondh leta hai.

Statement ko tod kar dekho:

- **1 machine, koi break nahi.** Plan ka pehla order minute 0 par shuru hota hai. Har agla order usi pal shuru hota hai jab pichhla khatam ho. To kisi order ka finish time plan me usse pehle ke aur khud uske saare orders ke times ka jod hai.
- **1 order ki keemat `w · C` hai.** Bada `w` matlab be-sabar customer. Bada `C` matlab order ne der tak intezaar kiya.
- **Total saare orders ka jod hai.** Hume sabse chhote total wala plan chahiye.
- **Jawab 10^9 + 7 modulo print hota hai.** Pehle hume asli sabse chhota total dhoondhna hai, aur sirf tab use chhota karna hai. Modulo sirf isliye hai kyunki number bahut bada hai.

Hal pata nahi, par dhaancha pata hai:

```
read n orders -> find the best plan (a sort, with the right rule) -> walk the plan, add up w * C -> print modulo
```

> **Note:** "Minimum ko ek prime modulo print karo" ka matlab kabhi "remainder ko minimise karo" nahi hota. Plan hum asli costs se chunte hain. Modulo sirf us aakhri number par lagta hai jo hum print karte hain.

### Input ke sawaal

- Kitne orders? **1 se 4 · 10^4 tak.**
- `t` aur `w` kitne bade? **1 se 10^9 tak.** Har ek 32-bit `int` me aata hai, par unme se 2 ka product 10^18 ho sakta hai. Uske liye 64 bits chahiye: C++ me `long long`, Java me `long`. 10^18 64-bit limit lagbhag 9.2 · 10^18 se neeche hai, to fit hota hai.
- Finish time kitna bada ho sakta hai? `n · 10^9` = 4 · 10^13 tak. Uske liye bhi 64 bits chahiye.
- Asli total kitna bada ho sakta hai? Lagbhag `(sum of w) · (sum of t)` tak, jo 4 · 10^13 · 4 · 10^13 = 1.6 · 10^27 hai. Ye 64 bits me bhi nahi aata. Isi wajah se jawab 10^9 + 7 modulo print hota hai.
- Kya 2 orders bilkul same ho sakte hain? **Haan.** Kya `t` ya `w` 0 ho sakte hain? **Nahi**, dono kam se kam 1 hain, to har ratio `t / w` ek positive number hai. Ye kaam aayega.

### Output ke sawaal

- Kya print karna hai? **1 integer**, sabse chhota total 10^9 + 7 modulo.
- Kya ye unique hai? **Haan.** Kai plans ka sabse chhota total same ho sakta hai, par total khud 1 number hai.

Ab kaam pata hai. Chalo hal dhoondhte hain.

## Hal tak pahuncho

Chalo chhote cases haath se dekh kar rule dhoondhte hain.

**Example 1:** `(3, 1)`, `(1, 2)`, `(2, 2)` → `14`.

**Kyun ye example?** Ye itna chhota hai ki saare 6 plans haath se check ho jaayein, aur best plan seedhe tareeke se na "sabse chhota pehle" hai na "sabse badi penalty pehle". Orders 2 aur 3 ki penalty 2 same hai, aur order 2 chhota hai. Order 1 sabse lamba hai aur uski penalty sabse kam hai, to wo aakhir me jaata hai. Ye ye bhi dikhata hai ki finish times kaise judte hain: 1, phir 3, phir 6.

**Example 2:** `(4, 1)`, `(4, 5)` → `28`.

**Kyun ye example?** Dono orders 4 minute lete hain, to shortest-first idea ke paas kehne ko kuch nahi. Penalty faisla karti hai: be-sabar customer ko pehle silne se 5 · 4 + 1 · 8 = 28 milta hai, jabki ulta 1 · 4 + 5 · 8 = 44 deta hai. Jo hal `w` ko ignore kare wo galat chun sakta hai.

**Example 3:** `(999999998, 999999997)`, `(999999999, 999999998)` → `242`.

**Kyun ye example?** 2 ratios `t / w` lagbhag same hain: lagbhag 1.000000001000000003 aur 1.000000001000000002. Order 2 ka ratio thoda chhota hai aur use pehle jaana chahiye. 2 plans ki keemat me theek 1 ka fark hai, to order galat hone se print hua jawab 242 se 243 ho jaata hai. Yahi wo case hai jo doubles wali comparison ko todta hai. Hum is par wapas aayenge.

### Asli sawaal: 2 padosi

Poore plans compare nahi kar sakte, bahut zyada hain. To chalo plan me sabse chhota badlaav dekhte hain: **paas paas ke 2 orders badlo**.

Maan lo plan me order `a` order `b` se theek pehle hai, aur unse pehle sab kuch minute `T` par khatam hota hai. `a` pehle ho to:

- `a` `T + t_a` par khatam hota hai aur `w_a · (T + t_a)` ki keemat rakhta hai.
- `b` `T + t_a + t_b` par khatam hota hai aur `w_b · (T + t_a + t_b)` ki keemat rakhta hai.

`b` pehle ho to:

- `b` `T + t_b` par khatam hota hai aur `w_b · (T + t_b)` ki keemat rakhta hai.
- `a` `T + t_b + t_a` par khatam hota hai aur `w_a · (T + t_b + t_a)` ki keemat rakhta hai.

Baaki saare orders ka kya? `a` aur `b` se pehle wale chhue nahi jaate. Unke baad wale dono plans me `T + t_a + t_b` par shuru hote hain, kyunki unse pehle wahi 2 orders hue. To sirf ye 2 keematein badalti hain.

Ab ghatao. `T` wala har term dono plans me hai: `w_a · T` aur `w_b · T`. Wo kat jaate hain. `w_a · t_a` aur `w_b · t_b` terms bhi dono me hain. Jo bachta hai:

```
cost(a first) - cost(b first) = w_b * t_a - w_a * t_b
```

To `a` pehle theek tab behtar hai jab `w_b · t_a < w_a · t_b`, yaani jab **t_a · w_b < t_b · w_a**. Dono `w` values positive hain, to dono sides ko `w_a · w_b` se bina sign palte divide kar sakte hain:

```
t_a / w_a  <  t_b / w_b
```

Yahi rule hai. Jis order ka **time per rupaya penalty** chhota ho use pehle rakho. `t / w` ko aise padho: "penalty ka har rupaya kitne minute machine time khareedta hai". Jo order chhota aur be-sabar hai uska ratio chhota hai aur use jaldi jaana chahiye. Jo order lamba aur aaraam wala hai uska ratio bada hai aur wo intezaar kar sakta hai.

Chalo Example 1 par check karte hain. Ratios hain 3 / 1 = 3, 1 / 2 = 0.5 aur 2 / 2 = 1. Chhote se bade: order 2, order 3, order 1. Yahi plan humne paaya tha. Example 2 me ratios 4 aur 0.8 hain, to `w = 5` wala order pehle jaata hai. Phir se sahi.

Observations:

- Fark sirf `a` aur `b` par nirbhar hai, `T` par nahi aur baaki orders par nahi. Isi se sort mumkin hota hai.
- Agar `t_a · w_b = t_b · w_a`, to 2 plans ki keemat bilkul same hai. Barabar ratios wale orders kisi bhi order me ja sakte hain.
- Rule 2 products compare karta hai. Hume kabhi divide karne ki zaroorat nahi.

### Brute force

Rule par bharosa karne se pehle, best plan dhoondhne ka ek tareeka chahiye jo use bilkul use na kare.

Saare n! plans try karna sabse seedha tareeka hai, par 12 orders ke liye bhi ye 479001600 plans hain. Behtar brute force hai **subsets par DP**. `best[mask]` ko set `mask` ke orders ko pehle, kisi bhi order me, silne ki sabse kam keemat maano. Agar ye orders pehle hon, to wo minute `T(mask)` par khatam hote hain, unke times ka jod, chahe kisi bhi order me sile gaye hon. To agla order `j` jodne ki keemat `w_j · (T(mask) + t_j)` hai:

```
best[empty set] = 0
for each mask, for each order j not in mask:
    best[mask + j] = min(best[mask + j], best[mask] + w_j * (T(mask) + t_j))
answer = best[all orders]
```

Ye saaf taur par sahi hai: har plan khaali set se poore set tak ka ek raasta hai, ek baar me 1 order jodte hue, aur DP har set tak ka sabse sasta raasta rakhta hai. Ye kabhi ratios nahi dekhta. Ye 2^n · n steps karta hai, jo 14 orders ke liye theek hai aur 4 · 10^4 ke liye na-mumkin. Hum ise chhote tests par tez hal jaanchne ke liye use karte hain.

### Optimal

**Daava.** Orders ko `t / w` se chhote se bade sort karna sabse chhote total wala plan deta hai.

**Proof: exchange argument.** Koi bhi plan `P` lo. 2 orders ko **inversion** kaho agar bade ratio wala `P` me pehle aata ho. Agar `P` me koi inversion nahi, to wo ratio se sorted hai.

Agar `P` me inversion hai, to 2 **padosiyon** ke beech bhi inversion hai. Kyun? Plan par chalo. Agar har padosi jodi ratio order me hoti, to poora plan sorted hota aur koi inversion hoti hi nahi. To kuch padosi `a`, `b` aise khade hain ki `a` `b` se theek pehle hai aur `t_a / w_a > t_b / w_b`.

Unhe badlo. Hamare formula se keemat `w_a · t_b − w_b · t_a` badalti hai, jo negative hai kyunki `t_b · w_a < t_a · w_b`. To naya plan **kam** keemat ka hai. 2 padosiyon ka swap theek wahi 1 inversion theek karta hai aur koi aur inversion na banata hai na hatata hai, kyunki baaki har jodi apna aapsi order rakhti hai. To inversions ki ginti 1 se ghat jaati hai.

Best plan se shuru karo, use `P*` kaho. Agar usme strictly alag ratios wali padosi inversion hoti, to swap use sasta bana deta, jo na-mumkin hai. To `P*` me aisi inversion nahi. Usme ab bhi **barabar** ratios wale padosi kisi bhi order me ho sakte hain, par unhe badalne se keemat 0 badalti hai. To hum `P*` ko sorted plan me badal sakte hain, ek ek zero-cost swap se, bina uski keemat badle. Isliye sorted plan ki keemat `P*` jitni hai. Wo ek best plan hai.

Yahi tark dikhata hai ki **har** sorted plan ki keemat same hai, barabar ratios chahe kisi bhi order me hon. To hume koi tie-break nahi chahiye. Unstable sort bhi yahan theek hai.

> **Note:** Exchange argument ke 3 kadam hain. 2 padosiyon ke swap par keemat ka badlaav nikalo. Dikhao ki wo sirf un 2 items par nirbhar hai. Phir dikhao ki koi bhi plan aise swaps se sort ho sakta hai jo use kabhi bura nahi banate. Bahut se greedy orderings aise hi saabit hote hain.

**Comparator.** Hamara rule code ki tarah: `a` `b` se pehle jab `t_a · w_b < t_b · w_a`.

Ye `sort` ke liye valid comparator kyun hai? Kyunki ye bilkul "fraction `t_a / w_a` fraction `t_b / w_b` se chhota hai" hai, aur positive denominators wale fractions asli order banate hain. Strictness hai: `a` ko khud se compare karo to dono sides `t_a · w_a` hain, to `<` false hai. Transitivity hai kyunki fractions ke liye hai. Barabar ratios wale orders is order me "barabar" hain, aur sort unhe kisi bhi order me rakh sakta hai, jo proof ke hisaab se theek hai.

**C++: 64-bit products wala lambda.**

```cpp
sort(jobs.begin(), jobs.end(), [](const pair<long long, long long>& a, const pair<long long, long long>& b) {
    return a.first * b.second < b.first * a.second;   // t_a * w_b < t_b * w_a
});
```

Har order ek `pair<long long, long long>` hai jo `(t, w)` rakhta hai. Fields `long long` hain, to `a.first * b.second` 64 bits me nikalta hai. Uski sabse badi value 10^9 · 10^9 = 10^18 hai, `long long` limit lagbhag 9.2 · 10^18 se neeche. Lambda sirf strict "chhota" ke liye `true` lautata hai, to ye strict order hai jaisa `sort` ko chahiye. Ye kuch divide nahi karta aur floating point use nahi karta, to comparison exact hai.

**Java: 64-bit products par `Long.compare`.**

```java
record Job(long t, long w) {}

Arrays.sort(jobs, (a, b) -> Long.compare(a.t() * b.w(), b.t() * a.w()));
```

Record ke fields `long` hain, to 2 products 64 bits me nikalte hain. `Long.compare` unhe compare karke −1, 0 ya 1 lautata hai. Ye unhe kabhi ghatata nahi. 10^18 ke paas ke 2 products ka ghatav yahan `long` me aa bhi jaata, par `Long.compare` wo aadat hai jo kabhi nahi tootti.

Ye comparator sahi kyun hai? Ye negative number theek tab lautata hai jab `t_a / w_a < t_b / w_b`, positive theek tab jab bada ho, aur barabar ratios ke liye 0. `compare(a, b)` aur `compare(b, a)` ke sign ulte hain, kyunki `a` aur `b` badalne se 2 products badal jaate hain.

**Keemat jodna.** Sort ke baad plan par ek clock ke saath chalo:

```
clock = 0, total = 0
for each order (t, w) in the plan:
    clock += t                        # the finish time C of this order
    total = (total + w * clock) % MOD
```

C++ aur Java me `clock` asli finish time rehta hai, zyada se zyada 4 · 10^13, to 64 bits me aata hai. Product `w · clock` 4 · 10^22 ho sakta hai, jo nahi aata, to pehle chhota karte hain: `w % MOD * (clock % MOD)`. Dono factors 10^9 + 7 se neeche hain, to product lagbhag 1.0 · 10^18 se neeche hai aur fit hota hai. Phir dobara `% MOD` lete hain. Python me integers kabhi overflow nahi hote, to reference asli keematein jodta hai aur aakhir me ek baar modulo leta hai. JavaScript me reference har cheez ke liye `BigInt` use karta hai: comparator ke products 10^18 tak jaate hain, 2^53 se bahut aage, jahan JavaScript `Number` digits khone lagta hai.

**Python ka comparator.** Python ka `sort` key leta hai, comparator nahi. `functools.cmp_to_key` ek comparator function ko key me lapet deta hai. Reference ka `before(a, b)` 2 products se −1, 0 ya 1 lautata hai, bilkul Java ke `compare` ki tarah. Python ke integers exact hain, to products bhi exact hain. `t / w` jaisi key wahi floating-point dikkat wapas le aati jo hum abhi dekhenge.

### Lalchaane wale galat mod

**Galat mod 1: ratios ko doubles ki tarah compare karna.** Rule kehta hai "`t / w` se sort karo", to natural code hai:

```cpp
return (double)a.first / a.second < (double)b.first / b.second;
```

**Lekin ye galat jawab deta hai!** `double` lagbhag 15 se 16 significant digits rakhta hai. Example 3 dekho. Ratios hain:

- 999999999 / 999999998 = 1.000000001000000002...
- 999999998 / 999999997 = 1.000000001000000003...

Ye pehli baar 18th significant digit me alag hote hain. 1 ke paas 2 padosi doubles lagbhag 2.2 · 10^-16 door hote hain, in 2 ratios ke lagbhag 10^-18 ke fark se bahut zyada. To dono divisions ek hi double par round hote hain, 1.000000001. Comparator 2 barabar values dekhta hai aur dono taraf `false` lautata hai. Sort 2 orders ko tie maanta hai aur unhe input jaisa chhod deta hai, bada ratio pehle. Plan best se 1 zyada ka hai, aur program 242 ki jagah 243 print karta hai.

2 alag ratios ke beech fark kitna chhota ho sakta hai? Fractions `p / q` aur `r / s` ke liye fark `|p · s − r · q| / (q · s)` hai, aur fractions alag hon to upar wala hissa kam se kam 1 hai. `q` aur `s` 10^9 tak hon to fark 1 / 10^18 jitna chhota ho sakta hai. 1 ke paas double use nahi dekh sakta. Cross-multiplication poore numbers `p · s` aur `r · q` ko exact compare karta hai, to 1 ka fark utni hi aasaani se dekhta hai jitna 10^17 ka.

Kya `long double` bacha sakta hai? Kuch compilers par `long double` me lagbhag 19 digits hote hain, jo yahan sanyog se kaafi hai. Doosron par wo `double` jaisa hi hai. Jo code ek judge par sahi aur doosre par galat ho wo hal nahi hai. Exact integer comparison har jagah sahi hai.

> **Note:** Agar comparison integers se ho sakta hai, to integers se karo. Positive `b` aur `d` ke liye `a / b` ko `c / d` se compare karne ke liye `a · d` ko `c · b` se compare karo, aur check karo ki products tumhare type me aate hain.

**Galat mod 2: sabse chhota order pehle.** Sirf `t` se sort karna ek mashhoor rule hai, aur wo tab sahi hai jab har `w` same ho. Yahan wo penalties ignore karta hai. Example 2 me dono orders 4 minute lete hain. `t` se sort unhe input order me rakhta hai, sasta customer pehle, aur 28 ki jagah 44 deta hai. Aam taur par chhoti penalty wala chhota order der se karna faayde ka ho sakta hai, to sirf time kaafi nahi.

**Galat mod 3: sahi formula 32 bits me.** Java me koi fields `int` likhta hai, kyunki `t` aur `w` `int` me aate hain, aur phir `Long.compare(a.t * b.w, b.t * a.w)` use karta hai. `Long` ki wajah se ye safe lagta hai. Par Java `a.t * b.w` ko `int` guna `int`, 32 bits me nikalta hai, aur sirf uske baad call ke liye result ko `long` banata hai. 10^9 · 10^9 = 10^18 32 bits me ghoom kar ek bematlab number ban jaata hai, aksar negative. Comparator galat jawab deta hai, plan galat hota hai, aur bade inputs par Java ka sort "Comparison method violates its general contract!" bhi phenk sakta hai. Fix hai fields ko `long` banana, ya `(long) a.t * b.w` likhna. C++ me `int` fields ke saath yahi bug aata hai, aur wahan aur bura hai: signed overflow undefined behaviour hai.

**Galat mod 4: sabse badi penalty pehle.** Galat mod 2 ka ulta. Ye tab sahi hai jab har `t` same ho, jaise Example 2 me, aur warna galat. Example 1 me orders 2 aur 3 dono ki sabse badi penalty 2 hai, aur order 1 ki penalty 1, to yahan ye rule sanyog se chal jaata hai. Par `(100, 2)` aur `(1, 1)` lo: sabse badi penalty wala rule 100 minute wala order pehle silta hai, 2 · 100 + 1 · 101 = 301, jabki ratio rule 1 minute wala pehle silta hai, 1 · 1 + 2 · 101 = 203.

**`<=` par ek baat.** Is comparator ke liye `<=` likhna lalchata hai, kyunki "barabar ratios kisi bhi taraf ja sakte hain". C++ me ye is rule ko todta hai ki `comp(a, a)` false hona chahiye. `std::sort` is rule se apne andar ke loops bina bounds checks ke rokta hai, aur bahut se barabar items par `<=` ke saath wo array ke end se aage jaakar crash kar sakta hai. Barabar ratios `<` se pehle hi sambhal jaate hain: sort unhe barabar kehta hai aur kisi bhi order me rakhne ko aazaad hai.

## Code likho

Plan saaf hai, to code chhota hai. Pehle sanity checks:

- Kya `t` aur `w` guna hone se **pehle** 64-bit types (`long long`, `long`) me rakhe hain?
- Kya comparator `t_a · w_b` ko `t_b · w_a` se compare karta hai, C++ me `<` aur Java me `Long.compare` ke saath, bina division?
- Kya clock asli finish time hai, ab tak ke times ka 64-bit jod?
- Kya har keemat `w % MOD * (clock % MOD) % MOD` ki tarah chhoti hoti hai, taaki product fit ho?
- Kya modulo sirf aakhri jod par lagta hai, plan chunne me kabhi nahi?
- JavaScript me kya products `BigInt` hain?
- Kya input tez padha jaata hai?

[[code-tabs]]

C++ aur Java code line by line milte hain: orders padho, cross-multiply karne wale comparator ke saath 1 sort, `clock` aur `total` wala walk, print. C++ ek chhote `fread` parser se padhta hai; Java `StreamTokenizer` use karta hai jisme digits word characters hain, phir `Long.parseLong`. C reference 2 `long long` fields wala `struct` aur ek `qsort` compare function use karta hai jo `(l > r) - (l < r)` lautata hai, 2 values se bina ghatav −1, 0 ya 1 paane ka aam tareeka.

> **Note:** `cmp_to_key` Python se har comparison par ek Python function call karwata hai, jo plain key se dheema hai. 4 · 10^4 orders ke liye ye ek second se kaafi kam leta hai, limit ke bahut andar.

## Jaancho aur seekho

Chalo code ko 4 orders par chalate hain: `(2, 1)`, `(3, 3)`, `(1, 4)` aur `(4, 2)`. Hum orders ka padha jaana, sort, aur walk ke dauraan clock aur total dekhte hain.

[[visual:jobs-dry-run]]

Ratios hain 2, 1, 0.25 aur 2. Sort `(1, 4)` ko pehle rakhta hai, phir `(3, 3)`, phir ratio 2 wale 2 orders. Wo 2 kisi bhi taraf ja sakte hain. Walk: `(1, 4)` minute 1 par taiyar hai aur 4 ki keemat. `(3, 3)` minute 4 par taiyar hai aur 12. `(2, 1)` minute 6 par taiyar hai aur 6. `(4, 2)` minute 10 par taiyar hai aur 20. Total 4 + 12 + 6 + 20 = 42 hai. Agar ratio 2 wale 2 orders badle jaate, to `(4, 2)` minute 8 par 16 ke saath aur `(2, 1)` minute 10 par 10 ke saath taiyar hota, aur total phir se 4 + 12 + 16 + 10 = 42 hota. Barabar ratios sach me same keemat ke hain.

**Time complexity:** sort ke liye O(n log n), n = 4 · 10^4 par lagbhag 6 · 10^5 comparisons, har ek me 2 multiplications aur 1 comparison. Walk O(n) hai.

**Space complexity:** orders ke liye O(n).

Dilchasp observations:

- **Proof ne comparator chuna.** Humne "ratio se sort" guess nahi kiya. Swap formula `w_b · t_a − w_a · t_b` ne bataya ki 2 padosiyon me kaun pehle jaata hai, aur exchange argument ne dikhaya ki ye local rule global best deta hai.
- **Yahan ties free hain.** Kyunki barabar ratios dono order me same keemat ke hain, comparator ko tie-break nahi chahiye. Ye kam hota hai aur har exchange samasya me check karne layak hai.
- **Exact approximate se behtar hai.** Ratio ek fraction hai. Cross-multiplying use integers ki jodi rakhta hai aur exact compare karta hai.
- **Types do baar maayne rakhte hain.** Products ko 64 bits chahiye, aur aakhri jod ko usse bhi zyada, isi liye statement modulo use karta hai.

Humne kaise test kiya:

- Subset DP, jo har plan try karta hai aur ratios ke baare me kuch nahi jaanta, 14 tak orders wale har test ko jaanchta hai.
- "Near" tests `(x + 1, x)` aur `(x, x − 1)` jaise orders jodte hain, `x` 10^9 ke paas, bada ratio pehle. Unke ratios doubles me barabar hain, to wo double comparator pakadte hain.
- 10^9 ke paas `t` aur `w` wale tests har 32-bit product ko overflow karte hain, jo `int` product pakadta hai.
- Log scale par 1 se 10^9 tak faile `t` aur `w` wale tests time order aur ratio order ko aksar alag karte hain, jo sirf `t` se sort pakadta hai.
- Jin tests me har order ka ratio same hai wo check karte hain ki ties sach me maayne nahi rakhti.
- 10^9 penalty wale 10^9 minute ke 2 orders asli total 3 · 10^18 dete hain, jo modulo arithmetic check karta hai.

Aam galtiyan:

- `t / w` ko `double` ya `float` ki tarah compare karna.
- 2 `int` values guna karke sirf baad me `long` banana.
- Sirf `t` se, ya sirf `w` se sort karna.
- Plan chunte waqt hi costs ka modulo lena.
- C++ comparator me `<=` likhna.
- JavaScript me 10^18 products ke liye `BigInt` bhoolna.

Is chapter ke related problems: `exact-ratio-standings` (cross-multiplication se win ratios exact compare karna) aur `interval-end-order` (aisa comparator jo compare kare, kabhi ghataye nahi).

Interview follow-ups:

- **Agar har `w` 1 ho?** Tab rule "sabse chhota pehle" ban jaata hai, average finish time kam karne ka classic tareeka. Exchange argument `w_a = w_b = 1` ke saath wahi hai.
- **Agar 2 machines hon?** Samasya bahut mushkil ho jaati hai: best baantwara tay karna aam taur par NP-hard hai. Ek machine wala sort ab jawab nahi deta, aur interviews tab heuristic ya chhote inputs ke liye DP expect karte hain.
- **Agar kuch orders ko doosron se pehle aana zaroori ho?** Aise "precedence" rules ke saath plain sort unhe tod sakta hai. Orders ki chains ke liye ek jaana maana tareeka hai jo chains ko ratio se merge karta hai; aam taur par samasya mushkil hai.
- **Agar `t` aur `w` 10^18 tak ho sakein?** Products 10^36 tak jaate hain aur 64 bits me nahi aate. Comparison ke liye C++ me `__int128` use karo, ya Java me plain multiplication ke saath `Math.multiplyHigh`, ya `BigInteger`.
- **Agar plan bhi print karna ho?** Har order ke saath original index rakho aur sort ke baad indices print karo. Kyunki ties keemat ke liye maayne nahi rakhti, print hue plan ko unique banane ke liye index ko tie-break ki tarah jodo.

**Revision card:** `t / w` se chhote se bade sort karo, `long long` ya `long` me `t_a · w_b < t_b · w_a` ki tarah compare; exchange argument: padosi `a`, `b` ka swap keemat `t_a · w_b − t_b · w_a` badalta hai; ties ki keemat same; 64-bit clock ke saath `w · C` jodo aur modulo sirf aakhir me; O(n log n).

**2 padosiyon ka swap tumhe comparator bataye, use exchange argument se saabit karo, aur fractions ko integers se exact compare karo.**
