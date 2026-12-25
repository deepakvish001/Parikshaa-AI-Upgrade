import random
import sys

# Args: seed n lo hi            random lengths
#       seed MODE               aimed shapes:
#   giant   many short strips and a few long ones that cannot all be balanced
#   parity  every length even except one odd strip, which must stay out
#   climb   all long strips of one size first, so the difference climbs very high
#   powers  doubling lengths with a few copies, so only the copies can be used

A = [int(x) if x.lstrip("-").isdigit() else x for x in sys.stdin.readline().split()]
rng = random.Random(A[0])


def arr(n, lo, hi):
    return [rng.randint(lo, hi) for _ in range(n)]


if isinstance(A[1], str):
    if A[1] == "giant":
        s = arr(rng.randint(12, 20), 1, 3) + [100] * rng.choice([3, 5, 7])
        rng.shuffle(s)
    elif A[1] == "parity":
        s = [2 * x for x in arr(98, 1, 50)] + [2 * rng.randint(0, 49) + 1]
        rng.shuffle(s)
    elif A[1] == "climb":
        a = rng.randint(92, 100)
        s = [a] * 25 + [a - rng.randint(1, 7)] * 25
    else:
        s = [1, 2, 4, 8, 16, 32, 64] + rng.sample([4, 8, 16, 32, 64], 2)
        rng.shuffle(s)
    print(len(s))
    print(*s)
    sys.exit()

n, lo, hi = A[1], A[2], A[3]
print(n)
print(*arr(n, lo, hi))
