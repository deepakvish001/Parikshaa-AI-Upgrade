import random
import sys

A = [int(x) if x.lstrip("-").isdigit() else x for x in sys.stdin.readline().split()]
rng = random.Random(A[0])

import random
size, kind = A[1], A[2]
if kind == "fix":
    print(A[3])
    print(A[4])
    print(A[5])
else:
    size_t = A[3]
    limit = A[4]
    if kind in ("two", "tail", "three"):
        abc = "abc"[: 3 if kind == "three" else 2]
        n = rng.randint(1, size)
        s = "".join(rng.choice(abc) for _ in range(n))
        m = rng.randint(1, size_t)
        at = rng.randrange(n)
        t = "".join(s[(at + i) % n] for i in range(m))
        if rng.random() < 0.15:
            t = "".join(rng.choice(abc) for _ in range(m))
    elif kind == "long":
        n = rng.randint(1, size)
        s = "".join(rng.choice("ab") for _ in range(n))
        m = rng.randint(min(size_t, 2 * n + 2), size_t)
        t = "".join(s[i % n] for i in range(m))
    elif kind == "same":
        s = "a" * size
        t = "a" * size_t
    elif kind == "lastb":
        s = "a" * (size - 1) + "b"
        t = "a" * size_t
    elif kind == "none":
        s = "a" * size
        t = "a" * (size_t - 1) + "b"
    elif kind == "rare":
        s = "".join(rng.choice("ab") for _ in range(size))
        t = "a" * size_t
    else:
        s = ("ab" * size)[: size - 1] + "a"
        t = ("ab" * size_t)[:size_t]
    N = limit if rng.random() < 0.3 else rng.randint(max(1, limit // 2), limit)
    print(s)
    print(t)
    print(N)
