import random
import sys

# Args: seed n mode top (mode: any, up, down, zig, near, fork, lowfork, balanced)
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
elif mode in ("fork", "lowfork"):
    # two long chains that take tokens in turns, at the top or far below it
    base = n // 2 if mode == "lowfork" else 0
    mid = top // 2
    values = list(range(1, base + 1)) + [mid]
    i = 1
    while len(values) < n:
        values.append(mid - i)
        if len(values) < n:
            values.append(mid + i)
        i += 1
elif mode == "balanced":
    values.sort()
    queue, out = [(0, n)], []
    for lo, hi in queue:
        if lo < hi:
            m = (lo + hi) // 2
            out.append(values[m])
            queue += [(lo, m), (m + 1, hi)]
    values = out
print(n)
print(*values)
