import random
import sys

A = [int(x) if x.lstrip("-").isdigit() else x for x in sys.stdin.readline().split()]
rng = random.Random(A[0])

seed, t, n, E, kind = A[0], A[1], A[2], A[3], A[4]
out = [str(t)]
for _ in range(t):
    full = kind.startswith("full")
    a, b = (n, E) if full else (rng.randint(1, n), rng.randint(1, E))
    tight = -(-a // b)
    cap = tight if full or kind != "loose" else rng.randint(tight, a)
    out.append("%d %d %d" % (a, b, cap))
    love = [rng.randint(0, 40) for _ in range(b)]
    for i in range(a):
        if kind.endswith("ties"):
            row = [rng.randint(0, 2) for _ in range(b)]
        elif kind.endswith("popular"):
            # everybody likes the same tutors, by almost the same amount
            row = [love[e] * 1000 + rng.randint(-9000, 9000) for e in range(b)]
        elif kind.endswith("late"):
            # the later the question, the more it needs tutor 0
            row = [i * 10 if e == 0 else i * 10 - rng.randint(0, 3 * i + 3) for e in range(b)]
        elif kind.endswith("line"):
            # neighbours in a line: long chains of moves
            home = rng.randint(0, b - 1)
            row = [-abs(home - e) * 100 + rng.randint(-30, 30) - (0 if e else 5) for e in range(b)]
        elif kind.endswith("wide"):
            row = [rng.randint(-1000000, 1000000) for _ in range(b)]
        else:
            row = [rng.randint(-9, 9) for _ in range(b)]
        out.append(" ".join(map(str, row)))
print("\n".join(out))
