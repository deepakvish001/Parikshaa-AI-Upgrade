import random
import sys

A = [int(x) if x.lstrip("-").isdigit() else x for x in sys.stdin.readline().split()]
rng = random.Random(A[0])

import datetime
t, total, kind = A[1], A[2], A[3]
base = datetime.datetime(2023, 12, 25)
fmt = "%Y-%m-%d %H:%M"
def run():
    start = base + datetime.timedelta(minutes=rng.randint(0, 120 * 1440))
    if kind == "oneday":
        start = base + datetime.timedelta(minutes=rng.randint(0, 1439))
    if kind == "night":
        start = start.replace(hour=23, minute=rng.randint(50, 59))
    top = {"short": 600, "long": 20 * 1440, "night": 30, "oneday": 4000}.get(kind, 3000)
    end = start + datetime.timedelta(minutes=rng.randint(0, top))
    return start.strftime(fmt) + " " + end.strftime(fmt)
print(t)
left = total
for i in range(t):
    k = left // (t - i)
    if t > 1:
        k = rng.randint(0, min(left, 2 * k))
    left -= k
    print(k)
    for _ in range(k):
        print(run())
