## Samasya

**Har khareed ke din ke liye kul refund nikaalo, jab har refund ke baad window dobara shuru hoti hai.**

```text
Input         Output
4 3           30 10 20 0
90 70 80 60
```

Din 1 ne 90 diya. Din 2 par 70 hai, 3 din ke andar, to 20 wapas aata hai aur window din 2 se dobara shuru hoti hai. Din 4 par 60 hai, din 2 se 3 din ke andar, to 10 aur aata hai.

## Samasya samjho

- `price[i]` din `i` ka price hai.
- `k` din ki window aakhri refund wale din se gini jaati hai, ya refund se pehle khareed ke din se.
- Sirf strictly kam price par refund milta hai.

> **Note:** Buyer kisi final price par rukta hai, aur refund pehle price me se wo final price ghatane par milta hai.

## Hal tak pahuncho

### Example 1: ek chain jo pehli window se aage jaati hai

`k = 2` aur prices 8 9 6 7 5 lo. Din 1 ko do din baad 6 dikhta hai, to 2 milta hai aur window din 3 se shuru hoti hai. Din 5, din 3 se do din baad hai, to 1 aur milta hai. Kul 3, jabki din 5 khareed se chaar din baad hai.

**Kyun ye example?** Yahan restart wala niyam jawab badalta hai: sirf khareed ke din se gino to 2 aata hai.

### Brute force

Har khareed ke din se aage chalo aur har refund par window dobara shuru karo. Ye karib n guna k steps hai, limit par 10^10, bahut slow.

### Optimal

Pehla refund agle strictly kam din par aata hai. Uske baad buyer bilkul us din ke buyer jaisa hai. Isliye aakhri din se pehle din tak chalo, agla strictly kam din dene wala stack rakho, aur wo `k` ke andar ho to uska final price le lo.

## Code likho

Input padho, `refunds` ko call karo, aur jo wo lautaye use print karo.

[[code-tabs]]

## Jaancho aur seekho

[[visual:price-promise-refund-chain-run]]

Time complexity O(n) hai aur extra space O(n) hai.

Aam galti: window ko khareed ke din se baandh kar rakhna, ya stack se sirf strictly mehenge din hatana, jisse barabar price window dobara shuru kar de.

**Jab aage ka koi kadam nayi shuruaat jaisa ho, to us shuruaat ka jawab dobara use karo.**
