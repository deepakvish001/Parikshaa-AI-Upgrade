## Samasya

**Har phone ke liye wo doosre phones gino jinke saath theek k apps common hain.**

```text
Input   Output
3 2 1   2 1 1
3 1 2
```

Poori list har single app list ke saath ek app share karti hai, aur dono single lists kuch share nahi karti.

## Samasya samjho

- Common apps dono numbers ke AND ke bits hain.
- Theek `k`, to zyada common apps wala phone match nahi.
- Barabar lists wale phones phir bhi alag phones hain.

> **Note:** Saare pairs milana namumkin hai, par alag sets sirf 2^18 hain.

## Hal tak pahuncho

### Example 1: k = 1 ke saath ek pair

Ek list lo jisme apps 0 aur 1 hain aur partner me bhi yahi do. Dono ke andar size 1 ke sets: 2. Size 2 ke sets: 1. `k = 1` par weights size 1 ke liye +1 aur size 2 ke liye -2 hain, to total 2 - 2 = 0. Pair do apps share karta hai aur sahi tarah ignore hota hai.

**Kyun ye example?** Isse dikhta hai ki signed weights zyada share karne wale pair ko kaise kaat dete hain.

### Brute force

Har pair check karo. 10^5 phones par ye das billion checks hain.

### Optimal

Superset sums har set `T` ke liye batate hain ki kitne phones me `T` hai. Ek phone ke liye, uski list ke `|T| = k` wale subsets par ye jodne se `s` common apps wala partner `C(s, k)` baar gina jaata hai. Binomial inversion ise theek karta hai: saare sizes par `(-1)^(|T|-k) · C(|T|, k)` weight se partner 1 deta hai agar `s = k`, warna 0. Weighted table par ek subset-sum pass saari lists ka jawab ek saath deta hai. Phone ki apni list me theek `k` apps hon to 1 ghatao.

## Code likho

Input padho, `sharedExactly` ko call karo, aur jo wo lautaye use print karo.

[[code-tabs]]

## Jaancho aur seekho

[[visual:phones-sharing-exactly-k-apps-run]]

Time complexity O(m · 2^m + n) hai aur extra space O(2^m + n) hai.

Aam galti: signs ya bade sizes bhool jaana, jisse partners kai baar gine jaate hain.

**Pehle "kam se kam ye set" gino, phir signed binomial numbers se invert karke exact size nikalo.**
