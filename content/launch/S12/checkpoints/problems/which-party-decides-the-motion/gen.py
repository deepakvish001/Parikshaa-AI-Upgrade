import random
import sys

A = [int(x) if x.lstrip("-").isdigit() else x for x in sys.stdin.readline().split()]
rng = random.Random(A[0])


def arr(n, lo, hi):
    return [rng.randint(lo, hi) for _ in range(n)]


n, total, kind = A[1], A[2], A[3]
cuts = sorted(rng.sample(range(1, total), n - 1)) if n > 1 else []
w = [b - a for a, b in zip([0] + cuts, cuts + [total])]
if kind == "random":
    c = arr(n, 0, 100)
elif kind == "coin":
    c = [50] * n
elif kind == "sure":
    c = [rng.choice([100, 100, 0, 30]) for _ in range(n)]
elif kind == "allsure":
    c = [100] * n
elif kind == "never":
    c = [0] * n
elif kind == "giant":
    c = arr(n, 1, 99)
    if n > 1:
        big = total - (n - 1)
        w = [1] * (n - 1) + [big]
        rng.shuffle(w)
elif kind == "equal":
    w = [max(1, total // n)] * n
    c = arr(n, 1, 100)
else:
    c = [rng.choice([1, 99, 100]) for _ in range(n)]
S = sum(w)
where = rng.randrange(4)
if where == 0:
    T = 1
elif where == 1:
    T = S
elif where == 2:
    T = S // 2 + 1
else:
    T = rng.randint(1, S)
print(n, T)
for x, y in zip(w, c):
    print(x, y)
