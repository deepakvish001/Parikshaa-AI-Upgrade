## Samasya

**`2^n` set codes ek pakke order me rakhe jaate hain: `n - 1` bits ka order, phir wahi order ulta, bit `n - 1` jodkar. `q` sawaalon ke jawab do: `pos i` seat `i` ka code poochhta hai, aur `find v` code `v` ki seat. Seats 0 se gini jaati hain, aur `n` 60 tak ho sakta hai.**

```
Input:
3 5
pos 5
find 6
pos 2
find 5
find 1

Output:
7
4
3
6
1
```

`n = 3` ke liye order `0, 1, 3, 2, 6, 7, 5, 4` hai. Seat 5 par code 7 hai. Code 6 seat 4 par hai. Seat 2 par code 3 hai. Code 5 seat 6 par hai. Code 1 seat 1 par hai.

## Samasya samjho

Turant code par mat koodo. Order ek rule se bana hai jo use level-ba-level banata hai, to chalo use haath se banaakar dekhte hain.

- **Set code ek `n`-bit number hai.** Bit `b` section `b` ka version (0 ya 1) hai. Bits 0 se gini jaati hain, sabse neeche wali bit se.
- **`n = 1` ke liye order `0, 1` hai.**
- **`n = 2` ke liye:** `0, 1` likho, phir `0, 1` ulta, yaani `1, 0`, aur har ek me `2` jodo: `3, 2`. Order `0, 1, 3, 2` hai.
- **`n = 3` ke liye:** `0, 1, 3, 2` likho, phir ulta `2, 3, 1, 0` plus `4`: `6, 7, 5, 4`. Order `0, 1, 3, 2, 6, 7, 5, 4` hai.

Ye raha `n = 3` ka order binary me:

| seat | seat binary me | code binary me | code |
|---|---|---|---|
| 0 | 000 | 000 | 0 |
| 1 | 001 | 001 | 1 |
| 2 | 010 | 011 | 3 |
| 3 | 011 | 010 | 2 |
| 4 | 100 | 110 | 6 |
| 5 | 101 | 111 | 7 |
| 6 | 110 | 101 | 5 |
| 7 | 111 | 100 | 4 |

Code column ko neeche padho: `000, 001, 011, 010, 110, 111, 101, 100`. Har code apne oopar wale se **theek 1 bit** me alag hai. Press yahi chahti hai: 2 papers ke beech 1 section plate badle. Ye order mashhoor hai; ise **reflected Gray code** kehte hain, Frank Gray ke naam par, jinhone ise 1940s me use kiya.

**Rule "ek baar me 1 bit" kyun deta hai?** Pehle aadhe ke andar ye `n - 1` bits ka order hai, jo pehle se ek baar me 1 bit badalta hai. Doosre aadhe ke andar wahi order ulta hai, aur list ko ulta chalne par bhi har step 1 bit hi badalti hai; sab me bit `n - 1` jodne se ye nahi badalta. Beech me, pehle aadhe ka aakhri code aur doosre aadhe ka pehla code ek hi `n - 1` bit code hain, ek bit `n - 1` ke bina aur ek uske saath: wo sirf bit `n - 1` me alag hain.

> **Note:** Interview me pehle poochho "seats 0 se gini jaati hain ya 1 se?" aur "`n` kitna bada ho sakta hai?". Yahan seats 0 se shuru hoti hain, aur `n` 60 tak jaata hai, isliye seats aur codes ko 64-bit numbers chahiye.

Hal ka dhaancha, hal jaane se pehle:

```
read n, q -> for each question: pos i -> a formula on i; find v -> the same formula run backwards -> print q lines
```

### Input ke sawaal

- Kitne sections? **1 se 60 tak.** To `2^60`, lagbhag `1.15 · 10^18`, seats ho sakti hain.
- Kitne sawaal? **1 se 3 · 10^4 tak.**
- `i` aur `v` kitne bade? **0 se `2^n - 1` tak.** `n = 60` par ye `1152921504606846975` hai. Ye 32 bits me nahi aata, par signed 64-bit `long` (lagbhag `9.2 · 10^18` tak) aur `unsigned long long` me aata hai.
- Kya sawaal 2 tarah ke mile-jule ho sakte hain? **Haan,** kisi bhi order me.

### Output ke sawaal

- Kitni lines? **Har sawaal ki 1.**
- Kya har `find` mumkin hai? **Haan.** Order 0 se `2^n - 1` tak har code theek ek baar use karta hai, to har code ki theek 1 seat hai.
- Jawab kitna bada? **`2^n` se chhota,** input ki tarah.

Ab task pata hai. Chalo hal dhoondhte hain.

## Hal tak pahuncho

Chalo kuch sawaal haath se hal karte hain.

**Example 1:** Sample 1, `n = 3`, sawaal `pos 5`, `find 6`, `pos 2`, `find 5`, `find 1` → `7`, `4`, `3`, `6`, `1`.

**Kyun ye example?** Isme dono tarah ke sawaal hain, aur oopar ki table itni chhoti hai ki har jawab aankh se check ho jaaye. `find 6` aur `find 5` ulte aadhe me aate hain, jahan zyaadatar galtiyan hoti hain.

**Example 2:** Sample 2, `n = 60`, sawaal `pos 1152921504606846975`, `find 576460752303423488`, `pos 0` → `576460752303423488`, `1152921504606846975`, `0`.

**Kyun ye example?** Ye sabse bada case hai. Aakhri seat `2^60 - 1` hai, jo binary me 60 ones hai, aur uska code `2^59` hai, top par ek akela 1. Yahan har `int` tootta hai, aur seats par chalna kabhi khatam nahi hoga.

**Example 3:** Sample 3, `n = 2`, sawaal `pos 0` se `pos 3` aur `find 2` → `0`, `1`, `3`, `2`, `3`.

**Kyun ye example?** Ye `n = 2` ka poora order dikhata hai aur reflection saaf dikhata hai: `0, 1` aur phir `1, 0` bit 1 jodkar.

**Example 4:** `n = 4`, `find 8` → `15`.

**Kyun ye example?** Code 8 `1000` hai. Ye order ka aakhri code hai, aakhri seat `1111 = 15` par. Top par akeli high bit wala code bilkul ant me baithta hai, apni value se kaafi door.

Ab ek rule dhoondhte hain. Table ko phir dekho aur har seat ko uske code se bit-ba-bit milaao, top se:

- Seat 5 `101` hai. Uska code `111` hai.
- Seat 6 `110` hai. Uska code `101` hai.
- Seat 3 `011` hai. Uska code `010` hai.

Ye try karo: **code ki bit `b` seat ki bit `b` XOR seat ki bit `b + 1` hai** (top ke oopar 0 maankar). Seat 5 = `101` ke liye: bit 2 `1 ⊕ 0 = 1`, bit 1 `0 ⊕ 1 = 1`, bit 0 `1 ⊕ 0 = 1`. Code `111`. Sahi. Seat 6 = `110` ke liye: bit 2 `1 ⊕ 0 = 1`, bit 1 `1 ⊕ 1 = 0`, bit 0 `0 ⊕ 1 = 1`. Code `101`. Sahi.

"Bit `b` XOR bit `b + 1`, har `b` ke liye ek saath" theek `i ^ (i >> 1)` hai: `i` ko 1 right shift karne se bit `b + 1` position `b` par aa jaati hai. To

```
code(i) = i ^ (i >> 1)
```

Saari 8 seats check karo: `0^0 = 0`, `1^0 = 1`, `2^1 = 3`, `3^1 = 2`, `4^2 = 6`, `5^2 = 7`, `6^3 = 5`, `7^3 = 4`. Ye table se match karta hai.

**Formula har `n` ke liye sahi kyun hai?** Banane wala rule use karo. Maan lo `half = 2^(n - 1)`.

- **Pehla aadha, `i < half`.** `i` ki top bit 0 hai, to `i ^ (i >> 1)` ki top bit 0 hai, aur neeche ki bits `n - 1` bits ka formula hain. Rule kehta hai pehla aadha `n - 1` bits ka order hai. Wahi baat.
- **Doosra aadha, `i ≥ half`.** Rule kehta hai: code hai `half` plus `n - 1` bits ke order me mirror seat `m = 2^n - 1 - i` ka code. Ab `2^n - 1` `n` ones hai, to `m` hai `i` jiski **har bit palat di gayi**. 2 padosi bits ko palatne se unka XOR nahi badalta (`¬x ⊕ ¬y = x ⊕ y`), to `m ^ (m >> 1)` ki bits 0 se `n - 2` tak `i ^ (i >> 1)` jaisi hain. Aur `i ^ (i >> 1)` ki top bit `1 ⊕ 0 = 1` hai, jo joda gaya `half` hai. Phir wahi baat.

To `pos i` 1 line hai. Ab `find v`: code diya hai, seat wapas nikaalo. Formula bit-ba-bit kehta hai:

```
v_b = i_b XOR i_(b+1)      for every b, with i_n = 0
```

Ise top se padho. Top bit: `v_(n-1) = i_(n-1) XOR 0`, to **`i_(n-1) = v_(n-1)`**. Phir `v_b = i_b XOR i_(b+1)` deta hai **`i_b = v_b XOR i_(b+1)`**: har seat bit code bit XOR theek oopar wali seat bit hai. Khol kar:

```
i_b = v_b XOR v_(b+1) XOR ... XOR v_(n-1)
```

**Seat ki bit `b` code ki bit `b` se top tak ki saari bits ka XOR hai.** Ye ek prefix XOR hai, oonche sire se liya hua. Ye is chapter ka prefix XOR hi hai, bas array ki values ki jagah 1 number ki bits par.

`find 6` ka haath se run (`n = 3`, code `110`):

- `i_2 = v_2 = 1`.
- `i_1 = v_1 XOR i_2 = 1 XOR 1 = 0`.
- `i_0 = v_0 XOR i_1 = 0 XOR 0 = 0`.

Seat `100 = 4` hai. Table kehti hai code 6 seat 4 par hai. Sahi. Aur `find 5` (`101`): `i_2 = 1`, `i_1 = 0 ⊕ 1 = 1`, `i_0 = 1 ⊕ 1 = 0`, seat `110 = 6`. Sahi.

Observations:

- **Aage ka map `i ^ (i >> 1)` hai,** 1 shift aur 1 XOR.
- **Peeche ka map top bit se neeche chalta XOR hai.** Har seat bit apne oopar ki saari code bits par tiki hai.
- **Har code ek baar aata hai.** Aage ka map `n`-bit numbers par bijection hai, to `find` ka hamesha theek 1 jawab hai.
- **Formulas me `n` kabhi nahi aata.** Bit `n - 1` ke oopar ki bits seat aur code dono me 0 hain, to wahi code har `n` ke liye chalta hai.

**Pehle ek galat mod.** XOR khud ko undo karta hai: `x ^ k ^ k = x`. To ye sochna lalchata hai ki Gray step bhi khud ko undo karta hai, aur `find v` ka jawab `v ^ (v >> 1)` do. `find 6` par ye `6 ^ 3 = 5` deta hai. **Par ye galat jawab deta hai!** Code 6 seat 4 par hai. Ek **pakke** `k` ke saath XOR khud ko undo karta hai, par yahan jisse hum XOR karte hain, `i >> 1`, wo `i` se hi bana hai, aur `i` badalne par badalta hai. Step do baar lagane se `i ^ (i >> 2)` milta hai, `i` nahi. **Seekh: jab `f` `x` par tika ho, to `x ^ f(x)` apna inverse nahi hai. Bit equations likho aur unhe us order me hal karo jo wo allow karti hain.**

**Ek doosra galat mod.** Koi bit equations likhta hai par unhe bit 0 se oopar ki taraf hal karta hai: "seat ki bit 0 code ki bit 0 hai, bit 1 bit 1 XOR neeche wali seat bit hai...". Ye `v_b = i_b XOR i_(b-1)` maanta hai, galat padosi. `find 6` (`110`) par ye `i_0 = 0`, `i_1 = 1 ⊕ 0 = 1`, `i_2 = 1 ⊕ 1 = 0` deta hai: seat `010 = 2`. **Par ye galat jawab deta hai!** Seat 2 par code 3 hai. Equations har bit ko uske **oopar** wali bit se jodti hain, to sirf top bit akele pata hai. **Seekh: equations ki chain us sire se shuru karo jiski value pata hai, yahan top bit.**

### Brute force

`pos i` pehle se 1 line hai. `find v` ke liye seedha tareeka hai seats par chalna: seat 0, 1, 2, ... ka code nikaalo jab tak wo `v` ke barabar na ho.

```
i = 0
while code(i) != v: i = i + 1
print i
```

Ye saaf taur par sahi hai, kyunki har code theek ek baar aata hai. Bade `n` ke liye ye bekaar bhi hai. `v` ki seat `2^n - 1` ke paas ho sakti hai; `n = 60` par ye 1 sawaal ke liye lagbhag `1.15 · 10^18` steps hain. Computer ek second me lagbhag `10^9` simple steps karta hai, to 1 aisa sawaal 30 saal se zyada leta hai. `n = 34` par bhi, `1.7 · 10^10` ke paas ki seat kai seconds leti hai.

Ek aur dheema tareeka `2^n` codes ki poori list ek baar banata hai aur code se seat ki table rakhta hai. Ye `n` lagbhag 20 tak chalta hai aur phir memory khatam: `2^60` entries kisi bhi machine se bahut aage hain.

Barbaadi kahan hai? Chalna order ki banawat ko nazarandaaz karta hai. Formula seat ki har bit seedha batata hai; hume kisi aur seat par jaane ki zaroorat nahi.

### Optimal

2 formulas use karo.

- `pos i`: `i ^ (i >> 1)` print karo.
- `find v`: jawab ki bit `b` hai `v_b ⊕ v_(b+1) ⊕ ... ⊕ v_(n-1)`.

Doosra wala poore-number operations se kaise nikaalein? `v >> s` dekho: uski bit `b` `v_(b+s)` hai. To

```
v ^ (v >> 1) ^ (v >> 2) ^ ... ^ (v >> (n - 1))
```

ki bit `b` par XOR `v_b ⊕ v_(b+1) ⊕ v_(b+2) ⊕ ...` hai, jo theek `i_b` hai. Ek loop ise banata hai:

```
ans = 0, x = v
while x != 0:
    ans = ans ^ x
    x = x >> 1
```

`find 6` ka haath se run: `ans = 0 ^ 6 = 6`, `x = 3`; `ans = 6 ^ 3 = 5`, `x = 1`; `ans = 5 ^ 1 = 4`, `x = 0`. Seat 4 hai. Loop `v` ki har bit ke liye ek baar chalta hai, zyada se zyada 60 baar.

Ab Example 2, bada wala: `find 576460752303423488`, jo `2^59` hai, ek 1 ke baad 59 zeros. Loop `2^59`, phir `2^58`, phir `2^57`, aur aise hi `2^0 = 1` tak XOR karta hai, kyunki har shift akele 1 ko 1 jagah neeche khiskaata hai. Jawab saare 60 ikattha karta hai: `2^59 + 2^58 + ... + 1 = 2^60 - 1 = 1152921504606846975`, aakhri seat. Aur Example 4, `n = 4` ke saath `find 8`, chhote size par wahi tasveer hai: `1000` ban jaata hai `1000 ⊕ 0100 ⊕ 0010 ⊕ 0001 = 1111 = 15`. Top par akele 1 wala code hamesha aakhri seat par baithta hai.

Ek doosra O(n) tareeka bhi hai, jaise hamara checker kaam karta hai: banane wale rule ko 1 level ek baar me follow karo. Agar `v` ki top bit 0 hai, to seat `n - 1` bits ke order me `v` ki seat hai. Agar 1 hai, to seat hai `2^n - 1` minus `n - 1` bits ke order me `v - 2^(n - 1)` ki seat, kyunki doosra aadha ulta hai. Isme koi formula nahi chahiye, sirf statement, aur ye har test par XOR loop se match karta hai. Ise `n = 3` ke saath `find 5` par try karo: `101` ki top bit 1 hai, to seat hai `7` minus 2 bits ke order `0, 1, 3, 2` me `01 = 1` ki seat. Wahan code 1 seat 1 par hai, to jawab `7 - 1 = 6` hai, table jaisa. Har level 1 bit hataata hai, to ye `n` steps leta hai, loop ki tarah.

**Ek tez loop, jigyaasu logon ke liye.** C version 60 tak ki jagah 6 steps use karta hai:

```
x ^= x >> 1;  x ^= x >> 2;  x ^= x >> 4;
x ^= x >> 8;  x ^= x >> 16; x ^= x >> 32;
```

Pehli line ke baad bit `b` 2 bits, `b` aur `b + 1`, ka XOR rakhti hai. Doosri ke baad 4 bits ka, `b` se `b + 3` tak. Har line window ko dugna karti hai, aur chhathi ke baad ye 64 bits dhak leti hai, zaroorat se zyada. Ye dugna karke bane prefix sum wala hi idea hai. `x = 6 = 110` par: pehli line `110 ^ 011 = 101` deti hai, doosri `101 ^ 001 = 100` deti hai, aur baaki 4 lines sab kuch bahar khiska deti hain aur kuch nahi badaltin. Nateeja `100 = 4` hai, pehle wali hi seat.

> **Note:** Har number 64 bits me rakho, aur har shift 64-bit values par. Java me `1 << b` ek `int` shift hai: Java shift count ko mod 32 leta hai, to `1 << 40` `1 << 8` hai aur chupchaap galat bit set karta hai. Agar jawab bit-ba-bit bana rahe ho, `1L << b` likho. Oopar wala XOR loop akeli-bit shifts se bachta hai.

**C++.**

```cpp
unsigned long long ans;
if (kind == "pos") {
    ans = i ^ (i >> 1);
} else {
    ans = 0;
    unsigned long long x = v;
    while (x) {
        ans ^= x;
        x >>= 1;
    }
}
```

`unsigned long long` har seat aur code `2^64 - 1` tak rakhta hai, aur unsigned value par `>>` hamesha zeros andar laata hai.

**Java.**

```java
long ans;
if (kind.equals("pos")) {
    ans = i ^ (i >> 1);
} else {
    ans = 0;
    long x = v;
    while (x != 0) {
        ans ^= x;
        x >>= 1;
    }
}
```

Java me unsigned `long` nahi hai, par yahan har value `2^60` se chhoti hai, to positive hai, aur positive numbers ke liye `>>` zeros andar laata hai. 64-bit codes ke saath tum `>>>` par chale jaate.

**Ye sahi kyun hai?** `pos` wahi formula hai jo banane wale rule se saabit hua. `find` ke liye loop `v ^ (v >> 1) ^ ... ^ (v >> 59)` nikaalta hai (bits khatam hone ke baad ke terms 0 hain), jiski bit `b` `v_b` aur uske oopar ki saari bits ka XOR hai. Ye theek bit equations ka hal hai, top se hal kiya hua.

**Complexity ke dabbe.** Chalna har sawaal O(2^n) hai. Kya binary search madad karega? Codes seat ke hisaab se sorted nahi hain (`3` `2` se pehle aata hai), to nahi. Table ko O(2^n) memory chahiye. Har sawaal O(n), har bit ka 1 operation, swaabhaavik hai: jawab me `n` bits hain, aur har ek tay karni hai.

## Code likho

Agar 2 formulas saaf hain, to code chhota hai. Pehle sanity checks:

- Kya seat, code aur har temporary value 64-bit hai?
- Kya `pos` `i ^ (i >> 1)` use karta hai, `>>` ke saath, `<<` nahi?
- Kya `find` code ki khiski hui copies XOR karta hai, jawab ki nahi?
- Kya `find` loop `x` ke 0 hone par rukta hai, taaki `v = 0` (jawab 0) par bhi chale?
- Java me kya koi `1 << b` jaisa `int` shift code me bacha to nahi?
- Kya output 1 string me ikattha hokar ek baar print hota hai?

**Input size ke baare me.** Sabse bade tests me `find 1152921504606846975` jaisi `3 · 10^4` lines hain, lagbhag 750 KB, aur lagbhag 600 KB output. C++ `ios::sync_with_stdio(false)` aur `cin.tie(nullptr)` use karta hai, Java `In` class, aur dono output 1 buffer me banate hain.

**Ise brute force se jaancho.** Chhote `n` (16 tak) ke liye statement ke rule se order bilkul waise hi banao, aur har `pos` aur `find` milaao. `n = 1..12` aur saare codes par ek loop har case check karta hai, aur 2 galat mod turant pakadta hai. `int` shift bug ko 31 se bada `n` chahiye, isliye hidden tests me `n` 32 se 60 tak wale bahut sawaal hain.

**2 chhote formulas ke liye itne tarah ke tests kyun?** Kyunki har galat idea alag tarah ke input par fail hota hai. `find` ka jawab `v ^ (v >> 1)` dena codes 0 aur 1 ke liye sahi hai, to sirf chhote codes wala test use paas hone dega. Neeche se XOR karna kuch codes ke liye sanyog se sahi hai, jaise 0, aur `2^n - 1` jab `n` odd ho, to use bahut se random codes chahiye. `int` shift har `n ≤ 30` ke liye sahi hai, to use bada `n` chahiye. Aur dheema chalna tab tez hai jab seat chhoti ho, to use top ke paas ki seats chahiye. Achha test set inputs ki ek list hai, har ek 1 khaas galti todne ke liye chuna hua.

[[code-tabs]]

C++ aur Java versions shabd padhte hain, phir number, aur branch karte hain. C version 6-step dugna karne wala loop use karta hai. JavaScript numbers sirf `2^53` tak exact hain, aur hamari values `2^60` tak jaati hain, to JavaScript version har value `BigInt` ki tarah padhta hai aur `BigInt`s par `^` aur `>>` use karta hai, jo waise hi kaam karte hain.

## Jaancho aur seekho

Chalo code ko Sample 1 par chalaate hain. `pos` ke liye hum 1 line dekhte hain; `find` ke liye XOR loop ka har chakkar.

[[visual:gray-seat-dry-run]]

`pos 5` `5 ^ 2 = 7` deta hai. `find 6` `6, 5, 4` banata hai. `pos 2` `2 ^ 1 = 3` deta hai. `find 5` `5, 7, 6` banata hai. `find 1` turant 1 deta hai. Output `7 4 3 6 1` hai.

**Time complexity:** har `pos` ke liye O(1) aur har `find` ke liye O(n), to kul O(q · n), limits par lagbhag `1.8 · 10^6` steps (ya dugne wale loop ke saath O(q · log n)). Chalne ko ek hi sawaal ke liye `10^18` tak steps chahiye.

**Space complexity:** output ke alawa O(1).

Dilchasp observations:

- **Gray code `i ^ (i >> 1)` hai.** 1 shift aur 1 XOR ek counter ko aise sequence me badal dete hain jo ek baar me 1 bit badalta hai.
- **Iska inverse top se bits ka prefix XOR hai.** Seat ki har bit apne oopar ki saari code bits ikattha karti hai.
- **Seat `i` aur seat `i + 1` ke beech kaunsi bit badalti hai?** `i + 1` ki sabse neeche ki set bit. Seat 3 se seat 4 par `i + 1 = 100`, to bit 2 badalti hai: `010` se `110`.
- **Order ek chakra hai.** Aakhri code, `2^(n - 1)`, aur pehla code, 0, bhi 1 bit me alag hain, top wali me.
- **Mirror seats bit complements hain.** Seat `2^n - 1 - i` hai `i` jiski saari bits palat di gayin, isi liye reflection itna saaf kaam karta hai.

Humne ise kaise test kiya:

- Brute force statement ke rule ko level-ba-level follow karta hai, aur usne har chhota test check kiya.
- `n = 3` ke liye `pos` aur `find` ki poori lists poori table check karti hain.
- Random codes par `find` `v ^ (v >> 1)` wala jawab pakadta hai.
- Ulte aadhe ke codes bit equations ko neeche se hal karna pakadte hain.
- `n` 32 se 60 tak, bahut si high bits set ke saath, `int` shifts aur `int` variables pakadta hai.
- Wo codes jinki seat `2^60 - 1` ke paas hai, seats par chalna pakadte hain.

Aam galtiyan:

- Seats ya codes ke liye `int` use karna.
- `find v` ka jawab `v ^ (v >> 1)` dena.
- Seat ko bit 0 se oopar ki taraf banana.
- `1LL << b` (C++) ya `1L << b` (Java) ki jagah `1 << b` likhna.
- `i >> 1` ko `i << 1` se milaana: `i ^ (i << 1)` ek alag number hai, aksar `n` se 1 bit zyada ka, aur ye order nahi.

Is chapter ke related problems: `xor-from-l-to-r` (ek aur XOR pattern jiska closed form hai), `range-xor-of-readings` (bits ki jagah array par prefix XOR) aur `submask-listing` (bit formula se masks par chalna).

Interview follow-ups:

- **Codes `a` aur `b` wale papers ke beech kitni seats hain?** `|find(a) - find(b)| - 1`. Dono finds O(n) hain.
- **Seat `i` se seat `i + 1` par jaate waqt press kaunsi section plate badalti hai?** Bit `ctz(i + 1)`, `i + 1` ke trailing zeros ki ginti. Saari seats par section 0 har 2nd step par badalta hai, section 1 har 4th par, aur aise hi.
- **Agar `n` 10^5 ho, binary string ki tarah diya gaya?** Wahi rules strings par chalte hain: code bit padosi seat bits ka XOR hai, aur seat bit left sire (top) se chalta XOR hai. Har sawaal O(n).
- **Kya bina formula ke poora order list kar sakte ho?** Haan: 0 se shuru karo aur step `t` par bit `ctz(t)` palto. Hardware counter ise aise hi chalta hai.
- **Machines Gray codes kyun use karti hain?** Ghoomti disc jo apna angle `n` contacts se batati hai, 2 positions ke beech li gayi reading kuch contacts badle aur kuch nahi pakad sakti hai. Gray codes ke saath sirf 1 contact badalta hai, to reading zyada se zyada 1 position se galat hoti hai.

**Revision card:** `code = i ^ (i >> 1)`; `seat = v ^ (v >> 1) ^ (v >> 2) ^ ...` (loop `ans ^= x; x >>= 1`); har jagah 64-bit; har sawaal O(n); ise kabhi `v ^ (v >> 1)` se undo mat karo.

**Jab har bit 2 padosiyon ka XOR ho, to use us sire se undo karo jiski value pata hai: yahan top bit, aur har neeche ki bit usse chalta XOR hai.**
