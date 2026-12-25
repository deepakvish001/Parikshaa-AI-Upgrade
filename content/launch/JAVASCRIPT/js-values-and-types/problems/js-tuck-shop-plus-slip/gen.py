import random
import sys

A = [int(x) if x.lstrip("-").isdigit() else x for x in sys.stdin.readline().split()]
rng = random.Random(A[0])

import json
kind = A[3]
q = A[1]
total = A[2]
def num():
    return rng.randint(-1000, 1000) if rng.random() < 0.5 else rng.randint(-5, 9)
def text():
    s = str(rng.randint(0, 9999 if rng.random() < 0.3 else 20))
    if len(s) < 4 and rng.random() < 0.2:
        s = "0" + s
    return s
def slip(k):
    if kind == "numbers":
        return [num() for _ in range(k)]
    if kind == "texts":
        return [text() for _ in range(k)]
    if kind == "late":
        a = [num() for _ in range(k)]
        a[-1] = text()
        return a
    if kind == "early":
        a = [num() for _ in range(k)]
        a[0] = text()
        return a
    p = 0.15 if kind == "few" else 0.5
    return [text() if rng.random() < p else num() for _ in range(k)]
print(q)
left = total
for i in range(q):
    k = min(200, left - (q - 1 - i))
    if i < q - 1:
        k = rng.randint(1, max(1, min(k, 2 * total // q)))
    left -= k
    print(json.dumps(slip(max(1, k)), separators=(",", ":")))
