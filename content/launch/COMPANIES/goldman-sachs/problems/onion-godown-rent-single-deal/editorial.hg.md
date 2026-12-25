## Samasya

**Sabse achha ek sauda nikaalo jab bikri khareed ke kam se kam k din baad ho aur storage c roz ka ho.**

```text
Input           Output
6 2 1           8 4 6
9 4 12 5 6 15
```

Din 4 se din 6 ka sauda 15 - 5 - 2 = 8 kamata hai. Din 2 wala bada daam ka farak kiraye me zyada kho deta hai, isliye sirf 7 kamata hai.

## Samasya samjho

- `k` khareedne aur bechne ke din ke beech ki sabse chhoti allowed doori hai.
- Kiraya storage ke har din ka lagta hai, to lamba intezaar poora fayda kha sakta hai.
- 0 ya usse kam profit ka matlab koi sauda nahi, jo `0 0 0` print hota hai.

> **Note:** Sabse bada daam minus usse pehle ka sabse chhota daam yahan jawab nahi hai, intezaar ke din aur kiraye ki wajah se.

## Hal tak pahuncho

### Example 1: intezaar wala ek chhota bazaar

k = 2, c = 1 aur daam 3, 8, 6, 12 lo. price - c * day ke numbers 2, 6, 3, 8 hain. Sell day 3 ke liye sirf din 1 allowed hai, to 3 - 2 = 1. Sell day 4 ke liye din 1 aur 2 allowed hain, sabse chhota 2 hai, to 8 - 2 = 6. Jawab profit 6 hai, din 1 se din 4.

**Kyun ye example?** Din 2 baad me allowed hota hai aur din 1 se kharab hai, to running best ka kaam dikhta hai.

### Brute force

Kaafi door wale dino ke saare pairs check karo. 100000 dino par ye karib 5 billion pairs hain, bahut slow.

### Optimal

Profit ko sell day wale aur buy day wale hisson me todo: `(price[s] - c*s) - (price[b] - c*b)`. Jab `s` ek badhta hai to theek ek naya buy day, `s - k`, allowed hota hai. To bas ek running minimum rakho. Barabar value par naya din rakho, kyunki storage kam hoga. Best sauda tab badlo jab profit bada ho, ya barabar ho aur storage kam ho.

## Code likho

Input padho, `bestDeal` ko call karo, aur jo wo lautaye use print karo.

[[code-tabs]]

## Jaancho aur seekho

[[visual:onion-godown-rent-single-deal-run]]

Time complexity O(n) hai aur extra space O(1) besides the prices hai.

Aam galti: din `s - 1` ko jaldi minimum me daal dena, ya `c * day` ko 32-bit number me rakhna.

**Jo sell day par tika hai use buy day wale hisse se alag karo.**
