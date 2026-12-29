Ye function lo:

```text
walk(n):
    print "walk(n)"
    if n >= 2:
        walk(n - 1)
        walk(n - 2)
```

`walk(0)` aur `walk(1)` kisi ko call nahi karte. **`n` ki `t` values me se har ek ke liye `walk(n)` ki har call shuru hone ke order me, ek line me ek, `walk(k)` likho, aage har depth level ke liye 2 spaces.** Pehli call depth 0 par hai, uski do calls depth 1, unki calls depth 2, aur aage. **Phir ek line `calls: C` print karo**, calls ki ginti.

Recursive function `walk(n, depth, lines)` likho jo is call aur uski saari calls ki line `lines` me jode, aur apne subtree ki calls ki ginti lautaaye.

Line ke ant me koi space nahi. `n = 0` ya `n = 1` par tree ek line ka hai aur `C = 1`.
