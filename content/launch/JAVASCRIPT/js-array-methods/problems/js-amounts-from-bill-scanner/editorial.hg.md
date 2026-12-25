## Samasya

**Scan kiye words se amounts kaise nikalte hain aur line numbers kaise bachate hain?**

```text
Input         Output
2             1
120rs total   1 120
```

`120rs` 120 digits se shuru hota hai aur line 1 par hai. `total` ke shuru mein digit nahi hai, isliye sirf ek object return hota hai.

## Samasya samjho

- Sirf word ke shuru ke digits se amount banta hai.
- `line` saare words ginta hai, chhode hue bhi.

> **Note:** `0` bhi amount hai, par JavaScript use false maanta hai.

## Hal tak pahuncho

### Example 1: ek chhota page

Words `tea`, `0`, `8rs` lo. Map se line 1 par `NaN`, line 2 par 0 aur line 3 par 8 milta hai. Filter sirf `NaN` wali entry hataata hai, to lines 2 aur 3 bachti hain, 0 aur 8 ke saath.

**Kyun ye example?** isme pehle ek chhoda hua word hai aur ek zero bhi.

### Brute force

Har word ko character by character padho, shuru ke digits jodo aur jodi hui string khaali na ho to object push karo. Ye sahi hai aur utna hi time leta hai, bas lines zyada hain.

### Optimal

`parseInt(word, 10)` shuru ke digits khud padhta hai aur digits na hon to `NaN` deta hai. Ise apne arrow function se call karo, kyunki `map` apne function ko teen cheezein deta hai: item, index aur poora array. Index se line number milta hai. Pehle number do, phir `Number.isNaN` se filter karo, taaki chhode hue words bhi gine jaayein.

## Code likho

Input padho, `readAmounts` ko call karo, aur jo wo lautaye use print karo.

[[code-tabs]]

## Jaancho aur seekho

Time complexity O(total length) hai aur extra space O(n) hai.

Aam galti: `words.map(parseInt)` likhna, jisme har word ka index hi use padhne ka base ban jaata hai.

**Kisi ready function ko `map` mein dene se pehle socho ki wo doosre argument ka kya karta hai.**
