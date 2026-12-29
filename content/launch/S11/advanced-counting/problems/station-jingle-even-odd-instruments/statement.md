A jingle has `n` beats. On every beat exactly one of `k` instruments plays. The instruments are numbered `1` to `k`.

- Each of the instruments `1` to `p` must play an **even** number of beats (zero is even).
- Each of the instruments `p+1` to `p+q` must play an **odd** number of beats.
- The other instruments may play any number of beats.

**Count the jingles that satisfy these rules, modulo `1000000007`.** Two jingles are different if on some beat different instruments play.

Write the function `countJingles(n, k, p, q)` (in Python and C: `count_jingles`) that returns the count.
