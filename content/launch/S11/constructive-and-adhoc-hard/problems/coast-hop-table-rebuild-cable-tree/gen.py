import random
import sys

A = [int(x) if x.lstrip("-").isdigit() else x for x in sys.stdin.readline().split()]
rng = random.Random(A[0])

seed, k, deep, kind = A
if kind == "noise":
    d = [[0] * k for _ in range(k)]
    for i in range(k):
        for j in range(i):
            d[i][j] = d[j][i] = rng.randint(1, deep)
else:
    if k == 2:
        d = [[0, 0], [0, 0]]
        d[0][1] = d[1][0] = deep if kind in ("fan", "comb") else rng.randint(1, deep)
    else:
        depth = [0] * k
        depth[1] = deep if kind in ("fan", "comb") else rng.randint(2, deep)
        same = [[0] * k for _ in range(k)]
        for x in range(2, k):
            y = rng.randint(1, x - 1)
            if kind == "fan":
                t = 1
                depth[x] = deep
            elif kind == "comb":
                y = x - 1
                t = min(depth[y] - 1, max(1, x * (deep - 2) // k))
                depth[x] = deep
            elif kind == "star":
                t = 1
                depth[x] = 2
                depth[1] = 2
            else:
                t = rng.randint(1, depth[y] - 1)
                depth[x] = rng.randint(t + 1, deep)
            for z in range(1, x):
                same[x][z] = same[z][x] = t if z == y else min(t, same[y][z])
        d = [[0] * k for _ in range(k)]
        for x in range(1, k):
            d[0][x] = d[x][0] = depth[x]
            for z in range(1, x):
                d[x][z] = d[z][x] = depth[x] + depth[z] - 2 * same[x][z]
    if kind in ("odd", "up2", "down2", "inner", "fork") and k >= 3:
        x = k - 1
        y = rng.randint(1, k - 2)
        a, b = d[0][x], d[0][y]
        new = d[x][y]
        if kind == "odd":
            new += rng.choice([-1, 1])
        elif kind == "up2":
            new += 2
        elif kind == "down2":
            new -= 2
        elif kind == "inner":
            new = abs(a - b)
        else:
            new = a + b
        if 1 <= new <= 150:
            d[x][y] = d[y][x] = new
print(k)
for row in d:
    print(*row)
