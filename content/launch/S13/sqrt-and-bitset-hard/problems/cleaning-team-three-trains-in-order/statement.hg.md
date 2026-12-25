`k` metro lines ek bade station ke same platform par rukti hain. Har line ke liye tumhe pata hai ki ek din me uski trains kis minute par aati hain. Saare minutes `1` se `T` tak hain.

Ek safai team ek ke baad ek teen trains par kaam karti hai. Wo line `a` ki us train se utarti hai jo minute `x` par aati hai. Phir use line `b` ki ek train chahiye jo minute `y` par aaye, jahan `x ≤ y ≤ x + w`. Uske baad line `c` ki ek train chahiye jo minute `z` par aaye, jahan `y ≤ z ≤ y + v`. Team line `b` ya `c` ki trains ko jaane de sakti hai aur baad wali le sakti hai, bas intezaar in limits ke andar rahe.

`q` me se har sawaal me tumhe `a, b, c, w, v` milte hain. **Line `a` ki wo trains gino jinse team teeno trains poori kar sakti hai.**

`a`, `b`, `c` me se kuch same line ho sakti hain. Same train bhi do baar kaam aa sakti hai, kyunki `0` minute ka intezaar allowed hai.

Function `cleaningStarts(T, lines, questions)` likho (Python aur C me: `cleaning_starts`) jo jawab kram se lautaye.
