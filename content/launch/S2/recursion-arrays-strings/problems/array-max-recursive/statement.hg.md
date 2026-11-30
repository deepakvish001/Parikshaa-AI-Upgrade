Nashik mandi ka cold store pyaaz ko taaza rakhta hai. Ek sensor din me `n` baar temperature likhta hai, degree ke sauve hisse me, to `-40` ka matlab `-0.40` degree hai. Cold room ke andar zyaadatar readings **negative** hoti hain, aur kuch barabar bhi ho sakti hain.

Manager sabse kharaab pal jaanchna chahta hai: **sabse garam reading kya hai, aur wo pehli baar kis index par aayi?** Index 0 se shuru hote hain.

Isse ek recursive function se likho, bina loop ke:

- `bestIndexFrom(a, i)` `a[i], a[i + 1], ..., a[n - 1]` me sabse badi value ka index lautata hai.
- Base case `i == n - 1` hai: sirf ek reading bachi hai, to uska index `i` hi jawab hai.
- Recursive case me `j = bestIndexFrom(a, i + 1)` lo. Agar `a[i] >= a[j]` to `i` lautao, warna `j`.
- Array ko index ke saath **reference se** bhejo, har baar nayi chhoti copy kabhi nahi.

`a[k]` aur `k` print karo, jahan `k = bestIndexFrom(a, 0)`. Agar sabse garam reading ek se zyada baar aaye, to uska **pehla** index print karo.

Recursion zyada se zyada 5000 calls gehri jaati hai.
