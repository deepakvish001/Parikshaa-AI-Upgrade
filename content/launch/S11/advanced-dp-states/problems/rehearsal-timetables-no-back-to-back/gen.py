import random
import sys

A = [int(x) if x.lstrip("-").isdigit() else x for x in sys.stdin.readline().split()]
rng = random.Random(A[0])

kind = A[2]
n = A[1]
def made(n, top, m):
    left = [top] * n
    last = set()
    size = []
    for _ in range(m):
        free = [i for i in range(n) if left[i] and i not in last]
        if not free:
            last = set()
            free = [i for i in range(n) if left[i]]
            if not free:
                break
            break
        d = rng.randint(1, min(3, len(free)))
        rng.shuffle(free)
        free.sort(key=lambda i: -left[i])
        chosen = free[:d]
        for i in chosen:
            left[i] -= 1
        last = set(chosen)
        size.append(d)
    return [top - v for v in left], size
if kind == "made":
    need, size = made(n, 3, rng.randint(2, 3 * n))
elif kind == "twos":
    need, size = made(n, 2, rng.randint(2, 2 * n))
elif kind == "threes":
    # every actor needs three evenings
    need = [3] * n
    total = 3 * n
    size = []
    while total:
        d = min(total, rng.choice([1, 2, 2, 3]))
        size.append(d)
        total -= d
elif kind == "ones":
    need = [1] * n
    size = []
    total = n
    while total:
        d = min(total, rng.randint(1, 3))
        size.append(d)
        total -= d
else:
    need = [rng.randint(0, 3) for _ in range(n)]
    total = sum(need) or 1
    size = []
    while total > 0:
        d = min(total, rng.randint(1, 3))
        size.append(d)
        total -= d
    if kind == "mismatch":
        size[0] = size[0] % 3 + 1
if not size:
    size = [1]
print(n, len(size))
print(*need)
print(*size)
