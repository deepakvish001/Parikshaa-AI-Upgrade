## Samasya

**Har order ke liye sabse chhoti side nikaalo jiske square tiles aur spare milkar theek `n` hon.**

```text
Input   Output
1       5
40 3
```

Rate 3 par side 5 me 25 tiles hain aur digit sum 5, to 15 spare. Order 40 ka hai.

## Samasya samjho

- Order `x · x + k · s(x)` hota hai.
- `s(x)` `x` ke digits ka jod hai, isliye bahut chhota rehta hai.
- Order `x` ke saath seedha nahi badhta: badi side bhi wahi order de sakti hai.

> **Note:** Order upar neeche hota hai, isliye `x` par binary search galat hai.

## Hal tak pahuncho

### Example 1: do sides, ek order

Rate 48 par side 9 deti hai 81 + 48 · 9 = 513. Side 15 bhi 225 + 48 · 6 = 513 deti hai. Square bada hua par digit sum 9 se 6 ho gaya. Jawab 9 hai.

**Kyun ye example?** Isse dikhta hai ki kai sides fit ho sakti hain aur bada digit sum chhoti side ka hota hai.

### Brute force

`x` = 1, 2, 3 aise try karo jab tak `x · x` `n` tak na pahunche. Ek sheet ke liye ye ek billion tries ho sakti hain.

### Optimal

Pehle anjaan hisse ko bound karo. `x · x < n` hai, to `x` `n` ke whole root se bada nahi, jisme zyada se zyada 10 digits hain. To `s(x)` 90 se zyada nahi. Ab search ulta karo: `s` fix karo. Tab `x · x = n − k·s`, yaani `x` sirf us number ka root ho sakta hai. Check karo ki root exact hai aur uske digits ka jod `s` hai. Sabse bade `s` se neeche chalo, kyunki bada `s` chhota square aur chhoti side deta hai. Integer square root exact lo: floating root lekar zaroorat ho to 1 se theek karo.

## Code likho

Input padho, `floorSide` ko call karo, aur jo wo lautaye use print karo.

[[code-tabs]]

## Jaancho aur seekho

[[visual:maths-dance-floor-side-from-ti-run]]

Time complexity O(d) per sheet, d = 9 · (digits of sqrt(n)) ≤ 90 hai aur extra space O(1) hai.

Aam galti: floating square root par bharosa karna, ya `s` ko upar badhate hue pehla fit lauta dena.

**Jab ek anjaan bahut chhota ho, us par loop chalao aur bade wale ko solve karo.**
