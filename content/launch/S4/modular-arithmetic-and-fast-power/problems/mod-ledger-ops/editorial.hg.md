## Samasya

**Ek calculator 0 se shuru hota hai aur use `q` presses milte hain: `+ x`, `- x` ya `* x`, jahan `0 ≤ x ≤ 10^18`. Har press ke baad asli value ko `1000000007` se divide karne par bacha remainder print karo, 0 se `1000000006` tak ke number ki tarah.**

```
Input:
6
+ 5
* 3
- 20
* 1000000000000000000
+ 7
- 1000000007

Output:
5
15
1000000002
999999762
999999769
999999769
```

Asli value 5, 15, -5 banti hai, phir -5 · 10^18, phir 7 zyada, phir 1000000007 kam. Hum asli value kabhi print nahi karte. Hum sirf uska remainder print karte hain, aur remainder kabhi negative nahi hota: -5 dikhta hai `1000000002`, kyunki `-5 - 1000000002 = -1000000007` 1000000007 ka multiple hai.

## Samasya samjho

Chalo dheere chalte hain aur pakka karte hain ki screen theek kya dikhati hai, kyunki poori samasya ek shabd me hai: **remainder**.

Asli value `V` aur modulus `M = 1000000007` ke liye remainder wo ek number `R` hai jisme `0 ≤ R ≤ M - 1` aur `V - R` `M` ka multiple hai. `V = 15` ke liye wo 15 hai. `V = 1000000010` ke liye 3. `V = -1` ke liye `1000000006`, kyunki `-1 - 1000000006 = -1000000007`. `V = -1000000007` ke liye 0. To screen hamesha **0..1000000006** ka number dikhati hai, tab bhi jab asli value negative ho.

Ab wo details jo output tay karti hain:

- **Calculator 0 se shuru hota hai.** Pehle press se pehle asli value 0 hai.
- **Har press 1 line print karta hai.** To theek `q` lines hain.
- **`x` 0 ho sakta hai.** `* 0` value ko 0 kar deta hai, aur `+ 0` aur `- 0` kuch nahi badalte.
- **`x` 10^18 jitna bada ho sakta hai.** Ye `M` se lagbhag 10^9 guna bada hai.
- **Asli value chhoti nahi hai.** `* 10^18` ke 10 presses ke baad usme lagbhag 180 digits hain. `- x` ke baad wo negative ho sakti hai.

Hal ka dhaancha, hal jaanne se pehle:

```
v = 0 -> for each press: reduce x -> update v with + - or * -> keep v in 0..M-1 -> print v
```

### Input ke baare me sawaal

- Kitne presses? **1 se 4 · 10^4 tak.**
- `x` kitna bada? **0 se 10^18 tak.** Ye 64-bit integer me fit hota hai (C++ me `long long`, Java me `long`; limit lagbhag 9.2 · 10^18 hai). Ye 32-bit `int` me fit nahi hota.
- `op` kaun se characters ho sakta hai? **Sirf `+`, `-` aur `*`.**

### Output ke baare me sawaal

- Kya koi line negative ho sakti hai? **Kabhi nahi.** Remainder hamesha 0 se 1000000006 tak hai.
- Kya koi line 1000000007 ho sakti hai? **Kabhi nahi.** 1000000007 ka multiple 0 dikhta hai.
- Kya jawab unique hai? **Haan.** Har asli value ke liye range me theek 1 remainder hai.

Chhote sawaal, par har ek code badalta hai: 64-bit type, `x` ka reduction, aur wo `+ M` jo line ko non-negative rakhta hai.

> **Note:** "Answer modulo 1000000007 print karo" ka matlab hamesha yahi non-negative remainder hai. Judge tumhara output text ki tarah milaata hai, to -1 aur 1000000006 alag jawab hain, chahe dono me `M` ke multiple ka hi farak ho.

Ab task pata hai. Chalo hal dhoondhte hain.

## Hal tak pahuncho

Chalo pehle kuch cases haath se nikaalte hain.

**Example 1:** `+ 5, * 3, - 20, * 10^18, + 7, - 1000000007` → `5, 15, 1000000002, 999999762, 999999769, 999999769`.

**Kyun ye example?** Isme 3 tarah ke saare press hain, ek value jo 0 se neeche jaati hai, 10^18 wala `x` jise reduce karna zaroori hai, aur `M` ke barabar ek `x`, jo 0 tak reduce hota hai aur kuch nahi badalta. 6 lines me saare jaal.

**Example 2:** `- 1, * 2, + 3` → `1000000006, 1000000005, 1`.

**Kyun ye example?** Ye bahut chhota hai aur pehle hi press par negative ho jaata hai. Jo program negative remainders theek karna bhool jaata hai wo yahan -1 print karta hai, aur turant fail hota hai.

**Example 3:** `+ 1000000006, * 1000000006, * 0, - 0` → `1000000006, 1, 0, 0`.

**Kyun ye example?** `1000000006` sabse bada remainder hai, aur wo -1 jaisa bartaav karta hai: `(-1) · (-1) = 1`. Phir `* 0` aur `- 0` 0 wale cases check karte hain.

Chalo Example 1 par index 0 se shuru karte hain aur asli value aur screen saath-saath dekhte hain:

- Press 1, `+ 5`: asli value 5. Screen 5.
- Press 2, `* 3`: asli value 15. Screen 15.
- Press 3, `- 20`: asli value -5. -5 ka remainder `-5 + 1000000007 = 1000000002` hai.
- Press 4, `* 10^18`: asli value `-5 · 10^18`, 19 digits ka negative number. Iska remainder kya hai? Neeche ek shortcut milega. Ye 999999762 hai.
- Press 5, `+ 7`: screen 999999769.
- Press 6, `- 1000000007`: khud `M` ghataane se remainder nahi badalta. Screen 999999769.

Observations:

- **Asli value bina seema badhti hai.** Har `* x` 18 digits jod sakta hai. C++ ya Java ka koi built-in integer use nahi rakh sakta.
- **Par hame uski kabhi zaroorat nahi.** Hame sirf uska remainder chahiye.
- **Result ka remainder sirf hisson ke remainders par nirbhar karta hai.** Ye is chapter ka mukhya fact hai, aur hum ise aage check karte hain.
- **Negative values ko upar khiskaana padta hai** 0..M - 1 me, print se pehle.

### Brute force

Seedha tareeka asli value poori rakhta hai aur remainder sirf print ke liye leta hai. Python me ye chalta hai, kyunki Python integers ki koi size limit nahi:

```
true_value = 0
for each press (op, x):
    if op is +: true_value = true_value + x
    if op is -: true_value = true_value - x
    if op is *: true_value = true_value * x
    print true_value mod M   (as a number in 0..M-1)
```

Ye saaf sahi hai: ye definition ko shabd-dar-shabd follow karta hai. Hamara `brute.py` theek yahi karta hai.

Ye jawab kyun nahi hai? Pehla, C++ aur Java me itna bada koi integer nahi. Doosra, Python me bhi ye dheema hai. Agar 4 · 10^4 presses me se aadhe 19 digits wale `x` ke saath `* x` hain, to asli value aakhir me lagbhag `2 · 10^4 · 18 = 3.6 · 10^5` digits ki hoti hai. Har agla kadam utne lambe number par kaam karta hai, aur uska remainder lena bhi uski lambai jitna time leta hai. Total lagbhag `4 · 10^4 · 3.6 · 10^5 / 2` hai, kareeb **7 · 10^9 digit operations**, 3 second se bahut aage.

### Optimal

Ilaaj arithmetic ka ek niyam hai. Kisi bhi whole numbers `a` aur `b` ke liye:

```
(a + b) mod M = ((a mod M) + (b mod M)) mod M
(a - b) mod M = ((a mod M) - (b mod M)) mod M
(a * b) mod M = ((a mod M) * (b mod M)) mod M
```

Ye kyun sahi hai? `a = A + kM` aur `b = B + jM` likho, jahan `A` aur `B` remainders hain. Tab `a + b = (A + B) + (k + j)M`, jo `A + B` se `M` ke multiple jitna alag hai, to uska remainder same hai. Product ke liye, `a · b = A·B + (A·j + B·k + k·j·M)·M`: phir se `A·B` plus `M` ka multiple. Extra hisse `M` ke multiples hain, aur `M` ke multiples remainder me gaayab ho jaate hain.

To hum **sirf `v`, asli value ka remainder** rakhte hain, hamesha `0..M - 1` me. Har press ke liye:

1. **Pehle `x` ko reduce karo:** `r = x % M`. Ab `0 ≤ r ≤ M - 1`.
2. **`+`:** `v = (v + r) % M`. Sum `2M` se chhota hai, lagbhag 2 · 10^9, 64 bits me surakshit.
3. **`-`:** `v = (v - r + M) % M`. Yahan `v - r` `-(M - 1)` aur `M - 1` ke beech hai. `M` jodne se wo 1 aur `2M - 1` ke beech aa jaata hai, kabhi negative nahi, to `%` sahi remainder deta hai.
4. **`*`:** `v = v * r % M`. Dono factors zyada se zyada `M - 1 = 1000000006` hain, to product zyada se zyada lagbhag `1.000000012 · 10^18` hai, 64-bit limit lagbhag `9.2 · 10^18` se neeche. **Isiliye hum `x` ko pehle reduce karte hain:** `v · x` `10^9 · 10^18 = 10^27` ho sakta hai, 64 bits se bahut aage.

Chalo Example 1 phir chalaate hain, ab sirf remainders ke saath:

- `+ 5`: `r = 5`, `v = 5`.
- `* 3`: `r = 3`, `v = 15`.
- `- 20`: `r = 20`, `v = (15 - 20 + 1000000007) % M = 1000000002`.
- `* 10^18`: `10^18 % 1000000007` kya hai? Dekho ki `10^9 = M - 7`, to `10^9` -7 chhodta hai. Phir `10^18 = 10^9 · 10^9` chhodta hai `(-7) · (-7) = 49`. To `r = 49`. Ab `v = 1000000002 · 49 % M`. Kyunki 1000000002 bhes badla hua `-5` hai, product bhes badla hua `-245` hai, yaani `1000000007 - 245 = 999999762`. Mel kha gaya.
- `+ 7`: `r = 7`, `v = 999999769`.
- `- 1000000007`: `r = 0`, `v = (999999769 - 0 + M) % M = 999999769`.

Humne jo bhi number chhua wo lagbhag 5 · 10^10 se neeche tha. Asli value me 19 digits the, aur humne use kabhi likha hi nahi.

Example 3 ek accha doosra check hai, kyunki wo range ke sabse upar rehta hai:

- `+ 1000000006`: `r = 1000000006`, `v = 1000000006`. Ye sabse bada remainder hai, aur -1 ki jagah khada hai.
- `* 1000000006`: `v · r = 1000000006 · 1000000006`, lagbhag 1.000000012 · 10^18. Ye ab bhi 64 bits me fit hota hai, aur ye sabse bada product hai jo ye program kabhi banayega. Iska remainder 1 hai, kyunki `(-1) · (-1) = 1`.
- `* 0`: `r = 0`, to `v = 0`.
- `- 0`: `v = (0 - 0 + 1000000007) % M = 0`. `+ M` ne number ko 1000000007 banaya, aur `%` use waapas 0 par laaya, 1000000007 par nahi.

To product ka sabse bura case theek `(M - 1) · (M - 1)` hai, aur wo surakshit hai. Sum ka sabse bura case `(M - 1) + (M - 1)` hai, yaani 2000000012. Ye `int` limit 2147483647 se bas thoda neeche hai, to `%` se pehle 1 aur jod bhi use paar kar dega. Product ko pakka 64 bits chahiye, aur sum ke paas 32 bits me lagbhag koi jagah nahi. Isiliye hum `v`, `r` aur `MOD` sab ko 64-bit type me rakhte hain, chahe `v` hamesha `M` se neeche ho.

**Ye sahi kyun hai?** Upar ke niyam se, har press ke baad `v` asli value ke remainder ke barabar hai: wo 0 se shuru hota hai, jo 0 ka remainder hai, aur har update remainders par wahi operation lagaata hai, phir dobara remainder leta hai. Ghataav me `+ M` `M` ka ek multiple jodta hai, jo remainder nahi badalta, par number ko non-negative bana deta hai taaki `%` `0..M - 1` me value lautaaye.

Ab lalchaane wale galat mod.

Pehla hai **`(v - r) % M`**. Python me ye theek hai, kyunki Python ka `%` hamesha `M` ke sign wali value deta hai. C++, Java, C aur JavaScript me `%` left side ka sign rakhta hai: `-5 % 1000000007` `-5` hai. Example 2 ise turant dikhata hai: program `-1` print karta hai. **Par ye galat jawab deta hai!** Seekh: C jaisi languages me ghataav ke baad `%` se pehle `M` jodo. Java me `Math.floorMod(v - r, M)` bhi yahi karta hai.

Doosra galat mod hai **khud `x` se guna karna**. Ye bekasoor lagta hai, kyunki `x` "`long` me fit hota hai". Par `v` 10^9 ke kareeb ho sakta hai aur `x` 10^18 ke kareeb, aur unka product, lagbhag 10^27, fit nahi hota. Java me product chupchaap 2^64 ke modulo ghoom jaata hai aur galat number deta hai, negative bhi. C++ me signed overflow undefined behaviour hai, jo aur bura hai. Example 1 me press 4 1000000002 ko 10^18 se guna karta hai aur toot jaata hai. Seekh: **guna karne se pehle har input ko `M` se neeche reduce karo**, taaki dono factors 10^9 + 7 se neeche hon.

Teesra galat mod hai modulus ko **`1e9 + 7`** likhna. C++ aur Python me ye floating-point number hai, ek `double`. `double` sirf lagbhag 16 significant digits rakhta hai. 2 remainders ke product me 19 digits tak hote hain, to `%` se pehle uske aakhri digits round ho jaate hain, aur remainder galat aata hai. Seekh: `1000000007` ko integer literal likho, `const long long MOD = 1000000007;`.

> **Note:** 2 numbers guna karne se pehle poocho "har ek kitna bada ho sakta hai?" Agar dono `M ≈ 10^9` se neeche hain, product 10^18 se neeche hai aur 64 bits me fit hota hai. Agar unme se 1 10^18 ho sakta hai, to pehle use reduce karo. Ye ek sawaal is chapter ke zyaadatar overflow bugs rok deta hai.

**C++: reduce karo, phir update, `long long` ke saath.**

```cpp
const long long MOD = 1000000007;
long long v = 0;
for (int i = 0; i < q; i++) {
    string op;
    long long x;
    cin >> op >> x;
    long long r = x % MOD;
    if (op == "+") v = (v + r) % MOD;
    else if (op == "-") v = (v - r + MOD) % MOD;
    else v = v * r % MOD;
    cout << v << "\n";
}
```

**Java: wahi `long` ke saath.**

```java
final long MOD = 1000000007L;
long v = 0;
for (int i = 0; i < q; i++) {
    String op = in.next();
    long x = in.nextLong();
    long r = x % MOD;
    if (op.equals("+")) v = (v + r) % MOD;
    else if (op.equals("-")) v = (v - r + MOD) % MOD;
    else v = v * r % MOD;
    out.append(v).append('\n');
}
```

Java me strings ko `equals` se milao, `==` se nahi. Aur `1000000007L` me `L` constant ko `long` banata hai, to `v * r` 64 bits me nikalta hai.

## Code likho

Agar niyam saaf hai, to ye hissa chhota hai. Pehle sanity checks:

- Kya modulus integer `1000000007` hai, `1e9 + 7` nahi?
- Kya `x` 64-bit variable me padha gaya hai?
- Kya `x` use se pehle `% MOD` se reduce hua hai?
- Kya ghataav `%` se pehle `MOD` jodta hai?
- Kya har product `MOD` se neeche ke 2 numbers ka hai?
- Kya har press ke baad line print hoti hai, sirf aakhir me nahi?

[[code-tabs]]

Saare 5 programs sirf `v` rakhte hain, pehle `x` ko reduce karte hain, aur 3 formulas me se 1 se `v` update karte hain. C++, Java aur C 64-bit integers use karte hain aur output 1 buffer me banaate hain ya line-dar-line print karte hain. JavaScript numbers sirf 2^53 tak exact hain, lagbhag 9 · 10^15, to `x = 10^18` aur 2 remainders ka product fit nahi hote; JavaScript program unke liye `BigInt` use karta hai. Python ke integers ki koi limit nahi, par hum phir bhi har kadam par reduce karte hain, jo numbers ko chhota aur program ko tez rakhta hai.

## Jaancho aur seekho

Chalo code ko Example 1 par chalaate hain aur har press dekhte hain: `x` ko reduce karo, phir screen update karo.

[[visual:ledger-dry-run]]

Screen 5, 15, 1000000002, 999999762, 999999769, 999999769 dikhati hai. 10^18 `v` ko chhoone se pehle 49 ban gaya, aur ghataav ne kabhi negative number nahi chhoda.

**Time complexity:** O(q). Har press constant number ke 64-bit operations hai. `q = 4 · 10^4` ke liye ye kuch laakh operations hain, jabki poore bade number ke liye arabon digit operations.

**Space complexity:** Output ke alawa O(1): sirf `v`, `x` aur `r`.

Dilchasp observations:

- **Remainders sum, difference aur product ke saath chalte hain.** Tum kisi bhi kadam par remainder le sakte ho aur aakhri remainder nahi badalta.
- **Guna se pehle reduce karo.** 10^9 + 7 se neeche ke 2 numbers ka product 10^18 + thoda se kam hai, jo 64 bits me fit hota hai.
- **Negative number par `%` language par nirbhar hai.** C, C++, Java aur JavaScript sign rakhte hain; Python nahi. `+ M` har jagah chalta hai.
- **1000000007 ke modulo `10^9 ≡ -7`.** Isiliye 10^18 49 chhodta hai. Aise tricks se tum remainder haath se check kar sakte ho.
- **Division jaan-boojhkar gaayab hai.** Koi `/ x` press nahi, kyunki remainder division ke saath usi tarah nahi chalta. Uske liye modular inverse chahiye, isi chapter me aage.

Humne kaise test kiya:

- Brute force ne, poore Python integer ke saath, har chhota test check kiya.
- Bahut saare `- x` presses wale tests, aur `- 1` se shuru hone wale tests, negative line pakadte hain.
- Jin tests me `v` pehle se bada hone ke baad `x` 10^18 ke kareeb hai, wo bina reduce kiye `x` ka product pakadte hain.
- Bade remainders wale random tests floating-point modulus pakadte hain.
- `M`, `2M`, `M - 1` aur `M` ke multiples ke barabar `x` wale tests reduction ko hi check karte hain.
- Jo tests theek 0 par waapas aate hain wo check karte hain ki 0 print ho, `M` nahi.
- Sabse bade tests me 19 digits wale `x` ke saath `4 · 10^4` presses hain, input size cap ke kareeb.

Aam galtiyan:

- C++ ya Java me `(v - r) % M`, negative number print karna.
- Bina reduce kiye `x` ke saath `v * x`, 64 bits overflow karna.
- Modulus ko `1e9 + 7` likhna.
- `x` ko `int` me rakhna, jo 10^18 nahi rakh sakta.
- `v` ko sirf ek baar, saare presses ke baad, print karna.
- Java me `op == "+"` ko `==` se milaana, jo text nahi, objects milaata hai.

Is chapter ke related problems: `sum-of-squares-mod` (6 se division wala formula, modular inverse se), `power-with-digit-exponent` (ek power jiska exponent digits ki bahut lambi string hai), aur `vowel-passwords-count` (2 powers ka ghataav, usi `+ M` se non-negative rakha gaya).

Interview follow-ups:

- **Agar `/ x` press bhi ho to?** Prime `M` aur `M` ka multiple na hone wale `x` ke liye, Fermat's little theorem se inverse `x^(M - 2) mod M` se guna karke divide karo. Agar `x` `M` ka multiple hai, to division modulo `M` defined nahi hai.
- **Agar modulus 10^18 tak ho sakta hai to?** Tab 2 remainders ka product 10^36 ho sakta hai. C++ me `__int128` use karo, ya Java me doubling multiply. Ye is chapter ka `mulmod-big-modulus` hai.
- **Agar `x` 10^5 digits ki string ki tarah diya ho to?** Use digit-dar-digit reduce karo: `r = (r · 10 + d) % M`. Har kadam 10^10 se neeche rehta hai.
- **Agar presses ke saath "undo" bhi aaye to?** Har press se pehle `v` ki values ka ek stack rakho, aur undo par pop karo.
- **Agar kai `i` ke liye press `i` ke baad ki value, kisi bhi kram me, batani ho to?** Har press ke baad `v` ek array me rakho; har jawab 1 lookup hai.

**Revision card:** `M = 1000000007` integer ki tarah; pehle `r = x % M`; `(v + r) % M`, `(v - r + M) % M`, `v * r % M`; dono factors `M` se neeche, to product 64 bits me fit; O(q).

**Tumhe kabhi badi asli value ki zaroorat nahi: har input ko pehle reduce karo, har kadam par remainder lo, aur ghataav ke baad `M` jodo taaki jawab kabhi negative na ho.**
