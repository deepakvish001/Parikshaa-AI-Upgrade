## Samasya

**`t` test cases me se har ek ke liye `n` values ka product aur saare pairs `i < j` par `a_i · a_j` ka sum print karo, dono modulo `10^9 + 7`, 0 se `10^9 + 6` tak ke numbers ki tarah.**

```
Input:
3
3
2 3 4
3
-1 2 3
4
1000000000 1000000000 1000000000 1000000000

Output:
24 26
1000000001 1
2401 294
```

Pehla round aasaan hai: 2 · 3 · 4 = 24, aur 2 · 3 + 2 · 4 + 3 · 4 = 26. Baaki 2 rounds me statement ke shabd maayne rakhne lagte hain.

## Samasya samjho

### Reading the statement

Ye statement chhota hai, aur iska lagbhag har shabd code badalta hai. Chalo ise waise padhte hain jaise contest statement padhte hain: dheere, haath me pen lekar, un shabdon aur limits par nishaan lagaate hue jo hal tay karte hain.

- **"modulo `10^9 + 7`" aur uski definition.** Statement khud batata hai matlab kya hai: wo unique `r` jisme `0 ≤ r < m` aur `x − r`, `m` se divisible ho. To jawab kabhi negative nahi hota. -6 ke product ke liye hume 1000000001 print karna hai, kyunki -6 − 1000000001 = -1000000007, jo `10^9 + 7` se divisible hai. Galat padhai: "modulo matlab `%` operator". C++ aur Java me `-6 % 1000000007` -6 hai. Jo program ye print karta hai use Wrong Answer milta hai.
- **"0 ya negative ho sakti hai".** Ek 0 product ko 0 bana deta hai. Ek negative value product aur pair sum ka sign palat deti hai. To dono outputs "modulo se pehle negative" ho sakte hain, aur dono ko upar wala fix chahiye.
- **"positions `i < j` ke pairs".** Har unordered pair ek baar ginta hai. `i = j` nahi (wo squares jod dega), aur `(i, j)` aur `(j, i)` dono nahi (wo sum double kar dega).
- **`|a_i| ≤ 10^9`.** 1 value 32-bit `int` me aa jaati hai. 2 values ka product `10^18` tak jaata hai. Wo abhi bhi 64-bit `long long` me aata hai (lagbhag 9.2·10^18 tak), par 3 values ka product nahi. Isliye hume har ek multiplication ke baad reduce karna hai. Galat padhai: "64 bits bahut bada hai, modulo end me le lunga". Wo program overflow karta hai aur Wrong Answer paata hai.
- **"saare test cases par `n` ka sum 80000 se zyaada nahi".** Ye sabse zaroori limit hai. Ye kehti hai ki poore input me zyaada se zyaada 80000 values hain, chahe tests me kaise bhi bati hon. To har test par 1 pass sasta hai. Par 1 test me saari 80000 values ho sakti hain, aur tab pairs ki ginti 80000 · 79999 / 2 hai, lagbhag 3.2·10^9. Galat padhai: "`t` 10^4 tak ho sakta hai, to har test chhota hi hoga". Aisa nahi hai. Saare pairs par loop Time Limit Exceeded paata hai.
- **"`t` rounds".** Har round shuru se shuru hota hai. Har test ke liye product phir 1 se aur sums phir 0 se shuru hote hain. Ye reset bhool jaana classic multi-test bug hai.

> **Note:** Output format ko utne hi dhyaan se padho jitna input format ko. "Dono numbers range `[0, 10^9 + 6]` me hone chahiye" wahi sentence hai jo negative jawab ko mana karta hai. Test 1 par galat verdict aksar 1 chhoote hue sentence se aata hai, kharaab algorithm se nahi.

Ab apne shabdon me. Har round me `n` integers hain. Hume 2 numbers chahiye: `P`, un sab ka product, aur `Q`, saare pairs `i < j` par `a_i · a_j` ka sum. Dono bahut bade hain, to hum `P mod M` aur `Q mod M` print karte hain, `M = 10^9 + 7` ke saath, 0 se `M − 1` tak ki values ki tarah.

Output ke sawaal:

- Kitni lines? Theek `t`, har test ki 1, har ek me 2 numbers.
- Agar `n = 1` ho? Product wahi 1 value hai (residue ki tarah). Koi pair nahi, to `Q` khaali sum hai: 0.
- Kya koi jawab gayab hai? Nahi. Har test ki theek 1 sahi line hai.

## Hal tak pahuncho

Pehle hum samples haath se karte hain, phir edge cases list karte hain, phir brute force likhte hain, aur tabhi tez idea dhoondhte hain.

**Example 1:** `2 3 4` → `24 26`.

**Kyun ye example?** Kuch bada nahi aur kuch negative nahi, to hum dekh sakte hain ki `Q` ka matlab kya hai. Pairs (2, 3), (2, 4) aur (3, 4) hain: 6 + 8 + 12 = 26. Ise paane ka doosra tareeka: `(2 + 3 + 4)^2 = 81` me har square ek baar aur har pair do baar hai. Squares milkar 4 + 9 + 16 = 29 hain. To `Q = (81 − 29) / 2 = 26`. Ye formula yaad rakho; hum is par wapas aayenge.

**Example 2:** `-1 2 3` → `1000000001 1`.

**Kyun ye example?** Ye pehla negative jawab hai. Product -6 hai. Pairs dete hain -2 − 3 + 6 = 1. To `Q` jaisa hai theek hai, par `P` ko -6 + 1000000007 = 1000000001 likhna padega. Jo program `-6 1` print karta hai wo same numbers padhta hai, same arithmetic karta hai, aur phir bhi Wrong Answer paata hai. Sirf output rule alag hai.

**Example 3:** `10^9` ki chaar values → `2401 294`.

**Kyun ye example?** Asli product `10^36` hai, aur C++ ya Java me kuch bhi use pakad nahi sakta. Ek trick jo ise haath se aasaan banati hai: `10^9 = M − 7`, to modulo `M` value `10^9` bilkul -7 ki tarah behave karti hai. Tab product `(−7)^4 = 2401` hai. 6 pairs hain, aur har pair `(−7) · (−7) = 49` hai, to `Q = 6 · 49 = 294`. Ye example samples me jaan-boojh kar hai: yahi wo example hai jo bahut der se reduce karne wale program ko todta hai.

Problem ka sample 3 bhi yahi trick use karta hai: `-10^9 -10^9 10^9`, `7, 7, −7` ki tarah behave karta hai. Product `7 · 7 · (−7) = −343` hai, jo 1000000007 − 343 = 999999664 print hota hai. Pairs `49 − 49 − 49 = −49` hain, jo 999999958 print hota hai. Asli product `10^27` positive tha, aur asli `Q = −10^18` negative: residue ko sign se guess nahi kar sakte.

Edge cases, kisi bhi code se pehle likhe hue:

- `n = 1`: `Q = 0`, aur `P` us value ka residue hai. `-10^9` ke liye wo 7 hai.
- Kahin bhi 0: `P = 0`. `Q` phir bhi baaki pairs ka sum hai.
- Saari values negative: `P` ka sign is par depend karta hai ki `n` odd hai ya nahi.
- Kai tests ek ke baad ek: doosre test ko pehle test ka product nahi dikhna chahiye.
- 1 test jisme `10^9` ke paas ki 80000 values: overflow aur time limit, dono ek saath.

### Brute force

Wahi karo jo statement kehta hai. Saari values multiply karo; har pair `i < j` ke liye `a_i · a_j` jodo; end me reduce karo.

```
for each test:
    P = 1
    for i = 1 .. n: P = P * a_i
    Q = 0
    for i = 1 .. n:
        for j = i + 1 .. n:
            Q = Q + a_i * a_j
    print P mod M, Q mod M      (as values in [0, M - 1])
```

Python me ye saaf taur par sahi hai: uske integers kabhi overflow nahi hote, aur `M` positive ho to `x % M` pehle se `[0, M)` me hota hai. Isliye ye chhote tests ke liye perfect checker hai. Par ye 2 tarah se slow hai. Pair loop `n · (n − 1) / 2` products karta hai, `n = 80000` ke liye lagbhag 3.2·10^9. Aur 80000 values ke asli product me laakhon digits hain, to 1 multiplication bhi mehnga ho jaata hai. C++ ya Java me brute force sahi bhi nahi hai, kyunki asli numbers fit hi nahi hote.

### Optimal

Hume 2 ideas chahiye: numbers ko chhota kaise rakhein, aur pair loop se kaise bachein.

**Idea 1: har step ke baad reduce karo.** Modular arithmetic ke 2 rules ise legal banate hain:

```
(x + y) mod M = ((x mod M) + (y mod M)) mod M
(x * y) mod M = ((x mod M) * (y mod M)) mod M
```

To shuru me hum har value ko `[0, M)` me uske residue `r` se badal sakte hain, aur har addition aur multiplication ke baad reduce kar sakte hain. Aakhri residue wahi hai jo bade asli number ko bana kar ek baar reduce karne se aata. Har residue `M` se chhota hai, lagbhag `10^9`, to 2 residues ka product `10^18 + 1.4·10^10` se neeche hai, jo 64-bit signed integer me aata hai. Reduce karo, aur agla multiplication phir `M` se chhote number se shuru hota hai.

Negative value ka residue: C++ aur Java me `x % M` ka sign `x` jaisa hota hai. To hum likhte hain `r = ((x % M) + M) % M`. `x = −1` ke liye ye `(−1 + M) % M = M − 1` deta hai. `x = 5` ke liye `(5 + M) % M = 5`. Python ka `%` pehle se `[0, M)` me value deta hai, to wahan `x % M` kaafi hai.

**Idea 2: pair sum ek chalte sum ki tarah.** Pairs ko unke right end `j` se group karo. Value `a_j` har pehle wali value ke saath pair banati hai, to wo pairs milkar `a_j · (a_1 + ... + a_{j−1})` dete hain. To:

```
Q = sum over j of a_j * (sum of a_1 .. a_(j-1))
```

Left se right chalo aur `pre` rakho, abhi wali value se pehle ki values ka sum. Har nayi value ke liye: `q` me `r · pre` jodo, phir `pre` me `r` jodo. Har pair `i < j` theek ek baar ginta hai: step `j` par, `pre` ke andar, apne left end `i` ke through. Koi pair `i = j` ke saath nahi ginta, kyunki `r` ko `pre` me tab joda jaata hai jab wo use ho chuka hota hai.

1 value ka poora step:

```
r   = ((x % M) + M) % M
q   = (q + r * pre) % M
pre = (pre + r) % M
p   = p * r % M
```

aur har test ki shuruaat me `p = 1, pre = 0, q = 0`.

Example 2 (`-1 2 3`) par: -1 ke baad `pre`, `M − 1` hai aur `p`, `M − 1` hai. 2 ke baad `q`, `2 · (M − 1) mod M = M − 2` hai (yaani -2), `pre` 1 hai aur `p`, `M − 2` hai. 3 ke baad `q`, `(M − 2) + 3 · 1 = M + 1` hai, jo reduce hokar 1 banta hai, aur `p`, `(M − 2) · 3 mod M = M − 6 = 1000000001` hai. Program `1000000001 1` print karta hai.

**Doosra raasta: `(S^2 − sum of squares) / 2`.** Example 1 ne ek formula dikhaya: `Q = (S^2 − Σ a_i^2) / 2`, jahan `S` seedha sum hai. Ye sahi hai, aur achha hal hai. Par modulo ke andar "2 se divide" me dhyaan chahiye. Number `X = S^2 − Σ a_i^2` hamesha even hai. Uska residue zaroori nahi ki even ho. Jaise, agar `X = 1000000008`, uska residue 1 hai, aur integer division me `1 / 2` 0 hai, jabki sahi jawab `X / 2 = 500000004` hai. Fix hai 2 ke **modular inverse** se multiply karna: wo number `inv2` jisme `2 · inv2 mod M = 1`. Kyunki `2 · 500000004 = 1000000008 = M + 1`, `inv2 = 500000004`. Tab `Q mod M = (X mod M) · 500000004 mod M`. Check: `1 · 500000004 = 500000004`. Ye isliye chalta hai kyunki `M` odd hai (asal me prime), to 2 ka inverse hota hai. Hum code me chalta sum use karte hain kyunki use na inverse chahiye na koi khaas number, par dono raaste O(n) hain.

**Galat mod 1: sirf end me reduce karo.** "`long long` 9.2·10^18 rakhta hai, bahut jagah hai." To program residues sahi banata hai aur phir `% M` ke bina `p *= r` aur `q += r * pre` karta hai, print se pehle ek baar reduce karta hai. **Lekin ye galat jawab deta hai!** Example 3 par har residue 1000000000 hai. Unme se 2 ke baad `p`, `10^18` hai, theek. Teesra multiplication `10^27` banata hai, jo fit nahi hota, aur value wrap ho jaati hai. Hamara version `2401 294` ki jagah `91185564 294` print karta hai. Yahan `q` sirf isliye sahi raha kyunki wo chhota raha; bade tests par wo bhi wrap hota hai. Rule: 2 bina reduce kiye products ko kabhi milne mat do.

> **Note:** Har modulo problem ke liye achhi aadat: har `*` ke baad usi line par `% M` likho. `M` se chhote 2 numbers ka product hi sabse badi cheez hai jo tumhara code kabhi rakhe. Tab tumhe kabhi sochna nahi padta ki overflow kahan shuru hota hai.

**Galat mod 2: negative residue.** Java program `r = x % M` har step ke baad reduce karta hai, to kabhi overflow nahi karta. Example 2 par ye `-6 1` print karta hai. Sample 3 par ye `999999664 -49` print karta hai: product 2 negatives ki kismat se positive aaya, aur pair sum nahi. Statement ki definition `[0, M − 1]` maangti hai, aur checker exactly compare karta hai.

**Galat mod 3: pair loop.** Sahi residues aur sahi reductions ke saath double loop sahi jawab deta hai, aur har chhota test pass karta hai. `n = 80000` wale 1 test par ye `%` ke saath 3.2·10^9 multiplications karta hai. Hamara C++ version us test par 10 seconds se zyaada chala. Limit 1 second hai.

**Galat mod 4: tests ke beech reset nahi.** Agar `p`, `pre` aur `q` test loop ke bahar rehte hain, to doosra test pehle ke upar multiply karta hai. Sample 1 ise turant pakadta hai: doosri line `p = 24` se shuru hoti.

**C++.** `p`, `pre`, `q` aur `r` ke liye `long long`, aur har value ke liye `((x % M) + M) % M`. `r * pre` ek `long long` guna `long long` hai, `10^18 + 1.4·10^10` se neeche, safe. Agar tum `M` ko `1e9 + 7` likhte ho, to wo `double` hai: uski jagah `1000000007LL` likho.

**Java.** Wahi `long` ke saath. `Math.floorMod(x, M)` `[0, M)` me value paane ka built-in tareeka hai. 80000 values ke saath byte reader ya `StreamTokenizer` input ko tez rakhta hai.

**JavaScript.** 2 residues ka product `10^18` tak jaata hai, `2^53` se bahut aage, to `number` digits kho deta hai. Hamara reference arithmetic ke liye `BigInt` use karta hai.

## Code likho

Plan pehle se code hai. Type karne se pehle sanity checks:

- Kya `p`, `pre` aur `q` test loop ke andar 1, 0 aur 0 set hote hain?
- Kya har value use hone se pehle `[0, M)` ke residue me badli jaati hai?
- Kya har `*` aur har `+` ke baad `% M` hai?
- Kya `q` `pre` se pehle update hota hai? (Agar `pre` pehle update ho, to har value apne aap se pair banati hai.)
- Kya poora output 1 string me banta hai aur ek baar print hota hai?

[[code-tabs]]

C++ code `t` padhta hai, aur har test ke liye `n` aur phir values ek baar me 1 padhta hai; use unhe store karne ki zaroorat nahi. Java code speed ke liye chhote byte reader ke saath wahi hai. Python code saare tokens ek saath padhta hai aur position `pos` ke saath unpar chalta hai. Ye 3 programs end me har test ki 1 line print karte hain.

## Jaancho aur seekho

Pehle chalo code ko 2 chhote tests par dekhte hain: `2 3 4` aur `-1 2 3`.

[[visual:pair-product-dry-run]]

`2 3 4` ke liye: 2 ke baad `p = 2`, `pre = 2`, `q = 0`. 3 ke baad `q = 0 + 3 · 2 = 6`, `pre = 5`, `p = 6`. 4 ke baad `q = 6 + 4 · 5 = 26`, `pre = 9`, `p = 24`. Line `24 26` print hoti hai, aur ye 3 numbers phir shuru hote hain. `-1 2 3` ke liye residues 1000000006, 2 aur 3 hain, aur line `1000000001 1` nikalti hai, bilkul jaise humne haath se kiya.

Submit karne se pehle saare 3 samples chalao aur har character compare karo. Phir step 2 ke edge cases haath se check karo:

- `1` test, `n = 1`, value `-1000000000`: `r = 7`, to line `7 0` hai.
- `3 0 -2 7 1`: `p` doosri value par 0 ban jaata hai aur 0 hi rehta hai. Pair sum `(9^2 − 63) / 2 = 9` hai. Line `0 9` hai.
- `-1 -1 -1`: product -1, 1000000006 ki tarah print; pairs `1 + 1 + 1 = 3`.

Phir stress test: bahut saare chhote inputs par brute force ke saamne tez code.

```
for i in $(seq 1 300); do
  echo "$i 3 7 small" | python3 gen.py > t.in
  python3 brute.py < t.in > a.out
  python3 reference.py < t.in > b.out
  cmp -s a.out b.out || { echo "differ on seed $i"; break; }
done
```

Har input me -5 se 5 tak ki 7 values ke 3 tests hain, to 0, negative products aur negative pair sums baar baar aate hain. Reference saare 300 par brute force se match hua. `x % M` wala Java version pehle hi seed par fail hua jisme negative result tha.

> **Note:** Chhoti values negative bug ko nahi chhupaatin, par overflow bug ko chhupa deti hain: -5 se 5 tak ki values ke saath product kabhi 2^63 ke paas nahi aata. Isliye tests me `10^9` ke paas ki 80000 values bhi hain. Stress test utna hi achha hai jitne inputs wo try karta hai.

**Time complexity:** har test O(n), to poore input ke liye O(sum of n) = O(80000). Har value 3 multiplications aur 3 `%` leti hai.

**Space complexity:** input ke alawa O(1): values ek baar use hoti hain aur kabhi store nahi hotin.

Dilchasp observations:

- **`10^9 = M − 7`.** `10^9` ke paas ki values modulo `M` chhote negative numbers ki tarah behave karti hain. Bade examples haath se check karne ka ye tez tareeka hai.
- **Residue sign ke baare me kuch nahi batata.** Positive product 999999664 print ho sakta hai; negative 1 print ho sakta hai.
- **Pairs unke right end se.** "Pairs par sum" aksar "har `j` ke liye, `a_j` guna usse pehle ka sum" ban jaata hai. Yahi chalta-sum idea barabar values wale pairs, diye hue difference wale pairs, aur bahut kuch ginta hai.
- **Modulo ke andar divide karna inverse se multiply karna hai.** Yahan ye exist karta hai kyunki `M` prime hai aur 2, `M` ka multiple nahi.

Humne ise kaise test kiya:

- Brute force ne har chhota test check kiya, 1 input me kai tests ke saath bhi.
- `10^9` ke paas ki 80000 values bahut der se reduce karna pakadti hain.
- Sirf negative values wale inputs negative residue pakadte hain.
- `n = 80000` wala 1 test pair loop ko rokta hai.

Aam galtiyan:

- C++ ya Java me negative `x` ke liye `x % M` print karna.
- Sirf end me reduce karna.
- C++ me `M` ko `1e9 + 7` likhna (ek `double`).
- `q` se pehle `pre` update karna, jo squares jod deta hai.
- Tests ke beech reset bhoolna.

Is chapter ki related problems: `many-tests-light-reset` (tests ke beech kya saaf karna hai, aur kya nahi) aur `any-valid-pair` (ek aur statement jahan "`n` ka sum" tareeka tay karta hai).

Interview follow-ups:

- **Agar hume saare triples `i < j < k` par sum chahiye?** 2 chalte sums rakho: `pre1` (values ka sum) aur `pre2` (ab tak pairs ka sum). Har value ke liye: `triples += r · pre2`, phir `pre2 += r · pre1`, phir `pre1 += r`.
- **Agar `M` prime na hota, jaise `10^9`?** Chalta-sum tareeka phir bhi chalta hai, kyunki wo kabhi divide nahi karta. Even `M` ke liye 2 ka inverse exist nahi karta.
- **Agar values `10^18` tak jaatin?** Pehle har value reduce karo: uska residue phir bhi `M` se chhota hai, to aur kuch nahi badalta.

**Revision card:** har value ko `((x % M) + M) % M` me badlo; har `*` aur `+` ke baad reduce karo; pair sum = har value ke liye `q += r · pre` phir `pre += r`; har test me `p = 1, pre = 0, q = 0` reset karo.

**Modulo jawab 0 se M − 1 tak ka number hai: har residue non-negative banao, har product ke baad reduce karo, aur chalte sum ko pairs ginne do.**
