Riya Diwali mela me naam ke board paint karti hai. Jo words left se right aur right se left ek jaise padhe jaate hain, jaise `level`, `noon` ya `malayalam`, un par wo thodi chhoot deti hai. Aisa word **palindrome** kehlata hai.

Tumhe `t` words milte hain. Har word ke liye, **agar wo palindrome hai to `YES` print karo, aur nahi hai to `NO`.**

Isse ek recursive function se likho, bina loop ke:

- `isPal(s, i, j)` true lautata hai agar hissa `s[i .. j]` palindrome hai. Pehli call `isPal(s, 0, n - 1)` hai.
- Base case `i >= j` hai: zero ya ek letter bacha hai, aur wo hamesha dono taraf se ek jaisa padha jaata hai.
- Recursive case me, agar `s[i] != s[j]` to jawab false hai. Warna jawab `isPal(s, i + 1, j - 1)` hai.
- Word ko dono indexes ke saath **reference se** bhejo (C++ me `const string&`). Ulti copy ya chhoti substring mat banao.

Ek letter ka word palindrome hai. Recursion zyada se zyada 2501 calls gehri jaati hai.
