# Args: seed n q mode. Prints one test: "n q", the n codes, then q lines "l r".
# Codes (0 <= code < 2^30):
#   random - any code; questions l <= r uniform
#   small  - codes 0..15, so many bits cancel; questions uniform
#   pow    - every code is a power of 2; questions uniform
#   pairs  - codes come in equal neighbouring pairs, so many answers are 0
#   top    - codes near 2^30 - 1 (all 30 bits used); questions uniform
#   wide   - any code; every question covers almost all lockers
#   point  - any code; every question is 1 locker, l == r
#   ends   - any code; questions touch locker 1 or locker n
import random
import sys

args = sys.stdin.readline().split()
seed, n, q = int(args[0]), int(args[1]), int(args[2])
mode = args[3] if len(args) > 3 else "random"
rng = random.Random(seed)
TOP = (1 << 30) - 1

if mode == "small":
    a = [rng.randint(0, 15) for _ in range(n)]
elif mode == "pow":
    a = [1 << rng.randint(0, 29) for _ in range(n)]
elif mode == "pairs":
    a = []
    while len(a) < n:
        v = rng.randint(0, TOP)
        a += [v, v]
    a = a[:n]
elif mode == "top":
    a = [TOP - rng.randint(0, 1000) for _ in range(n)]
else:
    a = [rng.randint(0, TOP) for _ in range(n)]

qs = []
for _ in range(q):
    if mode == "wide":
        k = max(1, min(10, n // 2))
        l, r = rng.randint(1, k), rng.randint(n - k + 1, n)
        if l > r:
            l, r = r, l
    elif mode == "point":
        l = r = rng.randint(1, n)
    elif mode == "ends":
        if rng.random() < 0.5:
            l, r = 1, rng.randint(1, n)
        else:
            l, r = rng.randint(1, n), n
    elif mode == "pairs" and n >= 2 and rng.random() < 0.6:
        # an even-length stretch starting on a pair boundary: the answer is 0
        l = 2 * rng.randint(0, (n - 2) // 2) + 1
        r = min(n, l + 2 * rng.randint(0, (n - l) // 2) + 1)
        if (r - l) % 2 == 0:
            r -= 1
        if r < l:
            r = l
    else:
        l, r = sorted((rng.randint(1, n), rng.randint(1, n)))
    qs.append(f"{l} {r}")
print(f"{n} {q}\n{' '.join(map(str, a))}\n" + "\n".join(qs))
