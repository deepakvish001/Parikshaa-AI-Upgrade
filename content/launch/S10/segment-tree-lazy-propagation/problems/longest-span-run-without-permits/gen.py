import random
import sys

A = [int(x) if x.lstrip("-").isdigit() else x for x in sys.stdin.readline().split()]
rng = random.Random(A[0])

kind = A[1]
if kind in ("big", "ends", "tiny", "toggle"):
    n, q = 100000, 30000
else:
    n, q = A[2], A[3]
print(n, q)
open_list = []
for i in range(q):
    l = rng.randint(1, n)
    r = rng.randint(l, n)
    if kind in ("big", "ends"):
        l = rng.randint(1, 3)
        r = n - rng.randint(0, 2)
    if kind == "tiny":
        r = min(n, l + rng.randint(0, 3))
    if kind == "short":
        r = min(n, l + rng.randint(0, 1))
    if kind == "big":
        t = 3 if i % 2 else 1
    else:
        t = rng.choice([1, 1, 2, 3, 3])
    if kind in ("toggle", "cycle"):
        t = [1, 3, 2, 3][i % 4]
    if i == q - 1:
        t = 3
    if t == 2:
        if not open_list:
            t = 1
        else:
            k = rng.randrange(len(open_list))
            open_list[k], open_list[-1] = open_list[-1], open_list[k]
            l, r = open_list.pop()
    if t == 1:
        open_list.append((l, r))
    if t == 3 and kind in ("big", "ends", "full"):
        l, r = 1, n
    print(t, l, r)
