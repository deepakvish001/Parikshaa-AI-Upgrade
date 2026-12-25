import random
import sys

A = [int(x) if x.lstrip("-").isdigit() else x for x in sys.stdin.readline().split()]
rng = random.Random(A[0])

n, kind = A[1], A[2]
print(n)
for _ in range(n):
    ln = {"short": rng.randint(1, 4), "exact": 10, "long": rng.randint(11, 20)}.get(kind, rng.randint(1, 14))
    name = "".join(rng.choice("abcdefghijKLMNOP") for _ in range(ln))
    seat = {"short": rng.randint(1, 99), "exact": rng.randint(1000, 9999), "long": rng.randint(10000, 100000)}.get(kind, rng.randint(1, 3000))
    cents = {"short": rng.randint(0, 999), "exact": rng.randint(10000000, 99999999), "long": rng.randint(90000000, 100000000), "whole": rng.randint(0, 5000) * 100}.get(kind, rng.randint(0, 500000))
    fare = "%d" % (cents // 100) if cents % 100 == 0 else "%d.%02d" % (cents // 100, cents % 100)
    print(name, seat, fare)
