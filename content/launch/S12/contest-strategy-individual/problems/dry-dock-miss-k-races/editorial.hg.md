## Samasya

**Chhodne ke liye k lagataar races chuno taaki final rating sabse badi ho.**

```text
Input             Output
5 2 50 40 70      70 2
30 -25 -25 5 10
```

Race 2 aur 3 ke bina rating 70, 70, 70 chalti hai.

## Samasya samjho

- Rating har race ke baad clamp hoti hai, sirf aakhir me nahi.
- Chhodi races theek k ka ek hi block hain.
- Barabari me sabse pehla block jeetta hai.

> **Note:** Clamps ki wajah se sabse kharab total wala block hamesha sabse achhi choice nahi hota.

## Hal tak pahuncho

### Example 1: floor jo nuksaan chhupa leta hai

Start 10, floor 10, ceiling 20 aur changes -8, 6, -3 lo, k = 1. Race 1 chhodne par 16 phir 13. Race 2 chhodne par 10 phir 10. Race 3 chhodne par 10 phir 16. To race 3 chhod kar 16.

**Kyun ye example?** Yahan sabse bada nuksaan kuch nahi leta, kyunki floor use pehle hi rok leta hai.

### Brute force

Har block ke liye season dobara chalao. n = 100000 aur k = 50000 par ye karib 2.5 billion steps hai.

### Optimal

Ek race ek function hai, "d jodo, [L, H] me clamp karo". Aise do functions jod kar bhi usi shakal ka function milta hai, "s jodo, [a, b] me clamp karo". To ise har suffix ke liye peeche se banao: naya shift `d + s`, aur naye bounds `L + s` aur `H + s` ko purane `[a, b]` me clamp karke. Phir asli rating ke saath aage chalo aur har block ke baad suffix lagao.

## Code likho

Input padho, `bestFinal` ko call karo, aur jo wo lautaye use print karo.

[[code-tabs]]

## Jaancho aur seekho

[[visual:dry-dock-miss-k-races-run]]

Time complexity O(n) hai aur extra space O(n) hai.

Aam galti: prefix sums use karna. Floor ya ceiling chhute hi wo galat ho jaate hain.

**Clamp wale additions compose hote hain, isliye suffix ko sum ki tarah pehle se bana sakte ho.**
