## Samasya

**`q` jode `l r` diye hain, `1 ≤ l ≤ r ≤ 10^18` ke saath. Har jode ke liye `l` se `r` tak ke saare whole numbers ka XOR print karo: `l ^ (l + 1) ^ ... ^ r`.**

```
Input:
4
1 4
4 7
5 5
2 6

Output:
4
0
5
6
```

`1 ^ 2 ^ 3 ^ 4`: `1 ^ 2 = 3`, `3 ^ 3 = 0`, `0 ^ 4 = 4`. `4 ^ 5 ^ 6 ^ 7`: `4 ^ 5 = 1`, `1 ^ 6 = 7`, `7 ^ 7 = 0`. 1 number ki range, 5, bas 5 hai. Aur `2 ^ 3 ^ 4 ^ 5 ^ 6 = 6`.

## Samasya samjho

Ye 1 line ka loop lagta hai, aur chhote numbers ke liye hai bhi. Poori problem limit me hai: **`r` `10^18` tak ho sakta hai**. Ek range me arab arab numbers ho sakte hain. Koi loop us par nahi chal sakta. To asli sawaal ye hai: **kya hum `1 .. n` ka XOR numbers ko ek ek dekhe bina jaan sakte hain?**

Yaad karo XOR kya karta hai. Bits right se 0 se number hote hain. `x ^ y` ka bit `b` theek tab 1 hai jab `x` ka bit `b` aur `y` ka bit `b` alag hon. Lambe XOR ke liye **result ka bit `b` theek tab 1 hai jab inputs me se odd ginti me bit `b` set ho.** XOR ko order se farak nahi padta, `x ^ x = 0`, aur `x ^ 0 = x`.

2 chhote facts poora solution utha lenge.

- **XOR se undo.** Agar hum `F = 1 ^ 2 ^ ... ^ r` aur `G = 1 ^ 2 ^ ... ^ (l - 1)` jaante hain, to `F ^ G` common hissa `1 .. l - 1` cancel karta hai (unme se har number do baar aata hai) aur theek `l ^ ... ^ r` chhodta hai. Ye `range-xor-of-readings` wali prefix trick hai, par ab "array" khud numbers hain.
- **Lambai 4 ka pattern.** `0 .. n` ka XOR sirf `n mod 4` par tika hai, jaise hum abhi dhoondhenge.

Wo details jin par output tika hai:

- **Dono sire shaamil hain.** `l` aur `r` dono XOR me hain, aur `l = r` 1 number ki range hai.
- **`l` 1 ho sakta hai.** Tab `l - 1 = 0`, aur "0 tak ke numbers" ka XOR 0 hai. Hum `f(0) = 0` maanenge aur koi special case nahi chahiye.
- **Numbers bahut bade hain.** `10^18` ko 64-bit integer chahiye: C++ me `long long`, Java me `long`. Ye 32-bit `int` me nahi aata, jiski limit lagbhag `2.1 · 10^9` hai. JavaScript me plain numbers sirf `2^53`, lagbhag `9 · 10^15`, tak exact hain, to humein `BigInt` chahiye.
- **Jawab fit hota hai.** `10^18` `2^60` se neeche hai, to input ke har number me bits sirf positions 0 se 59 par hain. XOR kabhi upar wala bit nahi banata, to har jawab `2^60` se neeche hai aur signed 64-bit me aaraam se aata hai.

Solution ka dhaancha:

```
f(n) = XOR of 0..n from n mod 4 -> for each pair: answer = f(r) ^ f(l - 1)
```

> **Note:** Jab limit `10^18` jitni badi ho, to jawab range par loop se nahi aa sakta. Formula ya pattern dhoondho, aur har jagah 64-bit integers use karo, `l - 1` ke liye bhi.

### Input ke baare me sawaal

- Kitne jode? **1 se 2 · 10^4 tak.**
- `l` aur `r` kitne bade? **1 se 10^18 tak,** `l ≤ r` ke saath.
- Kya `l` `r` ke barabar ho sakta hai? **Haan,** aur tab jawab khud `l` hai.

### Output ke baare me sawaal

- Kitni lines? **Theek `q`,** har line me 1 jawab.
- Kya jawab 0 ho sakta hai? **Haan,** jaise upar `4 7` me: 4 numbers poori tarah cancel hote hain.
- Jawab kitna bada ho sakta hai? **`2^60` se neeche,** to signed 64-bit integer me aata hai.

Ab task pata hai. Chalo solution dhoondhte hain.

## Hal tak pahuncho

Pehle kuch cases haath se nikaalte hain.

**Example 1:** jode `1 4`, `4 7`, `5 5`, `2 6` → `4`, `0`, `5`, `6`.

**Kyun ye example?** Ye haath se check karne layak chhota hai, isme 0 jawab hai, 1 number ki range hai, aur aise jode hain jinke sire `n mod 4` ki har value par girte hain. Jab hum apna formula test karenge, ye 4 jode table ki saari 4 rows chhoo lenge.

**Example 2:** jode `1 1000000000000000000`, `999999999999999999 1000000000000000000` aur `1000000000000000000 1000000000000000000` → `1000000000000000000`, `524287`, `1000000000000000000`.

**Kyun ye example?** Isme sabse bade numbers hain. Jo program numbers ko 32-bit `int` me rakhe wo yahan fail hota hai, aur jo range par loop chalaaye wo pehla joda kabhi khatam nahi karta. Doosra joda 2 padosi hain jinka XOR hairaani ki had tak chhota hai, `524287 = 2^19 - 1`, kyunki wo sirf apne neeche ke 19 bits me alag hain. Teesra bilkul top par 1 number ki range hai.

**Example 3:** jode `1 1`, `1 2`, `1 3`, `2 3` → `1`, `3`, `0`, `1`.

**Kyun ye example?** Sabse chhoti ranges, pattern ke pehle kadam. 1 se shuru hone wali ranges akele `f(r)` ko test karti hain, aur `2 3` cancel hona test karta hai.

Chalo index 0 se shuru karte hain aur `f(n) = 0 ^ 1 ^ ... ^ n` ki table haath se banate hain. 0 ko shaamil karne se kuch nahi badalta (`x ^ 0 = x`), aur pattern dekhna aasaan ho jaata hai.

```
n:     0  1  2  3  4  5  6  7  8  9 10 11 12
f(n):  0  1  3  0  4  1  7  0  8  1 11  0 12
```

Har value pichli value ka `n` ke saath XOR hai: `f(1) = 0 ^ 1 = 1`, `f(2) = 1 ^ 2 = 3`, `f(3) = 3 ^ 3 = 0`, `f(4) = 0 ^ 4 = 4`, `f(5) = 4 ^ 5 = 1`, aur aage.

Ab columns ko `n mod 4` se dekho:

- `n = 0, 4, 8, 12` (`n mod 4 = 0`): `f(n) = 0, 4, 8, 12`, yaani **`n`**.
- `n = 1, 5, 9` (`n mod 4 = 1`): `f(n) = 1, 1, 1`, yaani **1**.
- `n = 2, 6, 10` (`n mod 4 = 2`): `f(n) = 3, 7, 11`, yaani **`n + 1`**.
- `n = 3, 7, 11` (`n mod 4 = 3`): `f(n) = 0, 0, 0`, yaani **0**.

Table se nikla pattern tab tak andaaza hai jab tak prove na ho. Ye raha proof, aur chhota hai.

Koi bhi **even** number `2k` lo. Uska bit 0 = 0 hai, aur `2k + 1` wahi number hai bit 0 = 1 ke saath. To `2k ^ (2k + 1) = 1`: bit 0 ke alawa har bit same hai. Ab `0, 1, 2, 3, ...` ko jodiyon `(0, 1), (2, 3), (4, 5), ...` me baanto. **Har jodi ka XOR 1 hai.**

- Agar `n mod 4 = 3`, to numbers `0 .. n` `(n + 1) / 2` poori jodiyaan banate hain, aur `(n + 1) / 2` even hai (kyunki `n + 1` 4 ka multiple hai). Even ginti ke 1s ka XOR 0 hai. To **`f(n) = 0`**.
- Agar `n mod 4 = 0`, to `n - 1` ka `mod 4 = 3` hai, to `f(n - 1) = 0`, aur `f(n) = 0 ^ n = n`.
- Agar `n mod 4 = 1`, to numbers `0 .. n` `(n + 1) / 2` poori jodiyaan banate hain, aur wo ginti odd hai. Odd ginti ke 1s ka XOR 1 hai. To **`f(n) = 1`**.
- Agar `n mod 4 = 2`, to `f(n) = f(n - 1) ^ n = 1 ^ n`. `n` even hai, to `n` ka bit 0 0 hai, aur 1 ke saath XOR use bas set karta hai: `1 ^ n = n + 1`.

Isse har `n ≥ 0` ke liye saare 4 cases cover ho gaye.

Observations:

- **`f(n)` ko sirf `n mod 4` chahiye,** aur 2 cases me khud `n`. Ye O(1) hai, `n` kitna bhi bada ho.
- **`l r` ka jawab `f(r) ^ f(l - 1)` hai.** Numbers `0 .. l - 1` dono me hain aur cancel hote hain.
- **`f(0) = 0` se `l = 1` bhi** usi formula se chalta hai.
- **Har jodi `(2k, 2k + 1)` ka XOR 1 hai.** Ye pattern ka dil hai, aur akele bhi yaad rakhne layak hai.

### Brute force

Seedha tareeka ek loop hai:

```
ans = 0
for x = l to r:
    ans = ans ^ x
print ans
```

Ye sahi hai, aur chhoti ranges ke liye perfect hai. Par kitna slow hai? `r - l + 1` numbers ki range `r - l + 1` steps leti hai. `l = 1` aur `r = 10^18` ke liye ye `10^18` steps hain. Lagbhag 10^9 simple steps per second par ye `10^9` seconds hai, 30 saal se zyada, **1** jode ke liye, aur `2 · 10^4` tak jode hain. Brute force yahan bekaar hai; wo sirf upar wali table check karne ke kaam ka hai.

Tests ke liye jo checker use karte hain, `brute.py`, ek alag sahi tareeka hai jo `10^18` par bhi chalta hai: wo har bit `b` ke liye ginta hai ki `l` se `r` tak ke kitne numbers me bit `b` set hai, aur ginti odd hone par jawab ka bit `b` set karta hai. Bit `b` lambai `2^(b + 1)` ke cycle me dohraata hai, aadhe zeros aur aadhe ones, to ginti ek chhota formula hai. 2 alag ideas se same jawab milna ek mazboot check hai.

> **Note:** Agar brute force sabse bade tests par chal hi nahi sakta, to checker ek doosre idea se likho, usi formula se nahi. Aapas me sehmat 2 alag tareeke khud se check kiye gaye 1 tareeke se bahut zyada bharosemand hain.

### Optimal

2 tukde jodo:

```
f(n):  n mod 4 = 0 -> n
       n mod 4 = 1 -> 1
       n mod 4 = 2 -> n + 1
       n mod 4 = 3 -> 0
answer(l, r) = f(r) ^ f(l - 1)
```

Chalo Example 1 ko isse chalaate hain.

- `1 4`: `f(4)`: `4 mod 4 = 0`, to 4. `f(0)`: `0 mod 4 = 0`, to 0. Jawab `4 ^ 0 = 4`.
- `4 7`: `f(7)`: `7 mod 4 = 3`, to 0. `f(3)`: `3 mod 4 = 3`, to 0. Jawab `0 ^ 0 = 0`.
- `5 5`: `f(5)`: `5 mod 4 = 1`, to 1. `f(4) = 4`. Jawab `1 ^ 4 = 5`.
- `2 6`: `f(6)`: `6 mod 4 = 2`, to 7. `f(1)`: `1 mod 4 = 1`, to 1. Jawab `7 ^ 1 = 6`.

Saare 4 expected output se milte hain, aur inke beech `f` ki 8 calls table ki har row chhoo leti hain.

Ab Example 2, bada wala. `f(10^18)`: `10^18` 4 ka multiple hai (wo `...00` par khatam hota hai, aur 100 4 ka multiple hai), to `f(10^18) = 10^18`, aur `f(0) = 0`. Pehla jawab `10^18` hai. Doosre jode ke liye `l - 1 = 999999999999999998`, jiska `mod 4 = 2` hai (`98 mod 4 = 2`), to `f(l - 1) = 999999999999999999`. Jawab `10^18 ^ 999999999999999999` hai, jo 524287 hai. Loop ki jagah 2 table lookups aur 1 XOR.

**Ye sahi kyun hai?** Upar wala proof dikhata hai ki har `n ≥ 0` ke liye `f(n)` `0 .. n` ka XOR hai. `0 .. r` ka XOR, `0 .. l - 1` ke XOR ke saath XOR karne par, 0 se `l - 1` tak ka har number do baar rakhta hai, jo cancel hota hai, aur `l` se `r` tak ka har number ek baar. To ye `l ^ ... ^ r` ke barabar hai.

Ab lalchaane wale galat mod.

**Galat mod 1: table 1 jagah khiski hui.** Bahut log pattern ko "1, n + 1, 0, n" ki tarah seekhte hain kyunki wo table `n = 1` se shuru karte hain. Phir wo use `n mod 4` se dekhte hain, aur `n mod 4 = 0` ko "n" ki jagah "1" milta hai. `1 4` par ye `f(4) = 1` aur `f(0) = 1` deta hai, to 4 ki jagah `1 ^ 1 = 0`. **Par ye galat jawab deta hai!** Seekh: jo table `n mod 4` se dekhi jaaye, use `n mod 4 = 0, 1, 2, 3` ke isi order me likho. Bharosa karne se pehle `n = 0` aur `n = 4` par check karo.

**Galat mod 2: `f(r) ^ f(l)`.** Ye "2 sire" jaisa dikhta hai. Par `f(l)` me `l` pehle se hai, to `l` cancel ho jaata hai. `5 5` par ye 5 ki jagah `f(5) ^ f(5) = 0` deta hai. Prefix chapters wala test yahan bhi chalta hai: doosra term `l` se **theek pehle** rukna chahiye, to wo `f(l - 1)` hai.

**Galat mod 3: 32-bit numbers.** `10^18` `int` me nahi aata. Java me `Integer.parseInt("1000000000000000000")` exception phenkta hai aur program crash hota hai. C++ me `10^18` ko `int` me padhna fail hota hai, stream padhna band kar deti hai, aur har agla jawab galat hota hai. JavaScript me `Number("999999999999999999")` `1000000000000000000` ban jaata hai, kyunki wo sabse paas wale us number par round hota hai jo double rakh sakta hai. Seekh: 64 bits me padho aur compute karo, aur JavaScript me `BigInt` use karo.

**Galat mod 4: loop.** Ye sahi hai, to har chhota test pass karta hai, aur ise "dekhne ke liye" submit karna aasaan hai. Bade tests par ye kabhi khatam nahi hota. Seekh: `10^18` ki limit problem setter ka sandesh hai: formula hai.

**C++: table ek chhote function ki tarah, `long long` me.**

```cpp
long long xorUpto(long long n) {
    long long m = n % 4;
    if (m == 0) return n;
    if (m == 1) return 1;
    if (m == 2) return n + 1;
    return 0;
}

for (int k = 0; k < q; k++) {
    long long l, r;
    cin >> l >> r;
    long long ans = xorUpto(r) ^ xorUpto(l - 1);
    out += to_string(ans) + "\n";
}
```

`l - 1` `long long` me compute hota hai kyunki `l` `long long` hai. `n + 1` zyada se zyada `10^18 + 1` hai, 64-bit limit lagbhag `9.2 · 10^18` se bahut neeche.

**Java: wahi `long` ke saath.**

```java
static long xorUpto(long n) {
    long m = n % 4;
    if (m == 0) return n;
    if (m == 1) return 1;
    if (m == 2) return n + 1;
    return 0;
}

for (int k = 0; k < q; k++) {
    long l = in.nextLong(), r = in.nextLong();
    long ans = xorUpto(r) ^ xorUpto(l - 1);
    out.append(ans).append('\n');
}
```

`l` aur `r` ke liye `in.nextLong()` use karo, kabhi `in.nextInt()` nahi.

## Code likho

Pehle sanity checks:

- Kya table `n mod 4 = 0, 1, 2, 3` → `n, 1, n + 1, 0` se milti hai? `f(0) = 0`, `f(3) = 0` aur `f(4) = 4` check karo.
- Kya jawab `f(r) ^ f(l - 1)` hai, `f(r) ^ f(l)` nahi?
- Kya `l`, `r`, `l - 1` aur jawab sab 64-bit hain?
- JavaScript me kya numbers `BigInt` hain, `4n`, `1n` waghera ke saath?
- Kya output ek buffer me ikattha hota hai?

[[code-tabs]]

Saare 5 programs wahi 4 row ki table aur har jode par 1 XOR use karte hain. Python ke integers ki koi size limit nahi, to use kuch khaas nahi chahiye. C `long long` aur `%lld` use karta hai. JavaScript har number ko `BigInt(...)` se padhta hai, kyunki `10^18` `2^53` se aage hai, aur BigInt constants ko `4n`, `0n`, `1n`, `2n` likhta hai.

## Jaancho aur seekho

Chalo code ko Example 1 par chalaate hain aur dekhte hain ki har jode ko sirf 2 table lookups chahiye.

[[visual:xor-upto-dry-run]]

`f` ki 8 calls saari 4 rows dikhati hain: `f(4) = 4` aur `f(0) = 0` (row 0), `f(7) = 0` aur `f(3) = 0` (row 3), `f(5) = 1` aur `f(1) = 1` (row 1), `f(6) = 7` (row 2).

**Time complexity:** har jode par O(1), kul O(q). Har joda 2 table lookups aur 1 XOR hai, loop ke `10^18` tak steps ke mukable.

**Space complexity:** output ke alawa O(1).

Dilchasp observations:

- **`2k ^ (2k + 1) = 1`.** Even number se shuru hone wale padosi sirf bit 0 me alag hote hain.
- **`0 .. n` ka XOR period 4 ke saath dohraata hai:** `n, 1, n + 1, 0`.
- **Prefix XOR formulas ke liye bhi chalta hai, sirf arrays ke liye nahi.** `f(r) ^ f(l - 1)` wahi `px[r] ^ px[l - 1]` hai jahan `px` ek formula se milta hai.
- **`10^18` ke paas 2 padosiyon ka XOR chhota ho sakta hai.** `999999999999999999 ^ 10^18 = 524287`, kyunki carry ne sirf neeche ke bits badle.
- **Pattern par bharosa karne se pehle use prove karo.** Table ne rule sujhaaya; jodi wale argument ne use pakka kiya.

Humne kaise test kiya:

- Checker formula se `l .. r` me har bit ke ones ginta hai, ek doosra alag tareeka, aur usne har test check kiya.
- Jin jodon ke `l - 1` aur `r` `mod 4` values ke saare 16 combinations cover karte hain, wo khiski hui table pakadte hain.
- `l = r` wale jode `f(r) ^ f(l)` pakadte hain, jo unke liye 0 print karta hai.
- `10^18` tak ke numbers wale jode 32-bit numbers aur loop pakadte hain.
- `l = 1` wale jode `f(0) = 0` check karte hain.

Aam galtiyan:

- Table `n = 1` se likhna aur `n mod 4` se dekhna.
- `f(r) ^ f(l)` use karna.
- `l` ya `r` ko 32-bit `int` me rakhna, ya JavaScript me plain numbers use karna.
- Range par loop chalana.
- Bhoolna ki `n mod 4 = 2` ke liye `f(n)` `n + 1` hai, `n` nahi.

Is chapter ki related problems: `range-xor-of-readings` (wahi `f(r) ^ f(l - 1)` idea ek array par, prefix array ke saath), `xor-of-every-stretch` (ye tay karna ki kaunsi values bachti hain, ginkar ki wo kitni baar aati hain), aur `xor-pair-sum-total` (har bit ke ones aur zeros ginna, hamare checker ke peeche ka idea).

Interview follow-ups:

- **Agar `n` binary me 10^5 digits ke saath diya ho to `0 .. n` ka XOR kya hai?** Rule ko sirf aakhri 2 bits (`n mod 4` ke liye) aur khud number chahiye, to jawab string ki tarah print kar sakte ho: `n`, `1`, `n + 1` ya `0`. Even `n` ke liye `n + 1` bas aakhri bit palat deta hai.
- **Agar `l` se `r` tak ke even numbers ka XOR chahiye to?** Har even number `2x` hai, to `x` ki range par `2x` ka XOR `2 · (XOR of x)` hai: har number ko 1 left shift karne se XOR bhi 1 left shift hota hai.
- **Odd numbers ke XOR ka kya?** Har odd number `2x + 1` hai. `2x` hisse upar ki tarah XOR hote hain, aur bit 0 theek tab 1 hai jab odd numbers ki ginti odd ho.
- **Kya tum aisa `n` dhoondh sakte ho jiske liye `f(n) = k`?** Table ulti padho. Agar `k mod 4 = 0`, to `n = k` lo (row 0). Agar `k = 1`, to `n = 1` lo (row 1). Agar `k mod 4 = 3`, to `n = k - 1` lo, kyunki row 2 `n + 1` deti hai. Har doosra `k`, jaise 2 ya 5, kabhi `f` ki value nahi hota.

**Revision card:** `f(n) = 0 ^ ... ^ n` `n mod 4 = 0, 1, 2, 3` ke liye `n, 1, n + 1, 0` hai, kyunki har jodi `(2k, 2k + 1)` ka XOR 1 hai; jawab `f(r) ^ f(l - 1)` `f(0) = 0` ke saath; 64-bit, JavaScript me BigInt; har jode par O(1).

**Jab range chalne ke liye bahut badi ho, to pattern dhoondho, use prove karo, aur prefix cancel karo: 2 table lookups `10^18` steps ko harate hain.**
