Chalo estate par rows 2 se 3 aur columns 2 se 4 wali query banate hain. Har cell ko uske hisse ka ek letter milta hai:

| part | c1 | c2 | c3 | c4 | c5 |
|---|---|---|---|---|---|
| r1 | C | B | B | B | . |
| r2 | A | Q | Q | Q | . |
| r3 | A | Q | Q | Q | . |
| r4 | . | . | . | . | . |

**Q** wo rectangle hai jo hume chahiye. **B** uske upar ki patti hai, **A** uske left ki patti, aur **C** upar-left ka kona. Ab formula ke 4 cells ko shapes ki tarah padho:

- `P[3][4]` `(1, 1)` se `(3, 4)` tak sab kuch hai: Q + A + B + C = 53.
- `P[1][4]` upar ki patti hai: B + C = 14.
- `P[3][1]` left ki patti hai: A + C = 13.
- `P[1][1]` akela kona hai: C = 4.

Dono pattiyan hata do. Q bachta hai, par C **do baar** hata, har patti me ek baar. To C ko ek baar wapas jodo:

53 - 14 - 13 + 4 = 30

Seedhe gino: 5 + 2 + 8 + 9 + 4 + 2 = 30. Mel kha gaya. Is idea ka naam **inclusion-exclusion** hai: badi shape jodo, jo nahi chahiye use hatao, phir jo do baar hata use theek karo.

Build formula bhi yahi chitra hai. `P[i-1][j]` (upar) aur `P[i][j-1]` (left) dono me `P[i-1][j-1]` hai. Dono jodne se wo kona do baar gina jaata hai, isliye formula use ek baar hata deta hai.

**Chhoota hua kona.** Sabse aam bug `+ P[r1-1][c1-1]` bhoolna hai. Tab C do baar hatta hai aur kabhi wapas nahi aata: 53 - 14 - 13 = 26, theek C = 4 kam. Ye bug `r1 = 1` ya `c1 = 1` par chhup jaata hai, kyunki tab kona row 0 ya column 0 hota hai aur usme 0 hai. Isliye hamesha upar aur left kinaare se door wala rectangle test karo.

**Hal kiya udaharan 1** `P` banata hai aur 4 rectangles ka jawab sahi aur galat formula se deta hai. Poore estate ke liye dono 81 dete hain, kyunki uska kona 0 hai. Block `(3, 3)` ke liye bug negative wazan deta hai.
