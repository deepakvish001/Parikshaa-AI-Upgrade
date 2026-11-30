## Samasya

**Kavya ek number `n` bolti hai. Chintu use baar baar uske aadhe se badalta hai, neeche round karke, jab tak wo 1 na ho jaaye. Har `n` ke liye print karo ki wo kitni baar badalta hai.**

```
Input:
4
1
13
64
1000

Output:
0
3
6
9
```

13 pehle 6 banta hai, phir 3, phir 1: yaani 3 badlaav. 64 saaf saaf 6 baar aadha hota hai. 1000 ko 9 kadam lagte hain.

## Samasya samjho

Turant hal par mat koodo. Pehle statement dheere padho aur sawaal poochho; isse chhoti galti ka mauka kam hota hai.

> **Note:** Interview me code likhne se pehle input ke baare me poochho. Yahan do sawaal zaroori hain: "n kitna bada ho sakta hai?" aur "odd numbers ke liye neeche round ka matlab kya hai?"

Statement ko tod kar dekho:

- **Aadha, neeche round karke.** 13 ban jaata hai 6, na 6.5 na 7. Ye seedha integer division hai: C++ aur Java me `n / 2`, Python me `n // 2`.
- **Jab tak 1 na ho jaaye.** Hum 1 par rukte hain, 0 par nahi. 1 se 0 wala kadam kabhi nahi hota.
- **Agar `n` 1 hai, to kuch nahi hota.** Jawab 0 hai.
- **Har `n` ka jawab.** Kul `t` sawaal hain, har line me ek jawab.

Hal pata nahi, par dhaancha pata hai:

```
halvings(n) -> how many times n is halved before it is 1
```

### Input ke sawaal

- Sabse chhota `n` kya hai? **1.** Jawab 0 hai.
- `n` kitna bada ho sakta hai? **10^18 tak.** Ye 32-bit `int` me nahi aata (zyada se zyada 2147483647). Ye 64-bit `long long` (C++) ya `long` (Java) me aata hai, jo lagbhag 9.2 · 10^18 tak jaate hain.
- Kitne sawaal? **1 se 100.**

### Output ke sawaal

- Jawab kitna bada ho sakta hai? Har halving number ko kam se kam 2 guna chhota karti hai. 2^60 lagbhag 1.15 · 10^18 hai, jo 10^18 se upar hai. To jawab **zyada se zyada 59** hai. Ek chhota sa number, jabki `n` bahut bada hai.

Ab input, output aur khatra pata hai: `n` bada hai. Chalo hal dhoondhte hain.

## Hal tak pahuncho

Chalo kuch examples haath se karte hain.

**Example 1:** `n = 1` → 0.

**Kyun ye example?** Ye sabse chhota input hai. Jo loop "n 0 hone tak" chalta hai wo yahan 1 deta hai, jo galat hai.

**Example 2:** `n = 8` → 8 → 4 → 2 → 1. Yaani 3 badlaav.

**Kyun ye example?** 8 = 2^3 hai, aur jawab theek 3 hai. Power of two ke liye jawab wahi power hai.

**Example 3:** `n = 13` → 13 → 6 → 3 → 1. Phir se 3 badlaav.

**Kyun ye example?** 13 power of two nahi hai. Ye 8 = 2^3 aur 16 = 2^4 ke beech hai, aur iska jawab 8 jaisa hi hai. Neeche round karna har kadam par extra hissa phenk deta hai.

**Example 4:** `n = 15` → 15 → 7 → 3 → 1. Abhi bhi 3. Aur `n = 16` → 16 → 8 → 4 → 2 → 1 matlab 4.

**Kyun ye example?** Ye theek dikhata hai ki jawab kahan badalta hai: 8 se 15 tak har `n` ke liye 3 rehta hai, aur 16 par 4 ho jaata hai.

Observations:

- Jawab sabse bada `k` hai jiske liye **2^k ≤ n**.
- Yahi base-2 logarithm ki definition hai, neeche round karke: **floor(log2 n)**. To "n ka log2" ka asli matlab hai "1 tak pahunchne se pehle n ko kitni baar aadha kar sakte ho".
- Isi liye jo algorithm har kadam par apna kaam aadha karta hai (binary search sabse mashhoor hai) wo lagbhag log2 n kadam leta hai. n = 10^18 ke liye ye sirf 59 kadam hain.

Jawab sabse bada `k` kyun hai jiske liye 2^k ≤ n? Maan lo 2^k ≤ n < 2^(k+1). 1 halving ke baad 2^(k−1) ≤ n < 2^k, kyunki us range ke number ko neeche round karke aadha karo to wo aadhi range ke andar hi rehta hai. `k` halvings ke baad 1 ≤ n < 2, yaani `n` theek 1 hai. Isme `k` kadam lage.

### Brute force

Jab tak number 1 se bada hai, aadha karo aur gino:

```
steps = 0
while n > 1:
    n = n / 2        (integer division)
    steps = steps + 1
print steps
```

Har sawaal me zyada se zyada 59 kadam. 100 sawaal me 6,000 se kam division: computer ke liye kuch bhi nahi. `n` ke liye 64-bit type lo.

Ek lalchane wala shortcut hai library ka logarithm. C++ me tum `(int)log2((double)n)` likh sakte ho. Sahi lagta hai aur chhote tests pass karta hai. **Lekin ye galat jawab deta hai!** `n = 2^50 − 1 = 1125899906842623` lo. log2 ki asli value 49.9999999999999987... hai, 50 se zara sa neeche. `double` ye zara sa fark nahi rakh sakta; sabse paas wala `double` theek 50.0 hai. Phir cast 50 deta hai, jabki sahi jawab 49 hai. Yahi `k` 49 se upar har `n = 2^k − 1` ke saath hota hai. Java ka `Math.log(n) / Math.log(2)` me bhi yahi dikkat hai, upar se uski apni rounding galtiyan bhi.

> **Note:** `double` lagbhag 15 se 16 sahi digit rakhta hai. Jab sahi jawab ek bahut chhote fark par tika ho, jaise 49.9999999999999987 aur 50, to `double` galat taraf gir sakta hai. Jab jawab exact chahiye, integers se gino.

### Optimal

Loop pehle se kaafi tez hai. Ek kadam me integer log ke liye `n` ke bits use karo. Jawab `n` ke sabse oonche 1 bit ki position hai (0 se ginte hue). 64-bit value ke liye:

- C++: `63 - __builtin_clzll(n)`. `clz` ka matlab "count leading zeros". Chhoti `int` value ke liye GCC me `__lg(n)` bhi hai; `long long` ke liye `clzll` wala roop lo.
- Java: `63 - Long.numberOfLeadingZeros(n)`.

Dono sirf integer kaam hain, isliye koi rounding nahi. Dono ko `n ≥ 1` chahiye: `n = 0` ka koi sabse ooncha bit nahi hota. Reference code loop use karta hai kyunki dry run me use samajhna aasan hai.

## Code likho

Agar examples aur pseudocode saaf hain, to ye hissa aasan hai. Pehle sanity checks:

- Kya `n` **64-bit** type (`long long`, `long`) me padha gaya? Java me kya ye `Long.parseLong` hai, `Integer.parseInt` nahi? JavaScript me kya ye `BigInt` hai, kyunki 10^18 2^53 se upar hai?
- Kya loop **1** par rukta hai (`n > 1`), 0 par nahi?
- Kya division integer division hai, kahin koi `double` nahi?
- Kya har sawaal ki ek output line hai?

[[code-tabs]]

> **Note:** Java me `Integer.parseInt("2147483648")` ek `NumberFormatException` phenkta hai aur program crash ho jaata hai. Bada value `int` me padhna runtime error hai, sirf galat number nahi.

## Jaancho aur seekho

Chalo code ko do sawaalon, `n = 1` aur `n = 13`, par chalate hain aur `n` aur `steps` dekhte hain.

[[visual:halving-dry-run]]

**Time complexity (samay):** loop se har sawaal O(log n), leading-zeros trick se O(1); kul zyada se zyada 59 · 100 kadam.

**Space complexity:** output ke alawa O(1).

Dilchasp observations:

- **Aadha karna double karne ka ulta hai.** 1 ko `k` din double karo to 2^k milta hai. 2^k ko `k` kadam aadha karo to wapas 1 milta hai.
- **Logarithm bahut dheere badhta hai.** 10^3 ko lagbhag 10 halvings chahiye, 10^9 ko lagbhag 30, 10^18 ko lagbhag 60. Har 3 digit lagbhag 10 kadam jodte hain.
- **Exact jawab ko integer auzaar chahiye.** `double` "lagbhag kitne" ke liye theek hai, "theek kitne" ke liye nahi.

Aam galtiyan:

- `n` 0 hone tak loop chalana (har jawab 1 zyada).
- `n` ko 32-bit `int` me padhna.
- `double` par `log2` lekar cast par bharosa karna.

Is chapter ke related sawaal: `rumour-doubling` (wahi powers of two, kaat ke nahi, bana ke) aur `knockout-rounds` (ek tournament jo har round me players aadhe karta hai).

Interview follow-ups:

- Agar har baar number 2 ki jagah 3 hisson me kate? Tab 3 se neeche aane tak 3 se divide karo aur gino; jawab floor(log3 n) hai. Loop waise hi chalta hai, `n / 3` ke saath.
- Agar neeche ki jagah upar round karein, to 13 ban jaaye 7? Tab jawab sabse chhota `k` hai jiske liye 2^k ≥ n, yaani ceil(log2 n). 13 ke liye ye 4 hai: 13 → 7 → 4 → 2 → 1.

**Revision card:** jawab floor(log2 n) hai, n ≤ 10^18 ke liye zyada se zyada 59; `n > 1` tak loop chalao ya leading-zeros count lo; exact jawab ke liye `double` par `log2` par kabhi bharosa mat karo.

**Logarithm bas halvings ki ginti hai, aur ginti integers se sabse achhi hoti hai.**
