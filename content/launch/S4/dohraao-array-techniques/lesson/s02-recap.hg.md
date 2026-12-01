Poora module ek page par. Har line ek chapter hai: auzaar kya karta hai aur uska kharcha kya hai.

| Chapter | Auzaar 1 line me | Kharcha |
|---|---|---|
| Prefix sums | `pre[i + 1] = pre[i] + a[i]`; `a[l..r]` ka sum `pre[r + 1] - pre[l]` hai | O(n) build, har query O(1) |
| 2D prefix aur difference arrays | rectangle ka sum 4 kono se; range update `l` par `+c` aur `r + 1` par `-c` | O(nm) build, har query ya update O(1) |
| Subarrays aur Kadane | lagaatar stretch ka sabse accha total: run badhao, ya negative ho gaya to naya shuru karo | O(n) |
| Two pointers | sorted data par `l` aur `r` ek doosre ki taraf chalte hain, ya slow aur fast ek hi taraf | O(n) |
| In-place tricks | array ke andar hi write pointer, reversals, swaps aur marks | O(n), O(1) extra |
| Fixed window | naya value jodo, jo nikla use hatao; length k ki har window | O(n) |
| Variable window | `r` se badhao, `l` se chhota karo jab tak window niyam todti hai | O(n) |
| Matrix patterns | spiral ke liye 4 boundaries, ghumaane ke liye transpose + reverse, khoj ke liye kone se shuru | O(nm) |

Sabke neeche do idea baithe hain.

1. **Kaam dobara use karo.** Brute force wahi numbers baar baar jodta hai. Prefix sum, window aur Kadane ek chalti value rakhte hain, to har element O(1) baar chhua jaata hai.
2. **Jo kabhi kaam nahi aayega, use phenko.** Two pointers 1 compare se pairs ki poori row hata dete hain. Window ek left end ko hamesha ke liye chhod deti hai jab wo bahut bada ho jaaye.

> **Note:** Yahan har auzaar O(n) ya O(nm) hai. Agar tumhare pehle idea me ek hi array par 2 nested loops hain, to poochho ki in 8 auzaaron me se kaunsa andar wala loop hata deta hai.
