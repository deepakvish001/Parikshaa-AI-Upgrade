import random
import sys

A = [int(x) if x.lstrip("-").isdigit() else x for x in sys.stdin.readline().split()]
rng = random.Random(A[0])

# Args: [seed, aim] builds a targeted anti test. aim is one of:
#   nosplit : the chairs would hold everyone only if families could be split
#   fewest  : the same number of people can be seated by few or by many families
#   greedy  : largest family first leaves chairs empty
#   none    : no family fits on either lawn
#   uneven  : one huge lawn and one tiny lawn
if isinstance(A[1], str):
    aim = A[1]
    n = 100
    if aim == "nosplit":
        a, b = 150, 149
        s = [rng.randint(76, 99) for _ in range(n)]
    elif aim == "fewest":
        a, b = 150, 150
        s = [rng.choice([1, 2]) for _ in range(n - 4)] + [75] * 4
    elif aim == "greedy":
        a, b = 100, 100
        s = [51, 51, 50, 50, 49, 49] + [rng.randint(120, 150) for _ in range(n - 6)]
        rng.shuffle(s)
    elif aim == "none":
        a, b = rng.randint(1, 60), rng.randint(1, 60)
        s = [rng.randint(61, 150) for _ in range(n)]
    else:
        a, b = 150, 3
        s = [rng.choice([2, 4, 7, 11]) for _ in range(n)]
    print(n, a, b)
    print(*s)
    sys.exit(0)


def arr(n, lo, hi):
    return [rng.randint(lo, hi) for _ in range(n)]


n, A_, B_, lo, hi = A[1], A[2], A[3], A[4], A[5]
print(n, A_, B_)
print(*arr(n, lo, hi))
