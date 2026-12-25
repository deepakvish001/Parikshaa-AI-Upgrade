## Samasya

**n ko do ya zyada numbers (har ek kam se kam 2) ke product ke roop me likhne ke saare tareeke list karo.**

```text
Input   Output
12      3
        2 2 3
        2 6
        3 4
```

12 ka plan 2 se ya 3 se shuru ho sakta hai. 2 se shuru karo to bacha 6 waisa hi rahe ya 2 aur 3 me toot jaye. 3 se shuru karo to 4 waisa hi rehta hai.

## Samasya samjho

- `2 6` aur `6 2` ek hi plan hain, isliye sirf `2 6` print hota hai.
- Akela `n` plan nahi hai: plan me do numbers chahiye.
- Prime number par `0` print hota hai.

> **Note:** Plans ki ginti par limit hai, isliye n ek billion ke paas ho tab bhi output chhota rehta hai.

## Hal tak pahuncho

### Example 1: repeat factor wala number

18 lo. 2 chuno, 9 bacha. 2 se aage square root tak sirf 3, 9 ko baant-ta hai, to 2 3 3 milta hai, aur phir 2 9 band karte hain. Wapas 18 par 3 chuno, 6 bacha: 3 6. Plans 2 3 3, 2 9 aur 3 6 hain.

**Kyun ye example?** Ek plan me do barabar numbers hain, to factor ka dobara use aur square wala case dono dikhte hain.

### Brute force

Pehle saare divisors nikalo aur har ek ko agla number bana kar dekho jab tak product n na ho jaye. Ye sahi hai, par ek billion tak ek-ek karke divisors dhoondhna bahut slow hai.

### Optimal

Numbers ko non-decreasing order me rakho, to har plan ek baar aata hai. `rest` bacha ho to agle number `f` ko kam se kam utna bada saathi chahiye, isliye `f` sirf `f * f <= rest` tak try karo. Pehle `rest / f` ke saath andar jao aur `rest / f` wala plan baad me likho. Ye order pehle se dictionary order hai.

## Code likho

Input padho, `factorWays` ko call karo, aur jo wo lautaye use print karo.

[[code-tabs]]

## Jaancho aur seekho

[[visual:classic-mess-biscuit-packing-p-run]]

Time complexity O(total trial divisions), about the number of partial plans times the square root of what is left hai aur extra space O(log n) besides the answer hai.

Aam galti: `f * f < rest` likhna, jisse `3 3` jaise plans kho jaate hain.

**Choices ka tay order bina kisi set ke duplicates hata deta hai.**
