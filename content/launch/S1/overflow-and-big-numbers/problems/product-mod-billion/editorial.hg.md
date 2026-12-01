## Samasya

**Ek bank har cheque par ek check code chhaapta hai: `(a × b) % m`, jahan `a`, `b` aur `m` har ek 10^9 tak hain. Code chhapo. Product 10^18 tak ja sakta hai, isliye use 64-bit box me banana hai, aur JavaScript me `BigInt` ke roop me.**

```text
Input:  999999999 999999999 1000000000
Output: 1
```

Jawab chhota hai, hamesha `m` se neeche. Beech ka product bahut bada hai. Wahi fark poori seekh hai.

## Samasya samjho

Type chunne se pehle wo sabse badi value dhoondho jo program banata hai.

**Input.** Ek line me 3 poore numbers: `a`, `b` aur `m`. Starter ne inhe pehle hi `long long` (C, C++), `long` (Java) ya `BigInt` (JavaScript) me padh liya hai.

- `a` aur `b` har ek zyada se zyada 10^9 hain. Har ek `int` me fit hota hai.
- `m` kam se kam 1 hai, isliye kabhi 0 se division nahi hota.
- `a × b` zyada se zyada 10^9 × 10^9 = 10^18 hai. `int` ki limit lagbhag 2.1·10^9 hai. `long long` / `long` ki limit lagbhag 9.2·10^18 hai. To product ko 64 bits chahiye, aur 64 bits kaafi hain.
- Kya `a` ya `b` 0 ho sakta hai? **Haan.** Tab product 0 hai aur code 0 hai.

**Output.** Ek line me 0 se `m − 1` tak ka ek poora number.

**Process.** Ek multiply, ek remainder.

> **Note:** `%` division ke baad bacha hua remainder deta hai. `408 % 100` 8 hai, kyunki 408 = 4 × 100 + 8. Jab `m` 10^9 hai, to remainder bas product ke aakhri 9 digits hain.

`% m` hume bade product se kyun nahi bacha sakta? Kyunki computer left se right kaam karta hai. `a * b % m` me wo pehle `a * b` banata hai, aur uske baad hi remainder leta hai. Agar `a * b` pehle hi `int` me wrap ho gaya, to toote number ka remainder bhi toota hua hai.

Ek aur jaal hai, JavaScript me. `Number` sirf 2^53 − 1, lagbhag 9·10^15, tak exact hai. Uske aage wo lagbhag 16 digits hi rakhta hai aur baaki round kar deta hai. 10^18 me 19 digits hain. Isliye JavaScript me product `BigInt` hona chahiye.

## Hal tak pahuncho

Chalo kuch inputs haath se try karte hain. Har ek ke liye product poora likho, phir remainder lo.

**Udaharan 1:** `12 34 100` → `8`

Kyun ye example? Ye pehla sample hai. 12 × 34 = 408, aur 408 % 100 = 8. Chhote numbers: ye sirf steps jaanchta hai.

**Udaharan 2:** `999999999 999999999 1000000000` → `1`

Kyun ye example? Ye doosra sample hai. Product 999999998000000001 hai. Iske aakhri 9 digits 000000001 hain, isliye code 1 hai. `int` me product wrap hota hai aur Java 808348673 chhaapta hai. JavaScript ka `Number` product ko 999999998000000000 par round karta hai aur 0 chhaapta hai.

**Udaharan 3:** `65536 65536 999999999` → `294967300`

Kyun ye example? 65536 × 65536 = 2^32 = 4294967296. 32-bit `int` me ye bilkul 0 hai, isliye `int` program 0 chhaapta hai. Asli code 4294967296 − 4 × 999999999 = 294967300 hai.

**Udaharan 4:** `46340 46340 1000000000` → `147395600`

Kyun ye example? Product 2147395600 wo sabse bada square hai jo ab bhi `int` me fit hota hai. `int` program ise sahi kar leta hai. Ye dikhata hai ki kinara kahan hai.

**Observations.**

- Output hamesha `m` se chhota hai, isliye wo `int` me fit hota hai. Sirf beech wala step bada hai.
- `m = 1` par har remainder 0 hai.
- Statement me order `(a × b) % m` hai: multiply, phir remainder. Chhote box me kiya gaya `a × (b % m)` nahi.

### Brute force

Kya hum bina kabhi bada number banaye code nikaal sakte hain? Haan: `a × b` ko additions se banao, aur har ek ke baad `% m` lo. Doubling madad karti hai: `b` ko binary me dekho, ek digit ek baar me.

```text
result ← 0
x ← a % m
y ← b
WHILE y > 0:
    IF y is odd: result ← (result + x) % m
    x ← (x + x) % m
    y ← y / 2
PRINT result
```

Yahan har value 2 × m se neeche rehti hai, isliye use kabhi 64 bits nahi chahiye. Ye achha checker hai, aur ye trick mashhoor hai. Par isme loops chahiye, jo course me baad me aate hain, aur ye ek multiply se kahin lamba hai. 64-bit box ke saath hume iski zaroorat nahi.

### Optimal

Product aise box me banao jo 10^18 rakh sake:

```text
READ a, b, m          (already in long long / long / BigInt)
product ← a × b       (up to 10^18: fits in 64 bits)
code ← product % m
PRINT code
```

**Ek galat mod.** "Har number `int` me fit hota hai, to main `int` me padhunga." Java me: `int a = in.nextInt();` aur phir `a * b % m`. Doosre sample par product wrap hota hai aur program 1 ki jagah 808348673 chhaapta hai. Java koi chetavni nahi deta.

**Ek aur galat mod.** "Maine seekha ki `(a × b) % m` barabar hai `((a % m) × b) % m` ke, to main pehle `a % m` lunga aur `int` rakhunga." Ye niyam maths me sach hai. Par ye sirf tab madad karta hai jab `m` chhota ho. Yahan `m` 999999999 ho sakta hai, aur `a % m` 999999998 ho sakta hai. `b` se guna karke wo phir lagbhag 10^18 hai, aur `int` wrap ho jaata hai. Trick product ko chhota nahi banati; sirf bada box banata hai.

> **Note:** JavaScript me saade `Number` me bada product koi error nahi deta. Wo chupchaap sabse paas ki value par round ho jaata hai jo wo rakh sakta hai. Jab bhi value 2^53 − 1, lagbhag 9·10^15, paar kar sake, `BigInt` use karo, aur use `.toString()` se chhapo.

## Code likho

Code me kaam ki 2 lines hain. Submit se pehle ye check karo:

- Kya `product` `long long` (C, C++) ya `long` (Java) hai, `int` nahi?
- JavaScript me kya 3 values `BigInt` hain? Ek hi `*` me `BigInt` aur `Number` milana error hai.
- C me kya main `%lld` se chhaapta hoon?
- Kya main pehle multiply karta hoon aur phir `% m` leta hoon?
- Kya maine sirf number chhapa?
- Kya maine `65536 65536 999999999` aur `999999999 999999999 1000000000` test kiye?

[[code-tabs]]

## Jaancho aur seekho

Chalo code ko sample `12 34 100` par dry-run karte hain.

[[visual:cheque-code-dry-run]]

| Step | a | b | m | product | code |
|---|---|---|---|---|---|
| read | 12 | 34 | 100 | – | – |
| product | 12 | 34 | 100 | 408 | – |
| mod | 12 | 34 | 100 | 408 | 8 |
| print | 12 | 34 | 100 | 408 | 8 |

Ab yahi kaagaz par `65536 65536 999999999` ke saath karo. 64-bit box me product wali row 4294967296 dikhati hai aur code wali row 294967300. `int` box me product wali row 0 dikhati, aur code wali row bhi 0. Wahi ek row bug hai.

**Time complexity (samay) kya hai?** O(1). Ek multiply aur ek remainder.

**Space complexity kya hai?** O(1): 5 boxes.

**Dilchasp observations.**

- 10^18 64 bits me safe hai, par bas thoda sa: limit lagbhag 9.2·10^18 hai. Agar `a` aur `b` 4·10^9 tak ja sakte, to `long long` bhi kaafi nahi hota.
- Yahi pattern, "10^9 se neeche ke 2 numbers multiply karo aur remainder lo", kai contest problems me hai. Ek aam key 1000000007 hai. Aise 2 remainders ka product hamesha `long long` me fit hota hai.
- `% m` jawab ko chhota banata hai. Beech ke step ko chhota nahi banata.

**Aam galtiyan.**

- `int` product, ya `int` inputs ke saath `long long product = a * b;`.
- Pehle `a % m` lena aur sochna ki ab product safe hai.
- JavaScript me saada `Number`.
- C me `%lld` ki jagah `%d`.

> **Note:** Overflow rokne ke liye kisi maths trick par bharosa karne se pehle usme sabse badi allowed values daalo. Agar koi beech ki value ab bhi limit paar kar sakti hai, to trick aapko nahi bachati.

**Related problems.** `bulk-order-bill` me bhi ek beech ki value, `bill × d`, jawab se badi hai. `chessboard-squares-big` 3 numbers multiply karta hai aur use division sahi jagah chahiye.

**Interview follow-up.** Agar `a`, `b` aur `m` har ek 10^18 tak ho sakte? Tab `a × b` 10^36 tak ja sakta hai, aur koi 64-bit type use nahi rakhta. 2 jawab aam hain. GCC wale C++ me product ke liye 128-bit type `__int128` use kar sakte ho. Ya brute force wala doubling tareeka use kar sakte ho, jo kabhi 2 × m se badi value nahi banata, isliye jab tak `m` lagbhag 4.6·10^18 se neeche hai, wo 64 bits me fit hota hai.

**Remainder chhota hai, par product nahi: `% m` lene se pehle `a × b` ko 64-bit box me banao (JavaScript me `BigInt`).**
