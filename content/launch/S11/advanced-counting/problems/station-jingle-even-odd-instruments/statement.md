A radio station is making a jingle of `n` beats. On every beat exactly one of `k` instruments plays. The instruments are numbered `1` to `k`.

The players have conditions:

- each of the instruments `1` to `p` must play an **even** number of beats (zero is even);
- each of the instruments `p+1` to `p+q` must play an **odd** number of beats;
- the other instruments may play any number of beats.

**Count the jingles that satisfy everyone, modulo `1000000007`.** Two jingles are different if on some beat different instruments play.

Write the function `countJingles(n, k, p, q)` (in Python and C: `count_jingles`) that returns the count.
