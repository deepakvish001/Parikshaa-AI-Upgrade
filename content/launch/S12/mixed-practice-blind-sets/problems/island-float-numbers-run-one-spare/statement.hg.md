**Har island `v` ke liye batao ki uske floats aur ek spare se sabse lamba kitna run ban sakta hai.**

- `n` islands hain. Island `1` main hai, aur har doosra island `i` apni boat ek chhote number wale island `parent[i]` ko bhejta hai. Har island par ek float hai jis par number `a[i]` hai.
- Island `v` ka keeper `v` ka, aur un saare islands ka float jama karta hai jinki boats `v` se hokar jaati hain.
- Keeper ke paas **ek spare float** hai jis par koi bhi whole number likh sakta hai, aur use istemal karna zaroori nahi.
- **Run** matlab aise floats jinke numbers `x, x+1, x+2, ...` hon aur beech me koi number na chhoote. Ek hi number ki extra copies se fayda nahi.
- Har keeper alag se gina jaata hai; floats kharch nahi hote.

Function `longestRuns(n, a, parent)` likho (Python aur C me: `longest_runs`) jo `n` lengths lautaye.
