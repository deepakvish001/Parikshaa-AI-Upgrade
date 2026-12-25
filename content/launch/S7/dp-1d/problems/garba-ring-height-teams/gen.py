import random
import sys

A = [int(x) if x.lstrip("-").isdigit() else x for x in sys.stdin.readline().split()]
rng = random.Random(A[0])


def arr(n, lo, hi):
    return [rng.randint(lo, hi) for _ in range(n)]


n, k, high = A[1], A[2], A[3]
# Args: seed n k high [mode offset]
# mode 0: random heights
# mode 1: teams of k equal heights, the first one starting offset places before dancer 0
# mode 2: nearly equal pairs, shifted so that one pair crosses the join
# mode 3: heights rise all round the ring
mode = A[4] if len(A) > 4 else 0
print(n, k)
if mode == 1:
    line = []
    while len(line) < n:
        line += [rng.randint(1, high)] * k
    line = line[:n]
    h = line[A[5]:] + line[: A[5]]
elif mode == 2:
    line = []
    while len(line) < n:
        x = rng.randint(1, high - 1)
        line += [x, x + 1]
    h = line[1:n] + line[:1]
elif mode == 3:
    h = sorted(arr(n, 1, high))
else:
    h = arr(n, 1, high)
print(*h)
