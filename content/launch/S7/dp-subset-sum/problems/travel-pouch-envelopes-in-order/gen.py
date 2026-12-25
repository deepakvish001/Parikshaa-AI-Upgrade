import random
import sys

# Args: seed n c hi reachable   random envelopes
#       seed MODE               aimed shapes:
#   full     every envelope is worth exactly c, so each day has one legal move
#   ones     c is 1000 and every envelope is 1, so the count is far past 64 bits
#   stuck    one day in the middle fits neither way, so the answer is 0
#   parity   t has the wrong parity, so no plan ends there
#   tight    weights near half of c, so both ends of the pouch are hit often

A = [int(x) if x.lstrip("-").isdigit() else x for x in sys.stdin.readline().split()]
rng = random.Random(A[0])


def arr(n, lo, hi):
    return [rng.randint(lo, hi) for _ in range(n)]


if isinstance(A[1], str):
    if A[1] == "full":
        c = rng.randint(400, 1000)
        n = 2 * rng.randint(50, 100)
        t, w = 0, [c] * n
    elif A[1] == "ones":
        c, n = 1000, 200
        t, w = 2 * rng.randint(0, 20), [1] * n
    elif A[1] == "stuck":
        c, n = 10, 200
        w = [1] * n
        w[rng.randint(50, 150)] = rng.randint(11, 1000)
        t = 0
    elif A[1] == "parity":
        c, n = 1000, 200
        w = arr(n, 1, 9)
        t = 2 * rng.randint(0, 100) + (sum(w) + 1) % 2
    else:
        c, n = 2 * rng.randint(3, 6), 200
        w = [rng.choice([c // 2, c // 2, c]) for _ in range(n)]
        t = c // 2 * (sum(x == c // 2 for x in w) % 2)
    print(n, c, t)
    print(*w)
    sys.exit()

n, c, hi = A[1], A[2], A[3]
w = arr(n, 1, hi)
money = 0
for x in w:
    ups = [u for u in (money + x, money - x) if 0 <= u <= c]
    money = rng.choice(ups) if ups else money
print(n, c, money if A[4] else rng.randint(0, c))
print(*w)
