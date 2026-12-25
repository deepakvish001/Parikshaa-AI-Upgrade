## Samasya

**XOR target wale saare takhta sets me dictionary order ki pehli list print karo.**

```text
Input   Output
3 3     2 1 2
1 2 3
```

XOR 3 wale sets hain takhte 1 aur 2, ya takhta 3. 1 se shuru hone wali list pehle hai.

## Samasya samjho

- Set ko uske badhte numbers ki list ki tarah compare karte hain.
- XOR ban jaane par rukna pehle wali list deta hai.
- Mark 0 wala takhta bhi liya ja sakta hai, kyunki chhota number list ko pehle laata hai.

> **Note:** List rack jitni lambi ho sakti hai.

## Hal tak pahuncho

### Example 1: ek zero mark

Marks `0, 5`, target 5. Takhta 1 kuch nahi badalta, aur 5 baad me ban sakta hai, to wo liya jaata hai. Phir takhta 2 poora karta hai. List `[1, 2]` `[2]` se pehle hai.

**Kyun ye example?** Chhota set hamesha pehli list nahi hota.

### Brute force

Har subset banao aur sabse chhoti list lo. `2^n` lists.

### Optimal

Takhte 1 se chalo. Kuch na bache to ruko. Takhta `i` tab lo jab use lene ke baad ka bacha hua `i` ke baad wale takhton se ban sake, kyunki aage `i` wali list use chhodne wali har list se pehle hai. Har suffix test karne ke liye ek basis banao: har pivot sabse badi position wala vector rakhta hai aur purane ko neeche dhakelta hai. `i` se badi position wale pivots theek `i` ke baad ka suffix span karte hain. Har test 30 steps.

## Code likho

Input padho, `firstPlankList` ko call karo, aur jo wo lautaye use print karo.

[[code-tabs]]

## Jaancho aur seekho

[[visual:first-plank-list-for-the-stamp-run]]

Time complexity O(n · 30) hai aur extra space O(n) hai.

Aam galti: target ko pehle independent takhton se likhna. Isse aakhri number chhota hota hai, pehle wale nahi.

**Position se greedy karni ho to basis ko yaad rakhna padta hai ki har vector kitna late hai.**
