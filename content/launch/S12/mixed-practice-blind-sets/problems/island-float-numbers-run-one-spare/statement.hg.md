`n` islands hain. Island `1` main island hai, aur har doosra island `i` apni boat ek chhote number wale island `parent[i]` ko bhejta hai, to saari boats aakhir me island 1 pahunchti hain. Har island par ek net float hai jis par ek number likha hai, `a[i]`.

Island `v` ka keeper `v` ka, aur un saare islands ka float jama karta hai jinki boats `v` se hokar jaati hain. Uske paas **ek spare float** hai jis par wo koi bhi whole number likh sakta hai, aur use istemal karna zaroori nahi. Use ek **run** chahiye: aise floats jinke numbers `x, x+1, x+2, ...` hon aur beech me koi number na chhoote. Ek hi number ki extra copies se koi fayda nahi.

**Har island `v` ke liye batao ki uska keeper kitna lamba sabse bada run bana sakta hai.** Har keeper alag se gina jaata hai; floats kharch nahi hote.

Function `longestRuns(n, a, parent)` likho (Python aur C me: `longest_runs`) jo `n` lengths lautaye.
