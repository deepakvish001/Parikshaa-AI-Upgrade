## Samasya

**Har order ke liye saare wells ka final total batao jab sirf wahi order bhoola jaaye.**

```text
Input     Output
4 3       18 24 15
5 4 7 4
1 1 3 6
2 2 4 3
1 3 4 5
```

Saare orders milkar 6, 3, 5, 5 dete hain. Well 1 sirf order 1 ki wajah se 6 par hai, to uske bina total 1 ghatta hai. Order 2 wells 2 aur 3 ko neeche rakhta hai, aur uske bina wo 6 aur 7 par khatm hote hain.

## Samasya samjho

- Fill matlab `max(x, b)`, drain matlab `min(x, b)`.
- Unka sequence matter karta hai, isliye end me ek order wapas nahi liya ja sakta.
- Totals 2^31 se bade ho sakte hain.

> **Note:** Ek well ko zyadatar orders se farak nahi padta. Kaam un thode orders ko dhoondna hai jo gine jaate hain.

## Hal tak pahuncho

### Example 1: drain ke neeche chhupa fill

Ek well 1 se shuru hota hai. Orders hain 9 tak fill, phir 4 tak drain. Wo 4 par khatm hota hai. Drain ke bina 9 par. Fill ke bina 1 par, kyunki drain ko nikaalne ko kuch nahi milta. Dono orders matter karte hain.

**Kyun ye example?** Aakhri unchai drain ne likhi, par use mumkin fill ne banaya.

### Brute force

Har bhoole order ke liye saare orders phir se chalao. Ye karib `q · q · n` hai, bahut zyada.

### Optimal

Wells par sweep karo aur orders par ek tree rakho; order `l` par on hota hai aur `r` ke baad off. Har node apne orders ko milakar `min(max(x, low), high)` rakhta hai. Maan lo well `v` par khatm hota hai. "Paani kam se kam `v` hai?" sirf un orders par badalta hai jo haan ya na majboor karte hain: `v` ya zyada tak fill, `v` se neeche drain. Aakhri aisa order tay karta hai, isliye sirf uske na hone se jawab badal sakta hai. `v + 1` ke liye bhi yahi hai. Isse har well ke zyada se zyada do orders milte hain. Tree har ek ko right se dhoondta hai, aur upar jaate hue baaki sab jodta hai.

## Code likho

Input padho, `totalsWithoutOne` ko call karo, aur jo wo lautaye use print karo.

[[code-tabs]]

## Jaancho aur seekho

[[visual:one-forgotten-pump-order-run]]

Time complexity O((n + q) log q) hai aur extra space O(q + n) hai.

Aam galti: sirf us order ko dekhna jisne aakhri unchai likhi. Usse pehle wale ne use mumkin banaya ho sakta hai.

**Ek number ko haan/na sawaalon me badlo, aur har sawaal ka ek hi tay karne wala step hota hai.**
