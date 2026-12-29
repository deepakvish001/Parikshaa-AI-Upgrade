Har `need_i` ke liye wo jump sizes gino jo kam se kam utne marks jalate hain.

- Clock ke ghere me `n` marks hain, `0` se `n - 1`. Sui mark `0` se shuru hoti hai.
- `1` se `n` tak ka ek jump `k` chuna jaata hai. Har tick par sui `k` marks aage, ghoom kar, jaati hai aur jahan pahunche wo mark jalati hai. Ye hamesha chalta hai.

**Har `need_i` ke liye wo jumps `k` gino jo kam se kam `need_i` alag marks jalate hain.**

Function `countJumps(n, need)` likho (Python aur C me: `count_jumps`) jo `need` ki har value ke liye ek ginti usi order me lautaye.
