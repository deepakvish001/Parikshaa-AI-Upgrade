## Samasya

**1 se k tak sabse chhota khilone ka code batao jo sales me nahi hai.**

```text
Input     Output
4 5       3
2 1 4 2
```

Sales 2, 1, 4 aur 2 hain. Code 1 aur 2 list me hain, lekin code 3 nahi. To jawab 3 hai, chahe code 5 bhi missing hai.

## Samasya samjho

- `k` dukaan me khilono ki kismon ki ginti hai.
- `sale` me ek code kai baar aa sakta hai.
- 0 ka matlab hai ki koi kism bina bike nahi rahi.

> **Note:** Code ya to bika hai ya nahi. Kitni baar bika, isse yahan fark nahi padta.

## Hal tak pahuncho

### Example 1: repeats aur ek gap wali list

`k = 4` aur sales 4, 4, 1, 2 lo. 4 mark karo, 4 dobara, phir 1 aur 2. Ab check karo: code 1 par mark hai, code 2 par hai, code 3 par nahi. Jawab 3 hai.

**Kyun ye example?** Gap beech me hai, isliye sirf sabse bada code dekhne se galat jawab aata hai.

### Brute force

1 se har code try karo aur poori list me dhoondho. 100000 codes aur 100000 sales par ye das arab checks tak ja sakta hai.

### Optimal

`k + 1` size ka array `sold` banao, sab zero. Sales ek baar padho aur `sold[code]` ko 1 karo. Phir 1 se `k` tak chalo aur pehla code lautao jiska box abhi bhi 0 hai. Loop khatam ho jaaye to sab bika hai aur jawab 0 hai.

## Code likho

Input padho, `firstUnsold` ko call karo, aur jo wo lautaye use print karo.

[[code-tabs]]

## Jaancho aur seekho

[[visual:smallest-toy-code-not-sold-run]]

Time complexity O(n + k) hai aur extra space O(k) hai.

Aam galti: check ko `k - 1` par rokna, ya array `k` size ka banana jisse code `k` ka box hi na ho.

**Array me values mark karne se kai searches ek nazar ban jaati hain.**
