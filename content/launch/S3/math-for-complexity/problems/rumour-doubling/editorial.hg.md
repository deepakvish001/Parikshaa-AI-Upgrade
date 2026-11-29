## Samasya

**Shanti Nagar me day 0 par sirf 1 insaan ek afwaah jaanta hai. Har din, jo bhi afwaah jaanta hai wo theek 1 naye insaan ko batata hai, isliye jaanne walon ki ginti double ho jaati hai. Har diye gaye din `k` ke liye batao kitne log afwaah jaante hain.**

```
Input:
3
0
5
40

Output:
1
32
1099511627776
```

Day 0 par 1 insaan. Day 5 par 1 · 2 · 2 · 2 · 2 · 2 = 2^5 = 32. Day 40 par 2^40 = 1099511627776, ek 13 digit ka number.

## Samasya samjho

Turant hal par mat koodo. Pehle statement dheere padho aur sawaal poochho; isse chhoti galti ka mauka kam hota hai.

> **Note:** Interview me code likhne se pehle input ke baare me poochho. "k kitna bada ho sakta hai?" yahi sawaal is poori samasya ka faisla karta hai.

Statement ko tod kar dekho:

- **Day 0 par 1 insaan.** Matlab day `k` par ginti "k log" nahi hai, aur "2k log" bhi nahi.
- **Har insaan theek 1 naye insaan ko batata hai.** Matlab har din ginti 2 se guna hoti hai.
- **Har `k` ka jawab.** Kul `t` sawaal hain, har line me ek jawab.

Hal pata nahi, par dhaancha pata hai:

```
answer(k) -> number of people on day k
```

### Input ke sawaal

- Kya `k` 0 ho sakta hai? **Haan.** Jawab 1 hai.
- `k` kitna bada ho sakta hai? **62 tak.**
- Kitne sawaal? **1 se 100.**
- Kya `k` negative ho sakta hai? **Nahi.**

### Output ke sawaal

- Sabse bada jawab kitna? **2^62 = 4611686018427387904**, jisme 19 digit hain.
- Kya ye 32-bit `int` me aata hai? **Nahi.** `int` me zyada se zyada 2^31 − 1 = 2147483647 aata hai.
- Kya ye 64-bit `long long` (C++) ya `long` (Java) me aata hai? **Haan.** Unme 2^63 − 1 tak aata hai.

Ab input, output aur ek khatra (size) pata hai. Chalo hal dhoondhte hain.

## Hal tak pahuncho

Chalo kuch examples haath se karte hain.

**Example 1:** `k = 0` → 1.

**Kyun ye example?** Ye sabse chhota din hai. Jo program ginti 0 ya 2 se shuru kare, wo yahin fail hota hai.

**Example 2:** `k = 3` → 1 → 2 → 4 → 8.

**Kyun ye example?** Itna chhota hai ki haath se jaanch sako, aur pattern dikhata hai: day `k` par 2^k log.

**Example 3:** `k = 31` → 2147483648.

**Kyun ye example?** Ye pehla din hai jiska jawab 32-bit `int` me nahi aata. Zyadatar galat program yahin toot-te hain.

**Example 4:** `k = 62` → 4611686018427387904.

**Kyun ye example?** Ye sabse bada input hai. Isse pata chalta hai ki hamara type sach me 64-bit hai.

Walk ke liye `k = 5` chunte hain. Chhota hai, par phir bhi 5 baar double hota hai.

Day 0 se shuru karke chalo:

- Day 0: count = 1.
- Day 1: count = 1 · 2 = 2.
- Day 2: count = 2 · 2 = 4.
- Day 3: count = 4 · 2 = 8.
- Day 4: count = 8 · 2 = 16.
- Day 5: count = 16 · 2 = 32. Jawab 32.

Observations:

- Day `k` par ginti **2^k** hai.
- 2^10 = 1024, jo lagbhag 10^3 hai. To 2^40 lagbhag 10^12 aur 2^60 lagbhag 10^18. Power of two ka size andaaza lagane ka ye sabse tez tareeka hai.
- Jawab bahut tez badhta hai, par `k` chhota hai (zyada se zyada 62). To `k` kadam ka loop bhi sasta hai.

### Brute force

`k` baar 2 se guna karo, ek 64-bit variable me:

```
count = 1
repeat k times:
    count = count * 2
print count
```

Har sawaal me zyada se zyada 62 kadam. 100 sawaal me 6,200 guna: computer ke liye kuch bhi nahi.

Ek lalchane wala galat raasta hai C++ ya Java me shift `1 << k`. Yahan `1` ek `int` hai, isliye shift 32 bit me hota hai. **Lekin ye galat jawab deta hai!** `k = 31` par negative number aata hai, aur bade `k` par kachra. Ilaaj: `1` ko 64-bit banao: C++ me `1LL << k`, Java me `1L << k`.

> **Note:** `1 << k` ka type `1` ka type hai, us variable ka nahi jisme tum use rakhte ho. `long long x = 1 << 40;` bhi galat hai.

### Optimal

Loop pehle se kaafi tez hai, par kitaabi jawab shift hai: `1LL << k` (C++) ya `1L << k` (Java) ek kadam me 2^k deta hai, `0 ≤ k ≤ 62` ke liye. Dono sahi hain. Reference code loop use karta hai kyunki dry run me use samajhna aasan hai.

## Code likho

Agar examples aur pseudocode saaf hain, to ye hissa aasan hai. Pehle sanity checks:

- Kya count **1** se shuru hua, 0 se nahi?
- Kya variable **64-bit** hai (`long long`, `long`)? JavaScript me kya ye `BigInt` hai, kyunki 2^62 > 2^53?
- Kya loop theek `k` baar chalta hai (`day < k`, `day <= k` nahi)?
- Kya har sawaal ki ek output line hai?

[[code-tabs]]

> **Note:** Dekho code kitna chhota hai. Asli kaam ye poochhna tha: "jawab kitna bada ho sakta hai?"

## Jaancho aur seekho

Chalo code ko do sawaalon, `k = 0` aur `k = 5`, par chalate hain aur count dekhte hain.

[[visual:rumour-dry-run]]

**Time complexity (samay):** loop se har sawaal O(k), shift se O(1); kul zyada se zyada 62 · 100 kadam.

**Space complexity:** output ke alawa O(1).

Dilchasp observations:

- **Har 10 kadam par power of two lagbhag 1000 guna badhta hai.** 2^10 ≈ 10^3, 2^20 ≈ 10^6, 2^30 ≈ 10^9.
- **Kadam bahut kam the, par numbers bahut bade.** Kam kaam ka matlab chhote numbers nahi; dono jaancho.
- **Literal ka type matter karta hai.** `1` ek `int` hai; `1LL` aur `1L` 64-bit hain.
- **Double karna aur aadha karna ek doosre ka aaina hain.** 1 se shuru karke double karte hue n tak lagbhag log₂ n kadam me pahunchte ho; n ko aadha karte hue 1 tak bhi utne hi kadam. Is chapter ke agle sawaal yahi use karte hain.

Aam galtiyan:

- Count 0 se shuru karna (har jawab 0 ho jaata hai).
- Jawab `int` me rakhna.
- `1 << k` likh kar use `long long` me rakhna.

Is chapter ke related sawaal: `halving-steps` (ulta sawaal: kitni baar aadha karein ki number 1 tak aa jaaye) aur `jar-of-doubling-coins` (powers of two ka jod).

Interview follow-ups:

- Agar `k` 100 tak ho? Tab 2^100 64 bit me nahi aata; big-integer type lo ya kisi number ke modulo me kaam karo.
- Agar har insaan 2 naye logon ko bataye? Tab ginti har din teen guna: 3^k.

**Revision card:** day `k` par 2^k log; 2^10 ≈ 10^3; `1LL << k` / `1L << k` use karo, 30 ke baad kabhi `1 << k` nahi.

**Contest ka har bada number ek sawaal se shuru hota hai: isse kaunsa type sambhalega?**
