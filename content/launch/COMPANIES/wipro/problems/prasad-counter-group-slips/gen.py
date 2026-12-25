import random
import sys

A = [int(x) if x.lstrip("-").isdigit() else x for x in sys.stdin.readline().split()]
rng = random.Random(A[0])


def perm(n):
    p = list(range(1, n + 1))
    rng.shuffle(p)
    return p


q, k, kind = A[1], A[2], A[3]
print(q, k)
top = 10**9
if kind in ("few", "drain", "bursts"):
    groups = [rng.randint(1, top) for _ in range(rng.choice([1, 2, 3]))]
names = perm(q)
for i in range(q):
    if kind == "few":
        print("S" if rng.random() < 0.4 else f"J {rng.choice(groups)}")
    elif kind == "drain":
        print("S" if rng.random() < 0.55 else f"J {rng.choice(groups)}")
    elif kind == "bursts":
        print("S" if (i // 4) % 2 else f"J {groups[(i // 8) % len(groups)]}")
    elif kind == "mixed":
        print("S" if rng.random() < 0.3 else f"J {rng.randint(1, max(2, q // 8))}")
    elif kind == "distinct":
        print("S" if i >= q - 1000 else f"J {names[i]}")
    elif kind == "big":
        print("S" if rng.random() < 0.3 else f"J {rng.randint(1, 500)}")
    elif kind == "onegroup":
        print("S" if i % 3 == 2 else "J 1000000000")
    elif kind == "noserve":
        print(f"J {rng.randint(1, 20)}")
