## Samasya

**Alag X-ray padhne wale do models ki tulna karo: raw gap, common mix par gap, aur sab par gap ki range.**

```text
Input   Output
1       -0.10000000 0.88888889 0.33333333 0.18518519 0.29629630
9 1
0 1 1
1 1 1
1 1 1
1 1 0
0 2 1
0 2 0
0 2 0
1 2 0
0 5 0
```

Dono shared groups mein A ka gap 1/3 hai, isliye unka koi bhi mix 1/3 deta hai, jabki raw gap -0.1 kehta hai.

## Samasya samjho

- Group conditions ki poori row hai, uska ek column nahi.
- Dono models ko wahi weights `n_g` milte hain, yaani A aur B ke padhe hue saath mein.
- `low` aur `high` saare groups lete hain, wo bhi jo sirf ek model ne dekhe.

> **Note:** Ye Simpson's paradox hai. Jis model ko mushkil dher milta hai wo bura dikhta hai, chahe har ek group mein behtar ho.

## Hal tak pahuncho

### Example 1: saaf aur dhundhle X-ray ke do groups

Saaf: A 10 mein se 9, B 100 mein se 80. Dhundhle: A 100 mein se 50, B 10 mein se 4. Raw: A 59/110 = 0.536, B 84/110 = 0.764. Dono groups ke andar A 0.1 aage hai, isliye same-mix gap +0.1 hai.

**Kyun ye example?** Raw gap bada hai aur uska sign galat hai, sirf isliye ki A ko dhundhla dher mila.

### Brute force

Har X-ray ke liye barabar conditions wale saare X-ray jama karo aur hisse dobara nikalo. 40,000 X-rays par ye 1.6 billion comparisons hain.

### Optimal

Rows par `np.unique` groups ko number deta hai. `2 * group + model` par ek `bincount` padhe hue ginta hai, `right` ke weight wala doosra sahi jawab ginta hai. A aur B ke average alag sums hain, isliye sabse chhota gap A ke har khaali group mein 0 aur B ke har khaali group mein 1 rakhta hai; sabse bada gap iska ulta.

## Code likho

Input padho, `fair_gap` ko call karo, aur jo wo lautaye use print karo.

[[code-tabs]]

## Jaancho aur seekho

Time complexity O(c n log n) hai aur extra space O(c n) hai.

Aam galti: Jo groups sirf ek model ne padhe unhe hata dena aur phir saare X-rays ki baat karna. `fair` sirf shared groups ke baare mein hai.

**Barabar cheezon ki tulna karo, aur batao ki kitne ki tulna nahi ho saki.**
