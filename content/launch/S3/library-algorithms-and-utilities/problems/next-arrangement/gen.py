# Args: seed n mode. Prints one test: n, then the n colour codes of the current arrangement.
# Modes:
#   random   - codes anywhere in 1..10^6
#   small    - codes 1..4 (many copies; the brute checks these)
#   dup      - codes 1..3 with long runs of equal codes next to each other
#   last     - codes in non-increasing order: the last arrangement, so the answer wraps
#   sorted   - codes in non-decreasing order: the first arrangement
#   nearlast - non-increasing except the first 2 codes, so the pivot is at the very front
#   tail     - random, then the last 2 codes in rising order, so the pivot is at n - 2
#   anti     - n different codes in falling order (walking through every arrangement is hopeless)
import random
import sys

args = sys.stdin.readline().split()
seed, n = int(args[0]), int(args[1])
mode = args[2] if len(args) > 2 else "random"
rng = random.Random(seed)
M = 10**6
if mode == "small":
    a = [rng.randint(1, 4) for _ in range(n)]
elif mode == "dup":
    a = []
    while len(a) < n:
        a += [rng.randint(1, 3)] * rng.randint(1, 4)
    a = a[:n]
elif mode == "anti":
    a = sorted(rng.sample(range(1, M + 1), n), reverse=True)
else:
    a = [rng.randint(1, M) for _ in range(n)]
if mode == "last":
    a.sort(reverse=True)
elif mode == "sorted":
    a.sort()
elif mode == "nearlast":
    a.sort(reverse=True)
    if n >= 2 and a[0] != a[-1]:
        k = next(i for i in range(n) if a[i] != a[0])
        a[0], a[k] = a[k], a[0]
elif mode == "tail" and n >= 2:
    x, y = sorted(a[-2:])
    if x == y:
        y = min(M, x + 1) if x < M else x
        x = y - 1 if y > 1 else x
    a[-2], a[-1] = x, y
print(n)
print(" ".join(map(str, a)))
