import random
import sys

A = [int(x) if x.lstrip("-").isdigit() else x for x in sys.stdin.readline().split()]
rng = random.Random(A[0])


def perm(n):
    p = list(range(1, n + 1))
    rng.shuffle(p)
    return p


n, m, kind = A[1], A[2], A[3]
letters = "abcdefghijklmnopqrstuvwxyz"
if kind in ("two", "chain_back"):
    letters = "ab"
elif kind == "three":
    letters = "abc"
s = [rng.choice(letters) for _ in range(n)]
if kind == "same":
    s = ["q"] * n
elif kind == "reversed":
    s = sorted(s, reverse=True)
elif kind == "sorted":
    s = sorted(s)
elif kind in ("chain_back", "chain", "star"):
    s = sorted(s, reverse=True)
order = perm(n)
ps = []
if kind in ("random", "two", "three", "same", "sorted", "reversed"):
    ps = [(rng.randint(1, n), rng.randint(1, n)) for _ in range(m)]
elif kind == "chain":
    ps = [(i, i + 1) for i in range(1, n)][:m]
elif kind == "chain_back":
    ps = [(i, i + 1) for i in range(n - 1, 0, -1)][:m]
elif kind == "star":
    ps = [(n, i) for i in range(1, n)][:m]
elif kind == "shuffled_chain":
    ps = [(order[i], order[i + 1]) for i in range(n - 1)][:m]
    rng.shuffle(ps)
elif kind == "merge":
    step = 1
    while step < n and len(ps) < m:
        for i in range(0, n - step, 2 * step):
            ps.append((i + 1, i + step + 1))
        step *= 2
    ps = ps[:m]
elif kind == "islands":
    ps = []
    for _ in range(m):
        a = rng.randint(1, n)
        ps.append((a, min(n, a + rng.choice([0, 2, 4]))))
print("".join(s))
print(len(ps))
for a, b in ps:
    print(a, b)
