import random
import sys

A = [int(x) if x.lstrip("-").isdigit() else x for x in sys.stdin.readline().split()]
rng = random.Random(A[0])


# Args: seed n top kind. kind: up, friendly, any, max, chains, copies, apart, greedy.

def arr(n, lo, hi):
    return [rng.randint(lo, hi) for _ in range(n)]


n, top, kind = A[1], A[2], A[3]
if kind == "max":  # every batch equal and largest: the total passes 32 bits
    print(n)
    print(*[top] * n)
elif kind == "chains":  # a long light chain against a short heavy one, shuffled
    print(n)
    a = [2 ** k for k in range(17)]
    a += [rng.randint(top // 2 + 1, top) for _ in range(5)]
    a += [rng.choice([1, 2, 4, 8, 16]) for _ in range(n - len(a))]
    rng.shuffle(a)
    print(*a)
elif kind == "copies":  # many copies of small sizes beat a longer chain
    print(n)
    s = rng.randint(3, 9)
    a = [s] * (n - 16) + [2 ** k for k in range(1, 17)]
    rng.shuffle(a)
    print(*a)
elif kind == "apart":  # no size divides another: only copies count
    print(n)
    print(*arr(n, top // 2 + 1, top))
elif kind == "greedy":  # the largest size is a dead end for a greedy choice
    print(n)
    a = [199999] + [3 * 2 ** k for k in range(16)] + [rng.choice([5, 25, 125]) for _ in range(20)]
    a += [1] * (n - len(a))
    rng.shuffle(a)
    print(*a)
else:
    print(n)
    if kind == "up":
        print(*range(1, n + 1))
    elif kind == "friendly":
        base = [d for d in range(1, top + 1) if 720 % d == 0 or d % 12 == 0]
        print(*[rng.choice(base) for _ in range(n)])
    else:
        print(*arr(n, 1, top))
