import random
import sys

A = [int(x) if x.lstrip("-").isdigit() else x for x in sys.stdin.readline().split()]
rng = random.Random(A[0])

FONT = ["111101101101111", "010110010010111", "111001111100111", "111001111001111", "101101111001001"]
seed, K, H, W, n, m, kind = A
print(K, H, W, n, m)
known = [i % K for i in range(n)]
rng.shuffle(known)
for i in range(n + m):
    d = known[i] if i < n else rng.randrange(K)
    top, left = rng.randint(0, H - 5), rng.randint(0, W - 3)
    if kind == "same" and i >= n:
        d = K - 1
    row = []
    for r in range(H):
        for c in range(W):
            ink = 0 <= r - top < 5 and 0 <= c - left < 3 and FONT[d][(r - top) * 3 + c - left] == "1"
            if kind == "clean":
                v = 9 if ink else 0
            elif kind == "pale":
                v = rng.randint(5, 6) if ink else rng.randint(2, 3)
            elif rng.random() < 0.02:
                v = rng.randint(0, 9)
            else:
                v = rng.randint(5, 9) if ink else rng.randint(0, 3)
            row.append(str(v))
    print(("%d " % d if i < n else "") + "".join(row))
