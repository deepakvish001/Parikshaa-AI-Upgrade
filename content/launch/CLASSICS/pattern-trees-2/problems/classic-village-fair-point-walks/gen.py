import random
import sys

A = [int(x) if x.lstrip("-").isdigit() else x for x in sys.stdin.readline().split()]
rng = random.Random(A[0])


def arr(n, lo, hi):
    return [rng.randint(lo, hi) for _ in range(n)]


n, vals, form, want = A[1], A[2], A[3], A[4]
left = [0] * (n + 1)
right = [0] * (n + 1)
free = [(1, 0), (1, 1)]
spine = 1
for i in range(2, n + 1):
    if form == "random":
        p, side = free.pop(rng.randrange(len(free)))
    elif form == "deep":
        p, side = free.pop(rng.randrange(max(0, len(free) - 3), len(free)))
    elif form == "chain":
        p, side = i - 1, rng.randint(0, 1)
    elif form == "comb":
        p, side = spine, i % 2
        if side == 1:
            spine = i
    else:
        p, side = i // 2, i % 2
    (right if side else left)[p] = i
    free.append((i, 0))
    free.append((i, 1))
rng_of = {"pos": (1, 9), "tiny": (-1, 1), "mixed": (-9, 9), "same": (7, 7), "big": (-1000, 1000), "top": (900, 1000)}
lo, hi = rng_of[vals]
val = [0] + arr(n, lo, hi)
total = [0] * (n + 1)
depth = [0] * (n + 1)
total[1], depth[1] = val[1], 1
for i in range(1, n + 1):
    for c in (left[i], right[i]):
        if c:
            total[c] = total[i] + val[c]
            depth[c] = depth[i] + 1
ends = [i for i in range(1, n + 1) if not left[i] and not right[i]]
inner = [i for i in range(1, n + 1) if left[i] or right[i]]
if want == "none":
    target = 9999999
elif want == "inner" and inner:
    target = total[rng.choice(inner)]
else:
    target = total[rng.choice(ends)]
if sum(depth[i] for i in ends if total[i] == target) > 100000:
    target = 9999999
print(n, target)
print(*val[1:])
for i in range(1, n + 1):
    print(left[i], right[i])
