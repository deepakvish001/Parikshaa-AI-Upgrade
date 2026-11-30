Lucknow ke ek Class 11 computer lab me Iqbal sir board par call trees banate hain. Aaj wo ye function lete hain:

```text
walk(n):
    print "walk(n)"
    if n >= 2:
        walk(n - 1)
        walk(n - 2)
```

To `walk(0)` aur `walk(1)` kisi ko nahi bulate: ye tree ki **leaves** hain. Baaki har call do calls karti hai, pehle `walk(n - 1)` aur phir `walk(n - 2)`.

Wo chahte hain ki tree aise print ho ki class dekh sake kisne kise bulaya. **Har call ko us kram me print karo jisme wo shuru hoti hai, har line par ek, `walk(k)` ki tarah, aur gehraai ke har level ke liye aage 2 spaces.** Pehli call `walk(n)` depth 0 par hai aur uske aage koi space nahi. Uski do calls depth 1 par hain, unki calls depth 2 par, aur aise hi aage. Tree ke baad **ek line `calls: C` print karo**, jahan `C` tree me calls ki ginti hai.

Tumhe `n` ki `t` values milti hain. Har ek ke liye tree aur `calls` wali line print karo, ek ke baad ek.

Ek recursive function `walk(n, depth, lines)` likho jo is call ki aur iski saari calls ki line `lines` me jode, aur apne subtree ki calls ki ginti lautaye.

Line ke ant me koi space nahi hai. `n = 0` ya `n = 1` ke liye tree ek hi line hai aur `C = 1`.
