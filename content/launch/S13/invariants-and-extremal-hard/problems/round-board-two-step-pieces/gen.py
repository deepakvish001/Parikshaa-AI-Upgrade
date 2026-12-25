import random
import sys

A = [int(x) if x.lstrip("-").isdigit() else x for x in sys.stdin.readline().split()]
rng = random.Random(A[0])

b, n, kind = A[1], A[2], A[3]
share = A[4] / 100 if len(A) > 4 else 0.3
print(b)
def slides(s, times):
    s = list(s)
    n = len(s)
    for _ in range(times):
        i = rng.randint(0, n - 1)
        d = rng.choice((1, -1))
        if s[i] == "1" and s[(i + d) % n] == "0" and s[(i + 2 * d) % n] == "0":
            s[i], s[(i + 2 * d) % n] = "0", "1"
    return "".join(s)
for _ in range(b):
    m = n if n > 11 or kind == "stuck" else rng.randint(3, n)
    s = ["1" if rng.random() < share else "0" for _ in range(m)]
    if kind == "mix":
        t = s[:]
        rng.shuffle(t)
    elif kind == "walk":
        t = slides(s, 8 * m if m < 5000 else 2 * m)
    elif kind == "turn":
        d = rng.randint(1, m - 1)
        t = s[d:] + s[:d]
    elif kind == "even":
        # all pieces on squares of the same parity, every shift is allowed for even n
        s = ["1" if i % 2 == 0 and rng.random() < share else "0" for i in range(m)]
        c = s.count("1")
        t = ["0"] * m
        for i in rng.sample(range(0, m, 2), c):
            t[i] = "1"
    elif kind == "opposite":
        # packed on one side now, on the other side later
        h = m // 2
        s = ["1" if i < h and i % 2 == 0 else "0" for i in range(m)]
        t = ["1" if i >= h and (i - h) % 2 == 0 else "0" for i in range(m)]
        c = min(s.count("1"), t.count("1"))
        for w in (s, t):
            while w.count("1") > c:
                w[w.index("1")] = "0"
    elif kind == "stuck":
        # gaps of 1 and 2 only, and a turned copy
        s = []
        while len(s) < m:
            s += rng.choice([["1"], ["1", "0"]])
        s = s[:m]
        if s[-1] == "0" and s[0] == "0":
            s[-1] = "1"
        d = rng.randint(1, m - 1)
        t = s[d:] + s[:d]
    elif kind == "alike":
        # one odd piece in a long even pattern: the parity patterns agree almost to the end
        s = ["1" if i % 4 == 0 else "0" for i in range(m)]
        s[0], s[1] = "0", "1"
        d = rng.randint(m // 8, m // 3) * 2
        t = slides(s[d:] + s[:d], m)
        if rng.random() < 0.5:
            t = t[::-1]
    print("".join(s))
    print("".join(t))
