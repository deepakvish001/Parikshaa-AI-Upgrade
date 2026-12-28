## Samasya

**Aisa cached decoder theek karo jiska pehla chunk sahi hai aur baad ke chunks galat.**

```text
Input         Output
1             0.000000
3 1 2 1 1 2   0.420735
1 2           0.583589
0 0 0
0 0
0
0
1
1
1
0
```

Tokens 2 aur 3 doosre chunk mein aate hain par unke places 1 aur 2 hain, isliye unki values sin(1) aur sin(2) hain, sin(0) aur sin(1) nahi.

## Samasya samjho

- Pehla chunk sahi hai to formulas theek hain; galti us cheez mein hai jo past par tikti hai.
- Aisi do jagah hain, aur ek ko theek karne par bhi outputs galat rehte hain.
- `place_rows` sahi hai: sirf use diya gaya input galat hai.

> **Note:** Aisi galtiyan kabhi crash nahi karti. Chunks wale run ko poore run se milana har cache ka zaroori test hai.

## Hal tak pahuncho

### Example 1: teen tokens, 1 aur 2 mein

Ek row rakhi hai. Naye tokens ke places 1 aur 2 hain. Scores ka shape (2, 3) hai: row 0 columns 0 aur 1 use kar sakti hai, row 1 teeno. Toota mask pehle sirf column 0 kholta hai, phir 0 aur 1.

**Kyun ye example?** Ye sabse chhoti chat hai jisme dono galtiyan dikhti hain.

### Brute force

Har chunk par poori chat dobara padho. Kuch rakha nahi jaata isliye ye sahi hai, par har chunk poore past ka kharch deta hai.

### Optimal

Nayi rows jodne se pehle `old` lo, yaani rakhi hui rows ki ginti. `place_rows` ko `old` se `old + c - 1` tak ke places do. Mask ke lower triangle ko `old` columns khiskao.

## Code likho

Ek `Decoder` banao, input ke operations kram se us par chalao, aur har jawab print karo.

[[code-tabs]]

## Jaancho aur seekho

Time complexity O(n^2 (k + m)) hai aur extra space O(n (k + m)) hai.

Aam galti: Mask hi hata dena. Akele tokens tab sahi aate hain, par lambe chunk mein pehle wale tokens baad walon ko dekh lete hain.

**Jo bhi chunk ke andar ginta hai, use rakhi hui rows ke baad se shuru hona chahiye.**
