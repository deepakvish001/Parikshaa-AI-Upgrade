Tumhe `n` temperature readings degree ke sauven hisse me milti hain, to `-40` matlab `-0.40` degree. Readings negative ho sakti hain aur kuch barabar bhi. **Recursion se sabse badi reading aur uska pehla index nikaalo.** Index 0 se shuru hote hain.

Isse ek recursive function se likho, bina loop ke:

- `bestIndexFrom(a, i)` `a[i], a[i + 1], ..., a[n - 1]` me sabse badi value ka index lautata hai.
- Base case `i == n - 1` hai: sirf ek reading bachi hai, to uska index `i` hi jawab hai.
- Recursive case me `j = bestIndexFrom(a, i + 1)` lo. Agar `a[i] >= a[j]` to `i` lautao, warna `j`.
- Array ko index ke saath **reference se** bhejo, har baar nayi chhoti copy kabhi nahi.

`a[k]` aur `k` print karo, jahan `k = bestIndexFrom(a, 0)`. Agar sabse garam reading ek se zyada baar aaye, to uska **pehla** index print karo.

Recursion zyada se zyada 5000 calls gehri jaati hai.
