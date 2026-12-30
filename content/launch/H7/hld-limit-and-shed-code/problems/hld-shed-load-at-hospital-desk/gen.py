import random
import sys

A = [int(x) if x.lstrip("-").isdigit() else x for x in sys.stdin.readline().split()]
rng = random.Random(A[0])

seed, n, size, patience, kind = A[0], A[1], A[2], A[3], A[4]
out, now, k = [], 0, 0
for _ in range(n):
    if kind == "burst":
        now += rng.choice([0, 0, 0, 0, 1, max(1, patience // 3) if rng.random() < 0.3 else 0])
    elif kind == "old":
        now += rng.choice([0, 1, 1, max(1, patience // max(1, size)), max(1, patience // 2) if rng.random() < 0.3 else 1])
    else:
        now += rng.choice([0, 0, 1])
    now = min(now, 10**6)
    if rng.random() < (0.25 if kind != "calm" else 0.45):
        out.append(f"take {now}")
    else:
        k += 1
        level = rng.choice([1, 2, 2, 3, 3, 4, 4, 5, 5]) if kind != "calm" else rng.choice([2, 3])
        out.append(f"add {now} r{k} {level}")
print(n + 1)
print(size, patience)
print("\n".join(out))
