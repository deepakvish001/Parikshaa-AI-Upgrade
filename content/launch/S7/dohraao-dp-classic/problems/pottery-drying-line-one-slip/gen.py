import random
import sys

A = [int(x) if x.lstrip("-").isdigit() else x for x in sys.stdin.readline().split()]
rng = random.Random(A[0])

# Args: [seed, aim] builds a targeted anti test. aim is one of:
#   equal   : only three heights, so equal neighbours must not count as rising
#   allsame : one height, the answer is 2
#   halves  : two long rising runs, the second one starting low: every pot counts
#   falling : strictly falling heights, the answer is 2
#   decoy   : the longest rising run cannot be extended, two shorter runs win
#   saw     : many short rising teeth
if isinstance(A[1], str):
    aim = A[1]
    n = 2000
    if aim == "equal":
        a = [rng.randint(1, 3) for _ in range(n)]
    elif aim == "allsame":
        a = [rng.randint(1, 10**9)] * n
    elif aim == "halves":
        cut = rng.randint(700, 1300)
        a = list(range(5000, 5000 + cut)) + list(range(1, n - cut + 1))
    elif aim == "falling":
        a = list(range(10**9, 10**9 - n, -1))
    elif aim == "decoy":
        low = list(range(1, 501))
        high = list(range(1, 501))
        mid = list(range(10000, 10800))
        a = mid + low + high + [0 + 1] * (n - 1800)
    else:
        a = [(i % 5) * 1000 + rng.randint(1, 999) for i in range(n)]
    print(len(a))
    print(*a)
    sys.exit(0)


def arr(n, lo, hi):
    return [rng.randint(lo, hi) for _ in range(n)]


n, hi, shape = A[1], A[2], A[3]
a = arr(n, 1, hi)
if shape == 1:
    a.sort()
if shape == 2:
    half = n // 2
    a = sorted(a[:half]) + sorted(a[half:])
print(n)
print(*a)
