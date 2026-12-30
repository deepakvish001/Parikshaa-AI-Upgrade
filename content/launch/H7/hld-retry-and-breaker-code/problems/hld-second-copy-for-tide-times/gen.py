import random
import sys

A = [int(x) if x.lstrip("-").isdigit() else x for x in sys.stdin.readline().split()]
rng = random.Random(A[0])

seed, n, delay, bad, kind = A[0], A[1], A[2], A[3], A[4]
def ms():
    if kind == "tie":
        return rng.choice([delay, delay, 2 * delay, rng.randint(1, 2 * delay)])
    if kind == "slow":
        return rng.choice([rng.randint(1, delay), rng.randint(delay, 5 * delay)])
    return rng.randint(1, 2 * delay + 2)
def reply():
    return "bad" if rng.randrange(100) < bad else str(rng.choice([0, rng.randint(-60, 400)]))
print(n + 1)
print(delay)
now = 0
for i in range(n):
    first, second = ms(), ms()
    if kind == "tie" and first > delay and rng.random() < 0.6:
        second = first - delay
    print(f"b{i + 1}", now, min(first, 5000), reply(), min(second, 5000), reply())
    now += rng.choice([0, 0, 1, delay // 2, delay])
