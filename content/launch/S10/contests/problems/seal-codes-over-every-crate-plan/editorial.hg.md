## Samasya

**Line ko K tak parcels wale crates me kaatne ke saare tareekon par sabse bade grades ke product ko jodo.**

```text
Input   Output
3 2     18
3 1 2
```

Do tak ke crates me teen parcels teen tareekon se katte hain, aur har tareeke ke 6 codes hain.

## Samasya samjho

- Jis crate ka sabse bada grade `g` hai uske `g` choices hain, to ek cut ke plans ek product hain.
- `f(i) = Σ f(j) · max(a_{j+1..i})`, aakhri cut `j` par, jahan `j ≥ i - K`.
- Khaali prefix ka `f(0) = 1` hai.

> **Note:** Asli grades compare karo. Sirf multiplication prime se modulo me hoti hai.

## Hal tak pahuncho

### Example 1: ek naya bada grade

Cuts 0, 1, 2 ke aakhri crate ke maximum 4, 2, 2 hain. Grade 3 ka naya parcel cut 0 ko nahi chhoota aur cuts 1 aur 2 ko saath 2 se 3 par le jaata hai. Unka block value 2 ke saath hata kar value 3 ke saath wapas rakhte hain.

**Kyun ye example?** Poora block ek saath badalta hai, aur sirf uski counts ka jod chahiye.

### Brute force

Har end ke liye maximum rakhte hue K parcels peeche dekho. K 70000 ke paas ho to ye arabon steps hain.

### Optimal

Ek hi maximum wale cuts ke blocks rakho, maximum aage se peeche girte hue. Naya grade har wo block pop karta hai jo bada nahi, aur ek merged block push karta hai. Uska jod f ke prefix sums se aata hai. Phir agar cut `i-K-1` purana ho gaya, to aage wale block ke maximum guna `f(i-K-1)` ghatao aur block chhota karo.

## Code likho

Input padho, `sealPlans` ko call karo, aur jo wo lautaye use print karo.

[[code-tabs]]

## Jaancho aur seekho

[[visual:seal-codes-over-every-crate-pl-run]]

Time complexity O(n) hai aur extra space O(n) hai.

Aam galti: sabse purane block ko tabhi hatana jab poora block purana ho.

**Length ki limit har step par ek element hatati hai, merged block ke andar se bhi.**
