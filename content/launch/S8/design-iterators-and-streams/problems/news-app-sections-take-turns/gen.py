import random
import sys

# Args: k q total kind, after the seed
#   random  stories spread at random, some sections muted
#   last    every story is in the last section
#   hush    one story each, the last section holds the rest; all others are muted first
#   twice   mutes come often, many of them for a section already muted
#   drain   read on long after the lists are empty, muting along the way

A = [int(x) if x.lstrip("-").isdigit() else x for x in sys.stdin.readline().split()]
rng = random.Random(A[0])

k, q, total, kind = A[1], A[2], A[3], A[4]
if kind == "hush":
    lists = [[rng.randint(1, 10**6)] for _ in range(k - 1)]
    lists.append([rng.randint(1, 10**6) for _ in range(total - k + 1)])
    print(k, q)
    for part in lists:
        print(len(part), *part)
    for i in range(q):
        print(f"mute {i + 1}" if i < k - 1 else "next")
    sys.exit()
if kind in ("twice", "drain"):
    lists = [[] for _ in range(k)]
    for _ in range(total):
        lists[rng.randrange(k)].append(rng.randint(1, 99))
    print(k, q)
    for part in lists:
        print(len(part), *part)
    share = 0.35 if kind == "twice" else 0.02
    for _ in range(q):
        print(f"mute {rng.randint(1, k)}" if rng.random() < share else "next")
    sys.exit()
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
