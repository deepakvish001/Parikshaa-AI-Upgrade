import random
import sys

# Other kinds: "ties" merges equal clubs after elections. "elect" holds elections between merges.
# "asked" builds a long path without union by size and asks at its far end.
A = [int(x) if x.lstrip("-").isdigit() else x for x in sys.stdin.readline().split()]
rng = random.Random(A[0])

n, q, kind = A[1], A[2], A[3]
if kind in ("ties", "elect", "asked"):
    out = []
    if kind == "ties":
        # equal clubs meet round after round, with elections that change who is smaller
        size = 1
        top = min(n, 4096)
        while size < top:
            for s in range(1, top - size + 1, 2 * size):
                a, b = s + rng.randrange(size), s + size + rng.randrange(size)
                if rng.random() < 0.5:
                    a, b = b, a
                out += [(3, s + rng.randrange(size)), (3, s + size + rng.randrange(size)), (1, a, b), (2, a)]
            size *= 2
    elif kind == "elect":
        # a non leader wins an election and the club then grows or meets itself
        while len(out) < q - 6:
            a, b, c = rng.sample(range(1, n + 1), 3)
            out += [(1, a, b), (3, b), (2, a), (1, a, c), (1, b, a), (2, c)]
    else:
        # one long path without union by size, then questions at its far end
        top = min(n, q // 2)
        out = [(1, i + 1, i) for i in range(1, top)]
        out += [(3, 1)]
        out += [(2, 1)] * (q - len(out))
    out = out[:q]
    print(n, len(out))
    for e in out:
        print(*e)
    sys.exit()

print(n, q)
for i in range(q):
    if kind == "chain" and i < q - 200 and i + 2 <= n:
        print(1, i + 2, i + 1)
        continue
    t = 2 if i == q - 1 or kind == "chain" else rng.choice([1, 1, 2, 3])
    if t == 1:
        print(1, rng.randint(1, n), rng.randint(1, n))
    else:
        print(t, rng.randint(1, n))
