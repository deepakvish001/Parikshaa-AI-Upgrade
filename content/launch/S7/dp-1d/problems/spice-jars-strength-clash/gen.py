import random
import sys

A = [int(x) if x.lstrip("-").isdigit() else x for x in sys.stdin.readline().split()]
rng = random.Random(A[0])


def arr(n, lo, hi):
    return [rng.randint(lo, hi) for _ in range(n)]


# Args: seed max n d | seed step n d | seed greedy n d | seed wide n d  (or: seed n d high)
if isinstance(A[1], str):
    mode = A[1]
    n, d = A[2], A[3]
    if mode == "max":  # the largest possible total
        s = [100000] * n
    elif mode == "step":  # neighbouring strengths differ by exactly d
        s = [d * rng.randint(1, 100000 // d) for _ in range(n)]
    elif mode == "greedy":  # the middle strength is biggest alone, the two sides win together
        s = []
        base = 1
        while base + 2 * d <= 100000 and len(s) + 7 <= n:
            s += [base] * 2 + [base + d] * 3 + [base + 2 * d] * 2
            base += 3 * d + 1
        n = len(s)
        rng.shuffle(s)
    else:  # wide: d is huge, only the two far ends may go together
        s = [1, 100000] + [rng.randint(2, 99999) for _ in range(n - 2)]
        rng.shuffle(s)
    print(n, d)
    print(*s)
    sys.exit(0)

n, d, high = A[1], A[2], A[3]
print(n, d)
print(*arr(n, 1, high))
