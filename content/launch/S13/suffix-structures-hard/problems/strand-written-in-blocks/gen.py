import random
import sys

A = [int(x) if x.lstrip("-").isdigit() else x for x in sys.stdin.readline().split()]
rng = random.Random(A[0])


def arr(n, lo, hi):
    return [rng.randint(lo, hi) for _ in range(n)]


m, kind = A[1], A[2]
top = 10**9 // m
def colours(size, letters):
    out = [rng.choice(letters)]
    while len(out) < size:
        out.append(rng.choice([x for x in letters if x != out[-1]]))
    return out
if kind == "tiny":
    # few beads: many equal pieces
    t = colours(m, "abc"[:rng.randint(2, 3)])
    c = arr(m, 1, 2)
elif kind == "small":
    t = colours(m, "abcd"[:rng.randint(2, 4)])
    c = arr(m, 1, 4)
elif kind == "one":
    # every bead is its own block
    t = colours(m, "abc")
    c = [1] * m
elif kind == "zigzag":
    # two colours in turn
    t = [("ab", "ba")[A[0] % 2][i % 2] for i in range(m)]
    c = arr(m, 1, 3)
elif kind == "flat":
    t = [("pq", "qp")[A[0] % 2][i % 2] for i in range(m)]
    c = [min(top, 7)] * m
elif kind == "climb":
    # sizes grow, so all blocks are different but share beads
    t = [("xy", "yx")[A[0] % 2][i % 2] for i in range(m)]
    c = [min(i // 2 + 1, top) for i in range(m)]
elif kind == "fall":
    t = ["xy"[i % 2] for i in range(m)]
    c = [min((m - i + 1) // 2, top) for i in range(m)]
elif kind == "period":
    k = rng.randint(2, max(2, min(m, 6)))
    part = colours(k, "abc")
    if part[0] == part[-1]:
        part.append("d")
    size = arr(len(part), 1, 3)
    t = [part[i % len(part)] for i in range(m)]
    c = [size[i % len(part)] for i in range(m)]
    c[rng.randrange(m)] += rng.randint(0, 2)
elif kind == "spikes":
    t = ["ab"[i % 2] for i in range(m)]
    c = [rng.randint(1, 5) * 100 if rng.random() < 0.1 else 1 for _ in range(m)]
elif kind == "wide":
    t = colours(m, "abcdefghijklmnopqrstuvwxyz")
    c = arr(m, 1, top)
elif kind == "giant":
    # one block holds almost all beads
    t = colours(m, "abcde")
    c = arr(m, 1, 3)
    c[rng.randrange(m)] = 10**9 - 3 * m
elif kind == "huge":
    t = colours(m, "ab")
    c = arr(m, max(1, top - 2), top)
else:
    raise ValueError(kind)
print(m)
print("".join(t))
print(*c)
