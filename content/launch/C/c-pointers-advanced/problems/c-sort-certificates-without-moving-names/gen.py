import random
import sys

A = [int(x) if x.lstrip("-").isdigit() else x for x in sys.stdin.readline().split()]
rng = random.Random(A[0])

_, n, kind = A
letters = "abcdefghijklmnopqrstuvwxyz"


def word(alpha, lo, hi):
    return "".join(rng.choice(alpha) for _ in range(rng.randint(lo, hi)))


if kind == "allsame":
    names = ["asha"] * n
elif kind == "few":
    pool = [word(letters, 1, 10) for _ in range(3)]
    names = [rng.choice(pool) for _ in range(n)]
elif kind == "prefix":
    names = ["a" * rng.randint(1, 10) for _ in range(n)]
elif kind == "tail":
    names = ["ravish" + word("ab", 1, 4) for _ in range(n)]
elif kind == "tiny":
    names = [word("ab", 1, 3) for _ in range(n)]
else:
    names = [word(letters, 1, 10) for _ in range(n)]
if kind == "sorted":
    names.sort()
if kind == "reversed":
    names.sort(reverse=True)
print(n)
for name in names:
    print(name)
