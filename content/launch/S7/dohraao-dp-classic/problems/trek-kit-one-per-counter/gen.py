import random
import sys

A = [int(x) if x.lstrip("-").isdigit() else x for x in sys.stdin.readline().split()]
rng = random.Random(A[0])

# Args: seed c B k price mode
# mode 0: 1..k random items per counter; 1: k random items per counter
# mode 2: B is exactly the cheapest choice; 3: B is one rupee less, so -1
# mode 4: half the counters sell only costly items of comfort 0
# mode 5: each counter has one cheap good item among costly weak ones
c, B, k, price = A[1], A[2], A[3], A[4]
if A[5] >= 2:
    rows = []
    for i in range(c):
        if A[5] == 4 and i % 2:
            items = [(rng.randint(price // 2 + 1, price), 0) for _ in range(k)]
        elif A[5] == 5:
            items = [(rng.randint(1, 3), rng.randint(90, 100))]
            items += [(rng.randint(price // 2, price), rng.randint(0, 40)) for _ in range(k - 1)]
        else:
            items = [(rng.randint(1, price), rng.randint(0, 100)) for _ in range(k)]
        rng.shuffle(items)
        rows.append(items)
    if A[5] in (2, 3):
        B = sum(min(p for p, h in r) for r in rows) - (A[5] - 2)
    print(c, B)
    for r in rows:
        print(len(r), *[x for item in r for x in item])
    sys.exit()
print(c, B)
for _ in range(c):
    n = k if A[5] else rng.randint(1, k)
    row = [n]
    for _ in range(n):
        row += [rng.randint(1, price), rng.randint(0, 100)]
    print(*row)
