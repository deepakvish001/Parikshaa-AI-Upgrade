import random
import sys

A = [int(x) if x.lstrip("-").isdigit() else x for x in sys.stdin.readline().split()]
rng = random.Random(A[0])

t, total, kind = A[1], A[2], A[3]
def entry():
    d, m, y = rng.randint(1, 28), rng.randint(1, 12), rng.choice([2023, 2024, 2025])
    if kind == "ends":
        d = rng.randint(27, 31)
    if kind == "swap":
        d, m = rng.randint(1, 12), rng.randint(1, 12)
    r = rng.randint(1, 100)
    if kind == "clean":
        r = 100
    if kind == "junk":
        r = rng.randint(1, 40)
    if r <= 5:
        return "%04d-%02d-%02d" % (y, m, d)
    if r <= 10:
        return "%d/%d/%d" % (m, rng.randint(13, 28), y)
    if r <= 15:
        return rng.choice(["-", "NA", "pending", "0/1/2024", "1/0/2024", "12/2024", "3-4-2024", "5.6.2024"])
    if r <= 20:
        return "%d/%d/%d" % (d, m, y % 100)
    if rng.randint(0, 1):
        return "%02d/%02d/%d" % (d, m, y)
    return "%d/%d/%d" % (d, m, y)
print(t)
left = total
for i in range(t):
    k = left // (t - i)
    if kind != "clean" and t > 1:
        k = rng.randint(0, min(left, 2 * k))
    left -= k
    print(k)
    for _ in range(k):
        print(entry())
