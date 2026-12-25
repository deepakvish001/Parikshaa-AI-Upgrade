import random
import sys

A = [int(x) if x.lstrip("-").isdigit() else x for x in sys.stdin.readline().split()]
rng = random.Random(A[0])

kind = A[1]
if kind == "small":
    n = rng.randint(1, 7)
    k = rng.randint(1, n)
    cuts = sorted(rng.sample(range(1, n), k - 1))
    s = [y - x for x, y in zip([0] + cuts, cuts + [n])]
elif kind == "ones":
    s = [1] * A[2]
elif kind == "random":
    n = A[2]
    k = rng.randint(max(2, n // 2), n)
    cuts = sorted(rng.sample(range(1, n), k - 1))
    s = [y - x for x, y in zip([0] + cuts, cuts + [n])]
elif kind == "star":
    s = [A[2]] + [1] * (40 - A[2])
else:
    s = [A[2]] * (40 // A[2])
rng.shuffle(s)
print(len(s))
print(*s)
