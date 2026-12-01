Chalo centre loop haath se chalaayein. Ajmer ke mela me ek bead bechne wala beads ko `abaab` pattern me pirota hai. **String ke kitne tukde palindromes hain, aur sabse lamba kaunsa hai?**

n = 5, to 2n - 1 = 9 centres hain. Har c ke liye `lo = c / 2` aur `hi = lo + c % 2`. Phir tab tak badho jab tak dono sire andar hon aur `s[lo] == s[hi]`.

| c | shuruaat [lo, hi] | kind | kahan tak badha | mila | count | sabse lamba |
|---|---|---|---|---|---|---|
| 0 | [0, 0] | odd | a | a | 1 | a |
| 1 | [0, 1] | even | a ≠ b, turant rukta hai | kuch nahi | 1 | a |
| 2 | [1, 1] | odd | b, phir a = a | b, aba | 3 | aba |
| 3 | [1, 2] | even | b ≠ a | kuch nahi | 3 | aba |
| 4 | [2, 2] | odd | a, phir b ≠ a | a | 4 | aba |
| 5 | [2, 3] | even | a = a, phir b = b | aa, baab | 6 | baab |
| 6 | [3, 3] | odd | a, phir a ≠ b | a | 7 | baab |
| 7 | [3, 4] | even | a ≠ b | kuch nahi | 7 | baab |
| 8 | [4, 4] | odd | b, phir daaya sira bahar | b | 8 | baab |

Centre 5 dekho. Ye character nahi, gap hai, aur ye sabse lamba jawab "baab" dhoondhta hai. Jo program sirf odd centres aazmaata, wo yahan "aba" jawab deta, jo galat hai.

Centre 2 bhi dekho. 1 centre 1 se zyada palindrome dhoondh sakta hai: pehle "b", phir uske dono taraf "aba". Isiliye wahan count 2 se badhta hai.

5 akele beads hamesha palindromes hain, to count kam se kam n hai. Yahan ye 8 hai: 5 akele, plus "aba", "aa" aur "baab".

Player me bead layer har centre par mila sabse chauda palindrome mark karti hai, ya kuch match na hone par khud centre. Play dabane se pehle aakhri 4 columns dhak lo aur unhe khud bharo.
