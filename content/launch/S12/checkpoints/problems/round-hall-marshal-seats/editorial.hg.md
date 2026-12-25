## Samasya

**Circle par k seats ke wo sets gino jinke saare gaps a aur b ke beech hon.**

```text
Input     Output
7 3 0 2   14
```

Gaps ka jod 4 hai aur koi 2 se bada nahi ho sakta, to 6 gap lists bachti hain; guna 7 seats, bhaag 3 marshals, 14.

## Samasya samjho

- Seats ka set ek marshal ki seat aur uske baad ke gaps ki list se tay ho jaata hai.
- `k` gaps ka jod hamesha `n − k` hota hai.
- Har set me `k` marshals hain, isliye wo is tarah `k` baar milta hai.

> **Note:** Pehle har gap se `a` nikaal do. Bacha hua jod `n − k(a+1)` hai jo 0 se `b − a` tak ke hisson me bantna hai.

## Hal tak pahuncho

### Example 1: ek chhoti gol table

8 seats, 2 marshals, gaps 2 se 4 tak lo. Gaps ka jod 6 hai, to lists (2,4), (3,3) aur (4,2) hain, yaani 3 lists. 8 shuru seats se guna karne par 24, aur har set do baar aaya, to 12 sets hain: 8 distance 3 wale aur 4 distance 4 wale.

**Kyun ye example?** Barabar gaps wala set khaas lagta hai, phir bhi double counting sahi chalti hai.

### Brute force

k seats ka har set aazmao aur gaps check karo. Das lakh seats par sets ki ginti kalpana se bahar badi hai.

### Optimal

Jode gino: ek valid set aur uska ek marshal. Pehle marshal ki seat chuno (`n` tareeke), phir koi valid gap list. To jawab `n · ways / k` hai. `ways` ke liye har gap ko `a + x` likho jahan `0 ≤ x ≤ b − a`. Agar `j` chune hue gaps ko zabardasti bada rakho, to har ek se `b − a + 1` ghatao aur stars and bars lagao. `j` par plus-minus badalte jao. Factorials pehle se banao aur `k` se bhaag modular inverse se do.

## Code likho

Input padho, `countPlans` ko call karo, aur jo wo lautaye use print karo.

[[code-tabs]]

## Jaancho aur seekho

[[visual:round-hall-marshal-seats-run]]

Time complexity O(n) hai aur extra space O(n) hai.

Aam galti: modulo ke baad bache number ko `k` se seedha integer divide karna. Modulo ke baad value aam taur par `k` ka multiple nahi hoti.

**Circle par ek nishaan wali cheez ke saath gino, phir nishaanon ki ginti se bhaag do.**
