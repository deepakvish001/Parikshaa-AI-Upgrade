import random
import sys

A = [int(x) if x.lstrip("-").isdigit() else x for x in sys.stdin.readline().split()]
rng = random.Random(A[0])


def arr(n, lo, hi):
    return [rng.randint(lo, hi) for _ in range(n)]


# Args: seed n d top mode. mode 0: random; 1: falling; 2: only two levels, exactly d or d + 1 apart;
# 3: rising; 4: only 0 and top; 5: first half top, second half 0.
if A[4] >= 2:
    n, d, top, mode = A[1], A[2], A[3], A[4]
    print(n, d)
    if mode == 2:
        print(*[rng.choice([top, top - d, top - d - 1]) for _ in range(n)])
    elif mode == 3:
        print(*sorted(arr(n, 0, top)))
    elif mode == 4:
        print(*[rng.choice([0, top]) for _ in range(n)])
    else:
        print(*[top] * (n // 2) + [0] * (n - n // 2))
    sys.exit()
n, d, top, mode = A[1], A[2], A[3], A[4]
print(n, d)
if mode == 1:
    print(*[top - i * (top // n) for i in range(n)])
else:
    print(*arr(n, 0, top))
