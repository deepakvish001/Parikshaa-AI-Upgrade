## Samasya

**Har match ke baad ab tak ke k sabse bade scores ka jod batao.**

```text
Input         Output
6 3           5 7 15 15 22 24
5 2 8 1 9 7
```

`k = 3` par, scores 5, 2, 8, 1 ke baad best teen 8, 5 aur 2 hain, to 1 aane par rating 15 hi rehti hai.

## Samasya samjho

- Rating har match ke baad print hoti hai, sirf end me nahi.
- `k` matches se pehle har score gina jaata hai.
- Barabar scores alag-alag gine jaate hain.

> **Note:** Data ek stream hai. Jo score best `k` se bahar ho gaya wo kabhi wapas nahi aa sakta, to use bhool sakte hain.

## Hal tak pahuncho

### Example 1: do best rakhna

`k = 2` aur scores 6, 3, 8, 2 lo. Pehle 6 rakhte hain, phir 6 aur 3. Score 8, 3 se bada hai, to 3 bahar aur jod 14. Score 2, 6 se chhota hai, to kuch nahi badalta.

**Kyun ye example?** Isme dono case dikhte hain: ek score andar aata hai aur ek ignore hota hai.

### Brute force

Har score store karo, har match ke baad sort karo aur top `k` jodo. 50000 matches par sirf sorting hi billions steps hai, aur memory stream ke saath badhti hai.

### Optimal

Bahar sirf rakhe hue scores me sabse chhota ja sakta hai. Min-heap use turant deta hai. Jab tak heap me `k` se kam scores hain, push karo aur jodo. Uske baad naye score ko top se milao; bada ho to badal do aur jod theek karo. Stream kitni bhi lambi ho, memory O(k) hi lagti hai.

## Code likho

Input padho, `bestTotals` ko call karo, aur jo wo lautaye use print karo.

[[code-tabs]]

## Jaancho aur seekho

[[visual:best-k-league-scores-running-t-run]]

Time complexity O(n log k) hai aur extra space O(k) hai.

Aam galti: 32-bit jod rakhna. 10^9 ke 50000 scores ke liye `long long` ya `long` chahiye.

**Stream me wahi rakho jo abhi bhi kaam aa sakta hai, aur jawab ko bas badlaav se update karo.**
