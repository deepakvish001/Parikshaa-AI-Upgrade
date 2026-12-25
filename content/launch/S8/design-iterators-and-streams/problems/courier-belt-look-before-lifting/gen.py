import random
import sys

# Args: seed n q [mode]
#   (none)  random operations
#   peeks   long runs of peek and has_next before each next
#   tail    look at a parcel, ask has_next, take it; goes on past the last one
#   front   a full belt taken almost entirely with next

A = [int(x) if x.lstrip("-").isdigit() else x for x in sys.stdin.readline().split()]
rng = random.Random(A[0])


def arr(n, lo, hi):
    return [rng.randint(lo, hi) for _ in range(n)]


n, q = A[1], A[2]
mode = A[3] if len(A) > 3 else ""
print(n, q)
if n > 0:
    print(*arr(n, 1, 10**9 if n > 100 else 50))
if mode == "peeks":
    ops = []
    while len(ops) < q:
        ops += [rng.choice(["peek", "has_next"]) for _ in range(rng.randint(2, 9))] + ["next"]
    print(*ops[:q], sep="\n")
    sys.exit()
if mode == "tail":
    ops = ["has_next", "peek", "has_next", "next", "has_next", "next"] * (q // 6 + 1)
    print(*ops[:q], sep="\n")
    sys.exit()
if mode == "front":
    for i in range(q):
        print("next" if rng.random() < 0.95 else rng.choice(["peek", "has_next"]))
    sys.exit()
for _ in range(q):
    print(rng.choice(["peek", "next", "next", "has_next"]))
