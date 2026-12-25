import random
import sys

A = [int(x) if x.lstrip("-").isdigit() else x for x in sys.stdin.readline().split()]
rng = random.Random(A[0])

n, q, kind = A[1], A[2], A[3]
big = 10**9
def day():
    if kind == "small":
        return rng.randint(-6, 6)
    if kind == "negative":
        return -rng.randint(1, 9)
    if kind == "spikes":
        return rng.choice((5, 5, 5, -9))
    if kind == "gain":
        return rng.randint(big - 100, big)
    if kind == "holes":
        return rng.choice((big, big, -big))
    if kind == "sinks":
        return rng.choice((1, 2, 3, -20, 0))
    return rng.randint(-big, big)
a = [day() for _ in range(n)]
print(n, q)
print(*a)
for t in range(q):
    if t < q - 1 and rng.random() < 0.3:
        print(1, rng.randint(1, n), day())
    else:
        l = rng.randint(1, n)
        r = rng.randint(l, n)
        if n > 100 and kind != "mix":
            l, r = rng.randint(1, 3), n - rng.randint(0, 2)
        print(2, l, r)
