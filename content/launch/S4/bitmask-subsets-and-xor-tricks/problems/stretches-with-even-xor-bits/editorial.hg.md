## Samasya

**`n` seal codes `a[0..n-1]` aur `q` inspections `(l, r)` diye hain. Har inspection ke liye print karo ki `l ≤ x ≤ y ≤ r` wale kitne stretches `a[x..y]` ke XOR me 1 bits ki ginti even hai (wo pass hote hain), aur kitno me odd hai (wo fail hote hain).**

```
Input:
4 3
7 2 5 4
0 3
1 2
3 3

Output:
4 6
1 2
0 1
```

Saare 4 wagons par 10 stretches hain. 4 pass hote hain: `7 ^ 2 = 5` (binary `101`, 2 bits), akela `5` (2 bits), `7 ^ 2 ^ 5 = 0` (0 bits) aur `2 ^ 5 ^ 4 = 3` (2 bits). Baaki 6 fail hote hain. Wagons 1 se 2 ke andar sirf akela `5` pass hota hai. Akela wagon 3, code `4`, me 1 bit hai aur wo fail hota hai.

## Samasya samjho

Yahan 2 parten hain: stretch ka XOR, aur phir us XOR ke 1 bits ki ginti, jise uska **popcount** kehte hain. Hume sirf ye chahiye ki popcount even hai ya odd, uski **parity**. Aur ye har range ke andar ke har stretch ke liye chahiye, kai ranges ke liye.

Chalo hisson ke naam rakhte hain.

- **Code** `2^30` se neeche ka number hai. Bits 0 se gine jaate hain, sabse neecha bit pehle.
- **Stretch ka XOR** uske saare codes ka ek saath XOR hai.
- Kisi number ka **popcount** ye hai ki uske kitne bits 1 hain. `popcount(5) = 2`, `popcount(7) = 3`, `popcount(0) = 0`.
- **Stretch pass hota hai** jab uske XOR ka popcount even ho, 0 samet, aur **fail hota hai** jab odd ho.
- **Inspection** `(l, r)` har us stretch ke baare me poochhta hai jo wagons `l` se `r` ke andar hai. Aise `(r − l + 1)(r − l + 2) / 2` stretches hain, aur har ek ya to pass hota hai ya fail.

Ye rahe Sample 1 ke codes unke popcounts ke saath:

| wagon | 0 | 1 | 2 | 3 |
|---|---|---|---|---|
| code | 7 | 2 | 5 | 4 |
| binary | 111 | 010 | 101 | 100 |
| popcount | 3 | 1 | 2 | 1 |
| parity | odd | odd | even | odd |

Stretch 0 se 1 ka XOR `7 ^ 2 = 101 = 5` hai, popcount 2: ye pass hota hai. 2 codes dono odd the, aur result even hai. Ye sanyog nahi hai, aur yahi is problem ki poori chaabi hai.

> **Note:** Prefix-sum chapter ki problem `xor-target-stretches` ne wo stretches gine the jinka XOR theek ek diya hua `k` hai. Yahan shart kamzor hai, "popcount even hai", aur isse hum har code ka lagbhag sab kuch phenk sakte hain: har code ki sirf 1 bit jaankari bachti hai.

Hal ka dhaancha, hal jaane se pehle:

```
read the codes -> turn each code into 1 bit -> prefix work in O(n) -> each inspection in O(1) -> print q lines
```

### Input ke sawaal

- Kitne wagons? **1 se 2 · 10^5 tak.**
- Kitne inspections? **1 se 3 · 10^4 tak.**
- Code kitna bada? **0 se 2^30 − 1 tak.** Ye `int` me aata hai.
- Kya wagons 0 se numbered hain? **Haan,** aur `0 ≤ l ≤ r ≤ n − 1`.
- Kya inspection 1 wagon ka ho sakta hai? **Haan,** `l = r`. Tab theek 1 stretch hai.

### Output ke sawaal

- Kitni lines? **Har inspection ki 1, har ek me 2 numbers.**
- Kya ginti 0 ho sakti hai? **Haan.** Agar har code ka popcount even ho, to har stretch pass hota hai aur fail ginti 0 hai.
- Ginti kitni badi ho sakti hai? Zyada se zyada range ke andar ke stretches ki ginti. `r − l + 1 = 2 · 10^5` ke liye ye `200000 · 200001 / 2 = 20000100000` hai, lagbhag `2 · 10^10`. **Iske liye 64 bits chahiye:** C++ me `long long`, Java me `long`. Raaste me jo counts guna hote hain wo aur bhi bade hain, to products bhi 64-bit hone chahiye.

Ab task pata hai. Chalo hal dhoondhte hain.

## Hal tak pahuncho

Chalo kuch haath se karte hain.

**Example 1:** Sample 1, codes `7 2 5 4`, inspections `(0, 3)`, `(1, 2)`, `(3, 3)` → `4 6`, `1 2`, `0 1`.

**Kyun ye example?** Codes me odd aur even popcounts mile hue hain, 3 inspections poori train, beech ka ek tukda aur 1 wagon cover karte hain, aur stretch `7 ^ 2 ^ 5 = 0` dikhata hai ki popcount 0 even ginta hai.

**Example 2:** codes `0 0 0 0`, inspection `(0, 3)` → `10 0`.

**Kyun ye example?** Har XOR 0 hai, to har stretch pass hota hai. Ye sabse bade jawab ki shakal hai, aur fail ginti 0 hai, jo phir bhi print honi chahiye.

**Example 3:** codes `1 1`, inspection `(0, 1)` → `1 2`.

**Kyun ye example?** Ye jaal apne sabse chhote roop me hai. Har code akele me 1 bit ka hai aur fail hota hai. Saath me unka XOR `1 ^ 1 = 0` hai, jo pass hota hai. Par unka **jod** `1 + 1 = 2 = 10` binary me hai, jisme 1 bit hai. Jo hal codes ka XOR lene ki jagah jodta hai wo is stretch ko galat karta hai.

**Example 4:** codes `1 1 1 1 1`, inspection `(0, 4)` → `6 9`.

**Kyun ye example?** Har code odd hai. Tab lambaai `L` ke stretch ke XOR ke popcount ki parity `L` ki parity hai, to even lambaai wale stretches pass hote hain: lambaai 2 ke 4 aur lambaai 4 ke 2, kul 6. Baaki 9 fail hote hain. Yahan sab kuch lambaai tay karti hai.

Chalo Example 1, inspection `(0, 3)`, dheeme tareeke se karte hain, wagon 0 se. Har start ke liye running XOR rakho aur uska popcount dekho.

- Start 0: `7` (3, fail), `7 ^ 2 = 5` (2, pass), `5 ^ 5 = 0` (0, pass), `0 ^ 4 = 4` (1, fail).
- Start 1: `2` (1, fail), `2 ^ 5 = 7` (3, fail), `7 ^ 4 = 3` (2, pass).
- Start 2: `5` (2, pass), `5 ^ 4 = 1` (1, fail).
- Start 3: `4` (1, fail).

Pass: 4. Fail: 6. Badhiya, ab hamare paas bharose layak numbers hain.

Ab sirf parities dekho. Upar ki table me parity column odd, odd, even, odd hai. Stretch 0 se 1 odd + odd hai, aur wo pass hua (even). Stretch 1 se 2 odd + even hai, aur wo fail hua (odd). Stretch 1 se 3 odd + even + odd hai, aur wo pass hua. Aisa lagta hai ki **XOR ke popcount ki parity codes ki parities ka XOR hai**. Chalo dekhte hain kyun.

**Parities XOR se kyun judti hain.** 2 codes `x` aur `y` lo aur 1 bit position dekho. Agar bit unme se theek 1 me 1 hai, to wo `x ^ y` me 1 hai: wo `popcount(x)` + `popcount(y)` me 1 jodta hai aur `popcount(x ^ y)` me 1. Agar wo dono me 1 hai, to `x ^ y` me 0 hai: wo pehli ginti me 2 jodta hai aur doosri me 0. Agar wo kisi me 1 nahi, to dono me 0 jodta hai. To 2 gintiyan sirf 2 ke multiple se alag hain:

```
popcount(x ^ y) = popcount(x) + popcount(y) − 2 · popcount(x & y)
```

Even number ghatane se parity nahi badalti. To `popcount(x ^ y)` theek tab even hai jab `popcount(x) + popcount(y)` even ho, yaani jab 2 parities barabar hon. Ise baar baar lagaane se, poore stretch ke XOR ke popcount ki parity uske codes ki parities ka XOR hai.

To hum har code ko **1 bit** se badal sakte hain: `bit[i] = popcount(a[i]) mod 2`. Stretch tab pass hota hai jab uske bits ka XOR 0 ho.

**Aur ab prefixes.** Maan lo `p[0] = 0` (khaali prefix, wagon 0 se pehle) aur `p[i + 1] = p[i] ^ bit[i]`. Tab stretch `x..y` ke bits ka XOR `p[y + 1] ^ p[x]` hai, kyunki `x` se pehle ke bits dono prefixes me aate hain aur kat jaate hain. To:

- stretch `x..y` theek tab **pass** hota hai jab `p[x] = p[y + 1]`;
- wo theek tab **fail** hota hai jab `p[x] ≠ p[y + 1]`.

Example 1 ke liye bits `1, 1, 0, 1` hain aur prefixes `p = 0, 1, 0, 0, 1`.

Observations:

- **Har code 1 bit me simat jaata hai.** XOR ke popcount ki parity popcount parities ka XOR hai.
- **Stretch prefixes ka ek pair hai.** Stretch `x..y` pair `(x, y + 1)` hai jahan `x < y + 1`, aur aisa har pair 1 stretch hai.
- **Pass hone ka matlab "barabar prefixes" hai.** Aur prefixes sirf 0 ya 1 hain. To pass hone wale stretches ginna 0s aur 1s ki list me barabar values ke pairs ginna hai.
- **Khaali prefix list ka asli sadasya hai.** Wagon `x` se shuru hone wala stretch `p[x]` use karta hai; `x = 0` ke liye wo `p[0] = 0` hai, khaali prefix.

Chalo Example 1, inspection `(0, 3)`, ginte hain. Andar ke stretches `p[0..4] = 0, 1, 0, 0, 1` ke pairs hain. `z = 3` zeros aur `o = 2` ones hain. Barabar pairs: zeros ke `3 · 2 / 2 = 3` pairs aur ones ka `2 · 1 / 2 = 1` pair, kul 4. Alag pairs: `3 · 2 = 6`. Ye `4 6` hai, dheemi ginti se milta hua, bina ek bhi stretch dekhe.

**Inspection me kaun se prefixes aate hain?** `l..r` ke andar ke stretch me `l ≤ x` aur `y ≤ r`, to uske 2 prefixes `p[x]` aur `p[y + 1]` dono `p[l..r + 1]` me hain. Ye `r − l + 2` prefixes hain, aur unka har pair range ke andar theek 1 stretch hai. `(1, 2)` ke liye: `p[1..3] = 1, 0, 0`, to `z = 2`, `o = 1`, pass `1 + 0 = 1`, fail `2`. Milta hai.

**Pehle ek galat mod.** Koi "milaaye gaye codes ke 1 bits ki ginti" padhta hai aur prefix **sums** banata hai: `S[x..y] = pre[y + 1] − pre[x]`, phir us jod ke bits ginta hai. Example 3, codes `1 1`, par stretch 0 se 1 ka jod 2 hai, jisme 1 bit hai, to wo use fail mark karta hai. **Par ye galat jawab deta hai!** Checker codes ka XOR leta hai, aur `1 ^ 1 = 0` me 0 bits hain: wo pass hota hai. Jod me carry hota hai: ek column ke 2 ones agle column me 1 ban jaate hain. XOR kabhi carry nahi karta, aur theek isi wajah se uske popcount ki parity itni saaf tootti hai. **Seekh: XOR bina carry ka jod hai. Jo trick XOR ke liye chalti hai, jaise "popcount ki parity judti hai", wo sums ke liye nahi chalti.**

**Ek doosra galat mod.** Prefix idea ke saath koi inspection ke prefixes `p[l + 1..r + 1]` leta hai, "wo prefixes jo range ke andar khatam hote hain". Example 1, inspection `(3, 3)`, par ye bas `p[4] = 1` hai: 1 prefix, koi pair nahi, to `0 0`. **Par ye galat jawab deta hai!** Jawab `0 1` hai: akela wagon 3 ek stretch hai aur wo fail hota hai. Uska start prefix `p[3]` hai, jo range se theek **pehle** khatam hota hai. **Seekh: stretch `x..y` `x` se pehle ka prefix use karta hai. `l` se shuru hone wali range ke liye `p[l]` shaamil karo, wagon `l` se theek pehle ka prefix, jaise poore array ki ginti khaali prefix `p[0]` shaamil karti hai.**

### Brute force

Seedha tareeka theek dheema haath wala run hai, har inspection ke liye.

```
for each inspection (l, r):
    pass = fail = 0
    for x = l .. r:
        cur = 0
        for y = x .. r:
            cur ^= a[y]
            if popcount(cur) is even: pass++ else fail++
    print pass, fail
```

Ye saaf taur par sahi hai: range ke andar ka har stretch ek baar dekha jaata hai, aur uska XOR sahi banta hai.

Ye kitna dheema hai? Poori train ka 1 inspection `2 · 10^10` stretches dekhta hai. `3 · 10^4` inspections ke saath, jinme zyadatar lambe hain, kul ek second me samaane wali kisi bhi cheez se bahut aage hai. C++ me 1 lamba inspection hi 10 second se zyada leta hai. Chhote tests ke liye ye theek hai.

Barbaadi kahan hai? Do baar. 1 inspection ke andar har stretch dekha jaata hai, jabki sirf prefixes me 0s aur 1s ki ginti maayne rakhti hai. Inspections ke beech wahi prefixes baar baar bante hain.

### Optimal

**Step 1: parity bits aur prefixes.** Har wagon ke liye `bit = popcount(a[i]) & 1`, aur `p[i + 1] = p[i] ^ bit`, `p[0] = 0` ke saath.

**Step 2: zeros ka prefix count.** Maan lo `cz[i]` `p[0..i − 1]` me zeros ki ginti hai. Tab `cz[0] = 0`, `cz[1] = 1` (kyunki `p[0] = 0`), aur `cz[i + 2] = cz[i + 1] + (1 − p[i + 1])`. `p[l..r + 1]` me zeros ki ginti `cz[r + 2] − cz[l]` hai. Ye prefix sums wale chapter ka aam prefix sum hai, "kya ye prefix 0 hai?" par lagaaya hua.

**Step 3: har inspection.** Maan lo `m = r − l + 2`, `z = cz[r + 2] − cz[l]` aur `o = m − z`. Tab

```
pass = z(z − 1) / 2 + o(o − 1) / 2
fail = z · o
```

Chalo Example 1 chalaate hain. Prefixes `p = 0, 1, 0, 0, 1` hain aur `cz = 0, 1, 1, 2, 3, 3`.

- `(0, 3)`: `m = 5`, `z = cz[5] − cz[0] = 3`, `o = 2`. Pass `3 + 1 = 4`, fail `6`.
- `(1, 2)`: `m = 3`, `z = cz[4] − cz[1] = 3 − 1 = 2`, `o = 1`. Pass `1 + 0 = 1`, fail `2`.
- `(3, 3)`: `m = 2`, `z = cz[5] − cz[3] = 3 − 2 = 1`, `o = 1`. Pass `0`, fail `1`.

Saare 3 milte hain.

**Ek check jo hamesha sach hai.** `pass + fail = z(z − 1) / 2 + o(o − 1) / 2 + z · o = m(m − 1) / 2`, `m` prefixes me pairs ki ginti, jo `(r − l + 2)(r − l + 1) / 2` hai, range me stretches ki ginti. Agar tumhare 2 numbers ka jod ye nahi hai, to kuch gadbad hai.

Chalo Example 4 bhi chalaate hain, codes `1 1 1 1 1`, inspection `(0, 4)`. Har bit 1 hai, to prefixes har wagon par palat-te hain: `p = 0, 1, 0, 1, 0, 1`. In 6 prefixes me `z = 3` zeros aur `o = 3` ones hain. Pass `3 + 3 = 6`, fail `3 · 3 = 9`, aur `6 + 9 = 15 = 5 · 6 / 2`. Barabar prefixes ek even doori par baithte hain, jo prefix ki taraf se dekha gaya "even lambaai pass hoti hai" niyam hai.

**Har inspection ke liye map kyun nahi?** Har inspection ko `seen[0] = 1` aur 2 counters ke saath chalna sahi hai, par iska kharcha har inspection par `O(r − l + 1)` hai. `3 · 10^4` inspections ke saath jo har ek `2 · 10^5` wagons me se zyadatar cover karein, ye lagbhag `6 · 10^9` steps hain. Prefix count `cz` ye chalna ek baar karta hai, saare inspections ke liye ek saath.

> **Note:** Poori train ke liye yahi ginti hashing chapter ki map trick se bhi ho sakti hai: khaali prefix ke liye `seen[0] = 1` ke saath wagons par chalo, pass ginti me `seen[p]` jodo, phir `seen[p]++`. Sirf 2 mumkin prefix values ke saath map bas 2 counters hai. Prefix count `cz` hi hume kisi bhi range ke liye yahi O(1) me karne deta hai.

**C++.**

```cpp
vector<int> p(n + 1, 0);
vector<long long> cz(n + 2, 0);
cz[1] = 1;
for (int i = 0; i < n; i++) {
    int bit = __builtin_popcountll(a[i]) & 1;
    p[i + 1] = p[i] ^ bit;
    cz[i + 2] = cz[i + 1] + (1 - p[i + 1]);
}
// for each inspection (l, r):
long long m = r - l + 2;
long long z = cz[r + 2] - cz[l];
long long o = m - z;
long long even = z * (z - 1) / 2 + o * (o - 1) / 2;
long long odd = z * o;
```

`__builtin_popcountll` zyadatar machines par 64-bit value ke 1 bits 1 instruction me ginta hai. `z`, `o` aur `m` guna hone se pehle `long long` hain, to `z * (z - 1)`, lagbhag `4 · 10^10` tak, ek 64-bit product hai.

**Java.**

```java
int[] p = new int[n + 1];
long[] cz = new long[n + 2];
cz[1] = 1;
for (int i = 0; i < n; i++) {
    int bit = Integer.bitCount(a[i]) & 1;
    p[i + 1] = p[i] ^ bit;
    cz[i + 2] = cz[i + 1] + (1 - p[i + 1]);
}
// for each inspection (l, r):
long m = r - l + 2;
long z = cz[r + 2] - cz[l];
long o = m - z;
long even = z * (z - 1) / 2 + o * (o - 1) / 2;
long odd = z * o;
```

`Integer.bitCount` Java ka popcount hai. `cz` ek `long[]` hai, to `z` ek `long` hai aur products 64-bit hain. `int` counts ke saath 2 · 10^5 wagons ki range `z * (z - 1)` ko wrap kar deti hai.

**Ye sahi kyun hai?** `l..r` ke andar ka har stretch `x..y` `l..r + 1` me positions ke theek 1 pair `x < y + 1` se milta hai, aur ulta bhi. Stretch theek tab pass hota hai jab `p[x] = p[y + 1]`, parity niyam aur prefix ke katne se. `m` values me, jo har ek 0 ya 1 hai, barabar pairs zeros ke pairs plus ones ke pairs hain, `z(z − 1) / 2 + o(o − 1) / 2`, aur alag pairs 1 zero ke saath 1 one, `z · o`. Aur `cz` aam prefix-sum ghataav se `z` theek deta hai.

**Complexity boxes.** Brute force `O(q · n^2)` hai. Bits, prefixes aur counts banana `O(n)` hai, har inspection `O(1)`, to kul `O(n + q)`. Isse tez kuch mumkin nahi: saare codes aur saare inspections padhne padte hain.

## Code likho

Pehle sanity checks:

- Kya har code `popcount & 1` me badla gaya hai, aur bits XOR se jode gaye hain, plus se nahi?
- Kya `p[0] = 0` khaali prefix hai, aur uski wajah se `cz[1] = 1` hai?
- Kya inspection prefixes `p[l..r + 1]` use karta hai, to `m = r − l + 2` aur `z = cz[r + 2] − cz[l]`?
- Kya `z`, `o` aur products 64-bit hain?
- Kya `pass + fail` ka jod `(r − l + 1)(r − l + 2) / 2` hai?
- Kya 2 numbers 1 line par print hote hain, pass pehle?

**Popcount ke baare me.** C++ me `__builtin_popcount` (`int` ke liye) aur `__builtin_popcountll` (`long long` ke liye) hain; C++20 `std::popcount` jodta hai. Java me `Integer.bitCount` aur `Long.bitCount` hain. Python me `bin(x).count("1")` hai, aur Python 3.10 se `x.bit_count()` bhi. JavaScript me reference loop `x &= x − 1` use karta hai, jo har baar sabse neecha 1 bit hatata hai aur ek parity flag palat-ta hai; ye har 1 bit par ek baar chalta hai.

**Parity paane ka ek aur tareeka.** Code ko khud par mod sakte ho: `x ^= x >> 16; x ^= x >> 8; x ^= x >> 4; x ^= x >> 2; x ^= x >> 1;` aur phir `x & 1` asli popcount ki parity hai. Har mod upar ke aadhe ko neeche ke aadhe par XOR karta hai, jo parity rakhta hai, jab tak 1 bit na bache. Ye phir wahi niyam hai: XOR parities ko jodta hai.

**Overflow kaisa dikhta hai.** 2 · 10^5 zero codes par inspection `(0, 199999)` ke liye har prefix 0 hai, to `z = 200001` aur `o = 0`. Pass ginti `200001 · 200000 / 2 = 20000100000` hai. 32-bit `int` me `200001 · 200000 = 40000200000` wrap hokar `40000200000 − 9 · 4294967296 = 1345494336` banta hai, aur uska aadha `672747168` hai, ek galat jawab jo bilkul theek lagta hai. Na crash, na warning.

**Brute force ke khilaaf test karo.** 0 se 3 tak ke codes wale random tests sabse acche stress tests hain: 1 aur 2 odd hain, 0 aur 3 even, to bits random hain aur gintiyan santulit. Sirf 1 aur 3 wale codes jod me bahut carry karwaate hain jabki XOR saade rehte hain, jo XOR ko jod se alag karta hai. 1 wagon ke inspections aur wagon 0 se ya beech se shuru hone wale inspections prefix range check karte hain.

[[code-tabs]]

C++ aur Java code step by step milte hain: har code ko uske parity bit me badlo, prefix parities aur zeros ka prefix count banao, phir har inspection ka jawab 1 ghataav aur 64-bit me 2 chhote formulas se do. C version sirf running parity aur counts rakhta hai. JavaScript me gintiyan `2^53` se neeche rehti hain, to saade numbers unhe theek rakhte hain.

## Jaancho aur seekho

Chalo code ko Sample 1 par chalaate hain. Hum dekhte hain ki har code apne parity bit me kaise badalta hai aur prefix parities kaise badhti hain, phir har inspection apne zeros aur ones kaise padhta hai.

[[visual:seal-parity-dry-run]]

Prefix parities 0, 1, 0, 0, 1 hain. Inspections 3 zeros aur 2 ones, 2 zeros aur 1 one, aur 1 zero aur 1 one dekhte hain, aur `4 6`, `1 2` aur `0 1` print karte hain.

**Time complexity:** `O(n + q)`: codes par 1 pass, phir har inspection par `O(1)`. `n = 2 · 10^5` aur `q = 3 · 10^4` ke liye ye lagbhag `2.3 · 10^5` steps hain, jabki brute force ke `10^10` se zyada.

**Space complexity:** prefixes aur counts ke liye `O(n)`.

Dilchasp observations:

- **Parity XOR hai.** `popcount(x ^ y) ≡ popcount(x) + popcount(y) (mod 2)`. XOR ke popcount ki parity ka sawaal har value ke 1 bit ka sawaal hai.
- **XOR bina carry ka jod hai.** Isiliye niyam XOR ke liye chalta hai aur sums ke liye fail hota hai.
- **2 prefix values ke saath map 2 counters ban jaata hai.** Barabar pairs ginna `z(z − 1) / 2 + o(o − 1) / 2` hai.
- **Range sawaalon ko range se pehle ka prefix chahiye.** `l..r` ke liye prefixes `p[l..r + 1]` hain, `r − l + 2` wale.
- **Ek built-in check.** Pass plus fail hamesha stretches ki ginti hai.
- **Yahi idea even jod wale stretches ginta hai.** Jod ki parity values ki parities ka XOR hai, to even-sum stretches isi tarah gine jaate hain.

Humne kaise test kiya:

- Brute force ne 300 wagons tak ke har chhote test ko check kiya.
- Codes 1 aur 1 (Sample 3) aur sirf 1 aur 3 se bane codes jod ka popcount pakadte hain.
- 1 wagon ke inspections aur beech se shuru hone wale inspections gayab `p[l]` pakadte hain.
- Poore inspect kiye gaye 2 · 10^5 zero codes `20000100000 0` dete hain aur 32-bit products todte hain.
- Saare odd ya saare even popcounts wale codes wo cases check karte hain jahan lambaai sab tay karti hai, ya kuch fail nahi hota.
- Lambe inspections ke saath 2 · 10^5 wagons per-stretch walk ka time khatam kar dete hain.

Aam galtiyan:

- XOR ki jagah codes jodna, ya prefix sums.
- `p[l..r + 1]` ki jagah `p[l + 1..r + 1]` use karna.
- Khaali prefix `p[0] = 0` bhoolna, to `cz[1]` 0 hai.
- Counts ko 32-bit `int` me guna karna.
- Har pair ke liye poore XOR ka popcount ginna, jo sahi hai par dheema.

Is chapter ki related problems: `range-xor-of-readings` (range XOR queries ke liye prefix XOR), `xor-pair-sum-total` (saare pairs par per-bit ginti) aur `or-sum-of-stretches` (runs ke zariye har bit par stretches ginna).

Interview follow-ups:

- **Agar stretch tab pass ho jab popcount 3 ka multiple ho to?** Parity ab cheezon ko 1 bit tak nahi ghataati, kyunki dono codes me 1 wala bit ginti se 2 ghatata hai, jo ginti mod 3 badal deta hai. Har stretch ka asli XOR chahiye hoga, to ye bahut mushkil ho jaata hai.
- **Agar inspections ke beech codes badlein to?** Prefix parities ko Fenwick tree me rakho: kisi code ki parity badalne se saare baad ke prefixes palat jaate hain, aur range me zeros range-flip structure, jaise lazy flips wala segment tree, se gine ja sakte hain.
- **Agar sawaal wo stretch ho jiske XOR me sabse zyada 1 bits hain to?** Parity ab madad nahi karti; ye maximum-XOR problem hai, prefix XORs ke binary trie se hal, ek aage ke stage me.
- **Agar theek lambaai `k` ke pass hone wale stretches ki ginti chahiye to?** Stretch `x..x + k − 1` tab pass hota hai jab `p[x] = p[x + k]`; doori `k` par barabar values wali positions `x` gino, un positions par prefix count ke saath.
- **Agar codes 64-bit hon to?** Popcount call ke alawa kuch nahi badalta: `__builtin_popcountll` ya `Long.bitCount`.

**Revision card:** `parity(popcount(x ^ y)) = parity(x) ^ parity(y)`; bits → `p[0] = 0` ke saath prefix parities; stretch `x..y` pass hota hai jab `p[x] = p[y + 1]`; `l..r` ke liye `p[l..r + 1]` use karo: `z` zeros, `o` ones, pass `z(z − 1) / 2 + o(o − 1) / 2`, fail `z · o`; zeros ka prefix count; `O(n + q)`; 64-bit.

**Jab sawaal sirf kisi ginti ki parity poochhe, to poochho ki parities kaise judti hain: XOR ke liye wo XOR se judti hain, aur poori value 1 bit me simat jaati hai.**
