## Samasya

**Wo sabse pehla minute batao jab tak k chuni hui machines T dabbe pack kar sakein.**

```text
Input    Output
3 2 10   13
2 3 1
3 10 0
7 2 5
```

13 minute me machine 1 ke 6, machine 2 ke 4 aur machine 3 ka 1 dabba hota hai. Do sabse bade milkar 10 dete hain.

## Samasya samjho

- Zyada se zyada `k` machines chalti hain, aur badli nahi jaati.
- Rest sirf do batches ke beech aata hai, isliye aakhri dabbe ke baad wale rest ka wait koi nahi karta.
- Aadha pack dabba nahi gina jaata.

> **Note:** Machines ka best set deadline par depend karta hai. Shuru me tez machine lambe time me kamzor ho sakti hai.

## Hal tak pahuncho

### Example 1: tez shuruaat wali machine

Ek plug aur do machines lo: `1 3 1000` aur `2 100 0`. 3 dabbon ke liye pehli ko 3 minute chahiye. 4 dabbon ke liye use thanda hona padega, to doosri behtar hai: use 8 minute lagte hain.

**Kyun ye example?** Isse dikhta hai ki time jaane bina machines nahi chun sakte.

### Brute force

Clock ko minute-minute chalao. Jawab 2 * 10^15 ke paas ho sakta hai, to ye kabhi khatam nahi hoga.

### Optimal

Agar `x` minute kaafi hain, to zyada minute bhi kaafi hain, isliye `x` par binary search karo. Machine ka ek round `b * t + r` leta hai. `x` minute me wo `x // round * b` dabbe aur `min(b, left // t)` aur pack karti hai, jahan `left = x % round`. Sum chhota rakhne ke liye har count `T` par rok do. `k` sabse bade counts jodo aur `T` se compare karo. Upper end wo time hai jo pehli machine ko akele chahiye.

## Code likho

Input padho, `minMinutes` ko call karo, aur jo wo lautaye use print karo.

[[code-tabs]]

## Jaancho aur seekho

[[visual:sweet-box-machines-few-plugs-run]]

Time complexity O(n log n · log A), A is the answer hai aur extra space O(n) hai.

Aam galti: bache minutes ko `b` ki limit ke bina `t` se divide karna, jisse rest ke time bhi dabbe pack ho jaate hain.

**Pehle time fix karo, phir machines chunna aasaan hai.**
