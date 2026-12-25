import random
import sys

A = [int(x) if x.lstrip("-").isdigit() else x for x in sys.stdin.readline().split()]
rng = random.Random(A[0])

mode = A[1]


def route(p, lo, hi, speed):
    return [(rng.randint(lo, hi), rng.randint(-speed, speed), rng.randint(-speed, speed)) for _ in range(p)]


if mode in ("small", "tiny", "same", "uneven", "touch"):
    reach = rng.randint(0, 9)
    one = (rng.randint(-5, 5), rng.randint(-5, 5), route(rng.randint(1, 6), 1, 4, 2))
    two = (rng.randint(-5, 5), rng.randint(-5, 5), route(rng.randint(1, 6), 1, 4, 2))
    if mode == "tiny":
        reach = rng.randint(1, 3)
        one = (0, 0, route(rng.randint(1, 3), 1, 3, 1))
        two = (rng.randint(-3, 3), rng.randint(-3, 3), route(rng.randint(1, 3), 1, 3, 1))
    elif mode == "same":
        two = (one[0] + rng.randint(-4, 4), one[1], [(t, vx, vy) for t, vx, vy in one[2]] + route(2, 1, 4, 2))
    elif mode == "uneven":
        two = (two[0], two[1], route(rng.randint(8, 15), 2, 6, 2))
        one = (one[0], one[1], route(1, 1, 2, 2))
        if rng.randint(0, 1):
            one, two = two, one
    elif mode == "touch":
        reach = rng.randint(1, 6)
        one = (0, 0, [(rng.randint(1, 4), 0, 0)])
        two = (-rng.randint(1, 8), reach, [(rng.randint(2, 9), 2, 0), (rng.randint(1, 5), 0, -1)])
else:
    p, q = 30000, 30000
    reach = rng.randint(2000, 20000)
    if mode == "large":
        one = (rng.randint(-10000, 10000), rng.randint(-10000, 10000), route(p, 1, 3, 10))
        two = (rng.randint(-10000, 10000), rng.randint(-10000, 10000), route(q, 1, 3, 10))
    elif mode == "far":
        reach = 10**6
        one = (-10000, -10000, [(3, -10, rng.randint(-10, -8)) for _ in range(p)])
        two = (10000, 10000, [(3, 10, rng.randint(-10, 10)) for _ in range(q)])
    elif mode == "close":
        reach = 10**6
        one = (0, 0, route(p, 1, 3, 10))
        two = (1, 1, route(q, 1, 3, 10))
    elif mode == "shifted":
        one = (0, 0, [(3, rng.randint(-3, 10), rng.randint(-2, 2)) for _ in range(p)])
        two = (500, 0, [(1, rng.randint(-3, 10), rng.randint(-2, 2)) for _ in range(q)])
    else:
        one = (0, 0, [(90000, 1, 0)])
        two = (rng.randint(-100, 100), 50, route(q, 1, 3, 10))
print(reach)
for x, y, legs in (one, two):
    print(x, y, len(legs))
    for leg in legs:
        print(*leg)
