import random
import sys

A = [int(x) if x.lstrip("-").isdigit() else x for x in sys.stdin.readline().split()]
rng = random.Random(A[0])

kind = A[1]
items = []
for _ in range(10 if kind != "small" else rng.randint(3, 10)):
    if kind == "small":
        items.append((rng.randint(1, 60), rng.randint(0, 70)))
    elif kind == "shared":
        p = rng.choice([2, 3, 5])
        m = p ** rng.randint(1, 4) * rng.choice([1, 7, 11, 13])
        items.append((m, p * rng.randint(1, 9)))
    elif kind == "powers":
        p = rng.choice([2, 3, 5, 7])
        e = {2: 9, 3: 6, 5: 4, 7: 3}[p]
        m = p ** rng.randint(2, e)
        items.append((m, rng.choice([1, p - 1, p + 1, m - 1, p * p + 1, rng.randint(0, m)])))
    elif kind == "mixed":
        items.append((rng.choice([360, 720, 1001, 1024, 2310, 4096, 5040]), rng.randint(0, 40)))
    elif kind == "any":
        items.append((rng.randint(10**11, 10**12), rng.randint(0, 10**12)))
    elif kind == "rich":
        items.append((rng.choice([963761198400, 698377680000, 735134400000]), rng.choice([29, 31, 37, 999999999989, 1])))
    elif kind == "prime":
        items.append((rng.choice([999999999989, 999999999961, 999966000289, 999983 * 999979]), rng.randint(2, 10**12)))
    else:
        items.append((rng.choice([2**39, 3**25, 5**17, 7**14, 1000000000000]), rng.choice([3, 7, 11, 2, 10, 999999999999])))
print(len(items))
for m, a in items:
    print(m, a)
