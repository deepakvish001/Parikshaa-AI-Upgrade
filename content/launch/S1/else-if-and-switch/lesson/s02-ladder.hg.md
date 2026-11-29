```text
if (condition 1) {
    ...
} else if (condition 2) {
    ...
} else if (condition 3) {
    ...
} else {
    ...   // none of them was true
}
```

Program conditions **upar se** jaanchta hai aur **pehli** sach wali ka block chalata hai. Phir poori seedhi ke aage kood jaata hai. **Zyada se zyada ek block chalta hai**, aur aakhri `else` ke saath bilkul ek.

Udaharan 1 marks ko grade me badalta hai. 82 ke liye: kya ≥ 90? Nahi. Kya ≥ 75? Haan: `B` chhapo aur ruko. `>= 50` wala paaya kabhi poochha hi nahi jaata, chahe 82 ≥ 50 bhi sach hai. Yahi seedhi ki taaqat hai: har paaya maan sakta hai ki uske upar ke sab jhooth the. Isliye `else if (marks >= 75)` ka asli matlab "75 se 89" hai.

Udaharan 2 number ko positive, negative ya zero me baantta hai. `else` akela bacha case pakadta hai, 0.
