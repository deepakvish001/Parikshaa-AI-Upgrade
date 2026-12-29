import random
import sys

A = [int(x) if x.lstrip("-").isdigit() else x for x in sys.stdin.readline().split()]
rng = random.Random(A[0])

import json


def text(n):
    return "%02d:%02d:%02d" % (n // 3600, n // 60 % 60, n % 60)


seed, t, n, kind = A[0], A[1], A[2], A[3]
print(t)
for _ in range(t):
    quiet = rng.choice([1, 5, 30, 60]) if kind != "slow" else rng.choice([300, 900, 3600])
    if n >= 1000:
        quiet = rng.choice([5, 10, 30])
    opens = 9 * 3600 + 15 * 60 + rng.choice([0, 0, rng.randint(0, 59)])
    at = opens - rng.choice([0, quiet, quiet + 1, 3 * quiet]) if kind != "late" else opens + rng.choice([quiet, quiet + 1, 5 * quiet])
    stamps = []
    for _ in range(rng.randint(0, n) if n < 1000 else n):
        if at >= 86400:
            break
        stamps.append(at)
        at += rng.choice([0, 1, quiet, quiet, quiet + 1]) if rng.random() < (0.5 if n < 1000 else 0.02) else rng.randint(0, quiet if n < 1000 else 5)
    last = stamps[-1] if stamps else opens
    closes = max(opens + 1, min(86399, last + rng.choice([-2 * quiet, -1, 0, quiet, quiet + 1, 4 * quiet])))
    print(json.dumps({"stamps": [text(s) for s in stamps], "opens": text(opens), "closes": text(closes), "quiet": quiet}))
