import random
import sys

A = [int(x) if x.lstrip("-").isdigit() else x for x in sys.stdin.readline().split()]
rng = random.Random(A[0])

k, q, total, kind = A[1], A[2], A[3], A[4]
lists = [[] for _ in range(k)]
for _ in range(total):
    i = k - 1 if kind == "last" else rng.randrange(k)
    lists[i].append(rng.randint(1, 10**6 if k > 100 else 99))
print(k, q)
for part in lists:
    print(len(part), *part)
for _ in range(q):
    if kind != "last" and rng.random() < 0.15:
        print("mute", rng.randint(1, k))
    else:
        print("next")
