90° clockwise ghumaane par cell `(i, j)` `(j, n - 1 - i)` par jaati hai. Naye grid me copy karne ka kharcha n^2 extra memory hai. Do in-place chaalein yahi kaam karti hain:

1. **Transpose:** `a[i][j]` ko `a[j][i]` se swap karo. Row i column i ban jaati hai.
2. **Reverse:** har row ko reverse karo, ya rows ka kram reverse karo.

| ghumaav | chaalein |
|---|---|
| 90° clockwise | transpose, phir har row reverse |
| 90° anticlockwise | transpose, phir rows ka kram reverse |
| 180° | har row reverse, phir rows ka kram reverse |

Clockwise ko ek cell par jaancho. Transpose `(i, j)` ko `(j, i)` bhejta hai. Us row ko reverse karna column `i` ko `n - 1 - i` bhejta hai, to cell `(j, n - 1 - i)` par pahunchti hai. Anticlockwise ke liye doosri chaal row number palatti hai: `(j, i)` `(n - 1 - j, i)` par jaata hai.

Transpose me andar wala loop `j = i + 1` se shuru karo. Har column par chalaoge to har pair do baar swap hota hai aur kuch nahi badalta.

Kavya apne phone par ek chhoti photo edit karti hai: 3 × 3 pixels, 1 se 9 tak numbered. **Worked example 2** ise har tarah ghumaata hai. Clockwise rows deta hai `7 4 1`, `8 5 2`, `9 6 3`. Anticlockwise deta hai `3 6 9`, `2 5 8`, `1 4 7`. Program do baatein bhi jaanchta hai: 4 clockwise ghumaav photo waapas dete hain, aur 2 clockwise ghumaav 1 half turn ke barabar hain.

Ye chaalein in place sirf **square** grid ke liye chalti hain. n ≠ m wala n × m grid m × n grid ban jaata hai, to use naya array chahiye: `b[j][n - 1 - i] = a[i][j]`.

> **Note:** Agar bhool jao ki kaunsa reverse lagana hai, to kone wale 1 ko follow karo. Clockwise ghumaav top-left kone ko top-right par le jaata hai.
