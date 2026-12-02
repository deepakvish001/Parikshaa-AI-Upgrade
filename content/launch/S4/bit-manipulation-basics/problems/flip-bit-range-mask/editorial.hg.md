## Samasya

**Har query `x l r` ke liye `x` ka bit `l` se bit `r` tak har bit palto, dono samet (bits 0 se gine jaate hain, yaani sabse neeche wale bit se), aur nayi value print karo. `x` `2^63` se neeche hai aur `0 ≤ l ≤ r ≤ 62`.**

```
Input:
3
45 1 3
0 0 4
255 2 5

Output:
35
31
195
```

`45` binary me `101101` hai. Bits 1, 2 aur 3 hain `110` (bit 3 se bit 1 tak padhte hue); palatne par wo `001` ban jaate hain, to number `100011` ban jaata hai, jo 35 hai. `0` ke bits 0 se 4 palatne par `11111 = 31`. `255 = 11111111` ke bits 2 se 5 palatne par `11000011 = 195`.

## Samasya samjho

Turant code par mat koodo. Pehle pakka karte hain ki "bits `l` se `r` palto" kya karta hai, aur ye kitne bits hain.

Signal cabin ki state `x` 63 levers ki line hai, har bit ka 1 lever. Bit `i` lever `i` hai, binary text ke **right sire par 0 se** gina hua. **Block reverse** `l` se `r` tak har lever palat-ta hai: jo lever 1 tha wo 0 ban jaata hai, aur jo 0 tha wo 1. Block ke bahar ke levers nahi hilte.

Kitne levers hilte hain? Block `l, l + 1, ..., r` me **`r - l + 1` levers** hain, `r - l` nahi. Ek chhote block par jaancho: `l = r = 5` 1 lever hai, aur `5 - 5 + 1 = 1`. Poora cabin, `l = 0` aur `r = 62`, 63 levers hai. Yahi ginti hamare mask ka size hogi, to ye sahi honi chahiye.

Ab wo details jo code tay karti hain:

- **Palatna, set karna nahi.** Block ke andar jo lever pehle se 1 hai wo 0 ban jaata hai. "Block ko on karo" alag sawaal hai, alag operator ke saath.
- **`x` itna bada ho sakta hai: `2^63 - 1`,** to ise 64-bit type chahiye.
- **Block 63 bits tak lamba ho sakta hai,** bit 0 se bit 62 tak. 32-bit mask use nahi rakh sakta.
- **Result bhi `2^63` se neeche hai,** kyunki bit 63 kabhi nahi chhua jaata: `r ≤ 62`.
- **Har query ki ek line,** aur queries alag-alag hain: har ek apne `x` se shuru hoti hai.

Hal ka dhaancha, hal jaanne se pehle:

```
read q -> for each x, l, r: build a mask with 1s on bits l..r -> x XOR mask -> print
```

> **Note:** `l` se `r` tak positions ki range ke liye, koi loop ya mask likhne se pehle ginti `r - l + 1` likh lo, aur use `l = r` par test karo. Zyaadatar range bugs yahi +1 hain.

### Input ke sawaal

- Kitni queries? **1 se 2 · 10^4 tak.**
- `x` kitna bada hai? **0 se `2^63 - 1` tak.**
- Kya `l` aur `r` barabar ho sakte hain? **Haan.** Tab theek 1 bit palat-ta hai.
- Kya block poora cabin ho sakta hai? **Haan,** `l = 0` aur `r = 62`: 63 bits.
- Kya ek query agli query ke liye `x` badalti hai? **Nahi.** Har line ka apna `x` hai.

### Output ke sawaal

- Jawab kitna bada ho sakta hai? **`2^63 - 1` tak,** jab `x = 0` aur poora cabin palte.
- Kya wo 0 ho sakta hai? **Haan,** jaise jab `x = 1023` aur bits 0 se 9 palatte hain.
- Kya jawab unique hai? **Haan.**

Sawaal chhote hain, par har ek code badalta hai: 64-bit type, ginti me `+ 1`, aur OR ki jagah XOR.

Ab task samajh aa gaya. Chalo hal dhoondhte hain.

## Hal tak pahuncho

Pehle kuch cases haath se nikaalte hain.

**Example 1:** `45 1 3`, `0 0 4`, `255 2 5` → `35`, `31`, `195`.

**Kyun ye example?** Numbers itne chhote hain ki binary me likh sako. `45 1 3` me block me 1s aur 0s dono hain, to ye dikhata hai ki palatna on karne jaisa nahi hai. `0 0 4` saare levers neeche se shuru hota hai, to jawab bas mask hai. `255 2 5` 1s ki ek line ke beech ka block palat-ta hai, unhe off karke.

**Example 2:** `0 0 62`, `9223372036854775807 40 62`, `5 33 34` → `9223372036854775807`, `1099511627775`, `25769803781`.

**Kyun ye example?** Ye wo queries hain jo chhote types tod deti hain. `0 0 62` ko 63 ones ka mask chahiye, jo `2^63 - 1` hai. `2^63 - 1` ke bits 40 se 62 palatne se upar ke 23 bits saaf hote hain aur `2^40 - 1` bachta hai. `5 33 34` bit 31 se bahut upar 2 levers on karta hai, to jawab, `5 + 2^33 + 2^34`, ko 64-bit arithmetic chahiye.

**Example 3:** `6 1 1`, `4 2 2`, `1023 0 9` → `4`, `0`, `0`.

**Kyun ye example?** Lambaai 1 ke blocks aur ek block jo sab kuch off kar deta hai. `6 = 110` ka bit 1 palatne par `100 = 4`. `4 = 100` ka bit 2 palatne par 0. `1023` 10 ones hai, bits 0 se 9; sab palatne par 0. Ye 1 bit chhota block pakadte hain.

Chalo `45 1 3` par bit 0 se shuru karke lever-lever chalte hain. `45` binary me `101101` hai.

```
bit:      5 4 3 2 1 0
x = 45:   1 0 1 1 0 1
block:          [ l..r ]  = bits 1, 2, 3
```

- Bit 0: block ke bahar. 1 hi rehta hai.
- Bit 1: andar. Ye 0 hai, 1 ban jaata hai.
- Bit 2: andar. Ye 1 hai, 0 ban jaata hai.
- Bit 3: andar. Ye 1 hai, 0 ban jaata hai.
- Bits 4 aur 5: bahar. 0 aur 1 hi rehte hain.

Naya pattern `100011` hai, jo `32 + 2 + 1 = 35` hai.

Observations:

- **1 bit palatna 1 ke saath XOR hai.** `0 ^ 1 = 1` aur `1 ^ 1 = 0`.
- **Bit ko waisa hi chhodna 0 ke saath XOR hai.** `0 ^ 0 = 0` aur `1 ^ 0 = 1`.
- **To hume aisa number chahiye jisme theek bits `l..r` par 1s hon aur baaki jagah 0s.** Tab 1 XOR poora block ek saath kar deta hai. Wo number **mask** hai.
- **Mask me bit `l` se shuru hokar `r - l + 1` ones lagaatar hain.**

### Brute force

Seedha tareeka bits ko ek-ek karke palat-ta hai, block par ek direct loop.

```
for each query x, l, r:
    for i = l to r:
        x = x XOR (1 << i)      // flip bit i
    print x
```

Ye saaf taur par sahi hai: block ka har bit theek ek baar palta jaata hai, aur koi doosra bit nahi chhua jaata.

Ye kitna dheema hai? Har query me zyada se zyada 63 palat, to zyada se zyada `2 · 10^4 · 63`, lagbhag 1.3 · 10^6 operations. **Yahan ye kaafi tez hai**, aur yahi hamara `brute.py` hai (Python me, jahan `1 << i` ek bada integer hai aur kabhi overflow nahi hota). To brute force bahut dheema nahi; mask banane ki wajah ye hai ki wo 1 kadam hai, aur asli code bits ke blocks ki baat masks se hi karta hai: permission groups, register ke flags, bitboard ki ek line.

Par C++ ya Java me `1 << i` dekho. **Literal `1` ek 32-bit `int` hai.** C++ me `1 << 40` undefined behaviour hai, kyunki shift count type ki width ke barabar ya zyada hai. Java me `int` ka shift count modulo 32 liya jaata hai, to `1 << 40` chupchaap `1 << 8 = 256` hai, aur `1 << 31` negative number `-2147483648` hai. Dono tarah, block bit 30 ke upar jaate hi brute force toot jaata hai. **C++ me `1LL << i` aur Java me `1L << i` likho.** Tab shift 64 bits me hota hai, aur 0 se 62 tak har `i` ke liye safe hai.

> **Note:** Shift ka type uske left side ka type hai. `x` ka 64-bit hona `1 << i` ko 64-bit nahi banata. Jab bhi shift bit 30 ke aage ja sakta hai, `LL` ya `L` ko `1` par lagao, har baar.

### Optimal

Hum mask 2 kadam me banate hain.

**Kadam 1: neeche `k = r - l + 1` ones.** `k` ones wala number `2^k - 1` hai. Kyun? `2^k` ek 1 ke baad `k` zeros hai, aur 1 ghataane se un saare zeros se udhaar hota hai aur wo ones ban jaate hain: `10000 - 1 = 01111`. To `ones = (1 << k) - 1`.

**Kadam 2: ones ko upar le jao taaki wo bit `l` se shuru hon.** `l` se left shift karne par unke neeche `l` zeros aa jaate hain: `mask = ones << l`.

Phir **`answer = x ^ mask`**.

Chalo examples par jaanchte hain.

- `45 1 3`: `k = 3`, `ones = 2^3 - 1 = 7 = 111`, `mask = 111 << 1 = 1110 = 14`. `45 ^ 14 = 101101 ^ 001110 = 100011 = 35`. Sahi.
- `0 0 4`: `k = 5`, `ones = 31`, `mask = 31`. `0 ^ 31 = 31`. Sahi.
- `255 2 5`: `k = 4`, `ones = 15 = 1111`, `mask = 111100 = 60`. `255 ^ 60 = 11111111 ^ 00111100 = 11000011 = 195`. Sahi.
- `4 2 2`: `k = 1`, `ones = 1`, `mask = 100 = 4`. `4 ^ 4 = 0`. Sahi.

**Ye sahi kyun hai?** `ones << l` me bit `i` par 1 theek tab hai jab `l ≤ i ≤ l + k - 1 = r`. Upar ke 2 tathyon se, us mask ke saath XOR theek wahi bits palat-ta hai aur baaki har bit rakhta hai.

Ab 64-bit details, jo is problem ki asli seekh hain.

Block 63 bits lamba ho sakta hai, to `k` 63 ho sakta hai, aur tab Kadam 1 ko `1 << 63` chahiye. C++ me `1LL << 63` bhi dikkat hai: result, `2^63`, signed `long long` me nahi aata, jiski sabse badi value `2^63 - 1` hai. C++17 me ye undefined behaviour hai. **C++ me safe chunaav unsigned literal `1ULL` hai**: `1ULL << 63` `unsigned long long` ke roop me theek `2^63` hai, aur `(1ULL << 63) - 1` 63 ones hai. Kyunki bit 63 kabhi jawab ka hissa nahi, result unsigned ke roop me bhi sahi print hota hai.

Java me unsigned `long` nahi hai, par overflow defined hai: wo wrap hota hai. `1L << 63` hai `Long.MIN_VALUE`, jo `-2^63` hai, aur `Long.MIN_VALUE - 1` wrap hokar `Long.MAX_VALUE` ban jaata hai, jo theek 63 ones hai. To Java me 1 se 63 tak har `k` ke liye `(1L << k) - 1` sahi hai. **`int` 1 ke saath `1 << k` mat use karo**: `k = 63` ke liye ye `1 << 31` hai, ek negative `int`, aur `(1 << 31) - 1` hai `2147483647`, sirf 31 ones.

Wahi mask banane ke 2 aur aam tareeke hain, aur unhe pehchaanna achchha hai:

- `((1ULL << (r + 1)) - 1) ^ ((1ULL << l) - 1)`: `r` tak ke saare ones, minus `l` ke neeche ke saare ones.
- `(~0ULL >> (64 - k)) << l`: 64 ones se shuru karo aur jo ones nahi chahiye unhe shift karke bahar nikaalo.

Ye 3 same mask dete hain. Ek chuno aur use `l = 0, r = 62` par aur `l = r` par test karo.

Ab lalchaane wale galat raaste.

Pehla hai **32-bit mask**: `int mask = ((1 << (r - l + 1)) - 1) << l;` Ye Example 1 paas kar leta hai, jahan har block bit 6 ke neeche hai. **Lekin ye galat jawab deta hai!** `0 0 62` par 63 se `int` shift 31 se shift ban jaata hai, aur mask `2147483647` hota hai. `5 33 34` par mask 33 se shift hota hai, jise Java 1 maanta hai, to galat levers hilte hain. Fix hai 64-bit literal, Java me `1L` aur C++ me `1ULL` (ya 63 bits se chhote blocks ke liye kam se kam `1LL`).

Doosra hai **XOR ki jagah OR**: `x | mask`. OR block ke har lever ko **on** karta hai. `45 1 3` par ye 35 ki jagah `101101 | 001110 = 101111 = 47` deta hai, kyunki bits 2 aur 3 pehle se 1 the aur unhe off hona tha. 3 basic mask operations ek saath yaad rakhne layak hain:

- `x | mask` block ko **set** karta hai (sab 1s),
- `x & ~mask` block ko **clear** karta hai (sab 0s),
- `x ^ mask` block ko **palat-ta** hai.

Teesra hai **chhoota hua +1**: `ones = (1 << (r - l)) - 1`. Isme `r - l` ones hain, to bit `r` kabhi nahi palat-ta. `6 1 1` par mask 0 hai aur kuch nahi badalta: ye 4 ki jagah 6 print karta hai. `1023 0 9` par ye sirf bits 0 se 8 palat-ta hai aur 512 print karta hai. `l = r` test karo aur ye bug turant dikhta hai.

**C++: unsigned mask, kyunki block 63 bits ka ho sakta hai.**

```cpp
unsigned long long x;
int l, r;
cin >> x >> l >> r;
// 1ULL, not 1 or 1LL: r - l + 1 can be 63, and 2^63 does not fit in a signed long long.
unsigned long long ones = (1ULL << (r - l + 1)) - 1;   // r - l + 1 ones
unsigned long long mask = ones << l;                    // moved up to bits l..r
cout << (x ^ mask) << "\n";                             // XOR flips the block
```

**Java: `1L`, aur 63 bits par wrap defined hai.**

```java
long x = in.nextLong();
int l = in.nextInt(), r = in.nextInt();
// 1L, not 1: for 63 bits, (1L << 63) - 1 wraps to Long.MAX_VALUE, which is 63 ones.
long ones = (1L << (r - l + 1)) - 1;
long mask = ones << l;
out.append(x ^ mask).append('\n');
```

## Code likho

Agar mask ki tasveer saaf hai, to ye hissa chhota hai. Pehle sanity checks:

- Kya ginti `r - l + 1` hai, `+ 1` ke saath?
- Kya shift hone wala `1` 64-bit value hai (C++ me `1ULL`, Java me `1L`)?
- Kya mask `l` se left shift hua hai, `r` se nahi?
- Kya operator `^` hai, `|` nahi?
- Kya `x` 64-bit value ke roop me padha aur print hua?

[[code-tabs]]

Saare 5 programs 2 shifts aur 1 ghataav se mask banate hain, phir `x ^ mask` print karte hain. C++ aur C `unsigned long long` aur literal `1ULL` use karte hain, kyunki 63-bit block ko `1ULL << 63` chahiye. Java `long` aur `1L` use karta hai, apne defined wrap par bharosa karke. JavaScript numbers sirf 2^53 tak exact hain, isliye JavaScript program `x` aur mask ke liye BigInt use karta hai. Python integers ki koi size seema nahi.

## Jaancho aur seekho

Chalo code ko Example 1 par chalaate hain aur mask ko banta dekhte hain.

[[visual:flip-range-dry-run]]

`45 1 3` ke liye 3 ones `1110 = 14` bante hain, aur `45 ^ 14 = 35`. `0 0 4` ke liye mask `11111 = 31` hai, aur jawab khud mask hai. `255 2 5` ke liye 4 ones `111100 = 60` bante hain, aur `255 ^ 60 = 195`.

**Time complexity:** har query O(1), kul O(q): 2 shifts, 1 ghataav aur 1 XOR. Brute force har query O(r - l + 1) hai, zyada se zyada 63 kadam, in limits par wo bhi theek hai.

**Space complexity:** output text ke alawa O(1).

Dilchasp observations:

- **`(1 << k) - 1`, `k` ones hai.** 1 ghataane se `2^k` ke zeros se udhaar hota hai.
- **`ones << l` block ko upar le jaata hai.** Mask bits `l` se `l + k - 1` tak dhakta hai.
- **Set, clear, palat:** same mask ke saath `|`, `& ~`, `^`.
- **Shift ka type uske left side ka hota hai,** to `1` ko `LL`, `ULL` ya `L` chahiye.
- **63 ones signed 64-bit ka kinaara hai.** C++ ko `1ULL << 63` chahiye; Java ka `(1L << 63) - 1` wrap hokar sahi jawab deta hai.

Humne kaise test kiya:

- Brute force ne, ek baar me 1 bit palat kar, har chhota test jaancha.
- 32 ya zyada bits ke blocks, aur bit 31 ke upar ke blocks, Java me `int` mask pakadte hain.
- 1 bit ke blocks (`l = r`) chhoota hua `+ 1` pakadte hain.
- Wo inputs jinke block me pehle se 1s hain, XOR ki jagah OR pakadte hain.
- Poora cabin, `l = 0` aur `r = 62`, 63-ones mask aur sabse bada jawab, `2^63 - 1`, jaanchta hai.
- Bit 0 ya bit 62 ko chhoote blocks, aur poori 63-bit values par har lambaai ke random blocks.

Aam galtiyan:

- 32-bit `1` ke saath `1 << k`.
- C++ me `1LL << 63`, jo signed `long long` ko overflow karta hai.
- `r - l + 1` ki jagah `r - l` ones.
- Jab task palatne ko kahe tab `x | mask`.
- Ones ko `l` ki jagah `r` se shift karna.

Is chapter ke related problems: `lamp-row-toggle` (ek baar me 1 bit set, clear aur palatna), `flip-count-between-codes` (2 codes kahan alag hain, XOR se), aur `swap-neighbour-bits` (`0xAAAAAAAA` jaise fixed masks jo har doosra bit chunte hain).

Interview follow-ups:

- **Bits `l..r` ko di gayi value `v` (jahan `v < 2^(r - l + 1)`) par kaise set karoge?** Block clear karo, phir shift ki hui value OR karo: `(x & ~mask) | (v << l)`.
- **Bits `l..r` ko ek number ki tarah kaise padhoge?** `(x >> l) & ones`. Packed record se fields aise hi nikaale jaate hain.
- **Block ke andar ke 1s kaise gine?** `popcount(x & mask)`, 64-bit builtin ke saath.
- **Agar lambaai 10^6 ki bit string par 10^5 palat queries hon, aur beech me "range me kitne 1s" ka jawab dena ho?** Tab ek mask kaafi nahi; uske liye lazy flips wala segment tree chahiye, aage ka topic.
- **Kya bina kisi ghataav ke mask bana sakte ho?** C++ me `(~0ULL >> (64 - k)) << l`, ya Java me `(-1L >>> (64 - k)) << l`, jahan `>>>` unsigned right shift hai.

**Revision card:** `k = r - l + 1`; `mask = ((1ULL << k) - 1) << l` (C++, `1ULL` kyunki `k` 63 ho sakta hai) / `((1L << k) - 1) << l` (Java); palat `x ^ mask`, set `x | mask`, clear `x & ~mask`; har query O(1).

**Bits ka block bas `k` ones hai jo `l` se upar khiske hain: `+ 1` ke saath ginti sahi karo, shift hone wale `1` ko sabse lambe block jitna chauda banao, aur palatne ka kaam 1 XOR ko karne do.**
