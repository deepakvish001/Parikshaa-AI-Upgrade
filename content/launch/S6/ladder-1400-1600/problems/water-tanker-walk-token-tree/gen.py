import random
import sys

A = [int(x) if x.lstrip("-").isdigit() else x for x in sys.stdin.readline().split()]
rng = random.Random(A[0])

n, mode, top = A[1], A[2], A[3]
values = rng.sample(range(1, top + 1), n)
if mode == "up":
    values.sort()
elif mode == "down":
    values.sort(reverse=True)
elif mode == "zig":
    values.sort()
    values = [values[i // 2] if i % 2 == 0 else values[n - 1 - i // 2] for i in range(n)]
elif mode == "near":
    values.sort()
    for i in range(n - 1):
        j = rng.randint(i, min(n - 1, i + 3))
        values[i], values[j] = values[j], values[i]
print(n)
print(*values)
