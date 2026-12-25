import random
import sys

A = [int(x) if x.lstrip("-").isdigit() else x for x in sys.stdin.readline().split()]
rng = random.Random(A[0])

# Args: seed n mode [hi]
# mix | apart (separate bookings) | nested (short bookings inside long ones) | tail (longest gap is
# after the last booking) | outside (bookings crossing or beyond the open hours) | touch (bookings
# end to end that fill the open hours, answer 0 0)
n, mode = A[1], A[2]
top = 10**9
if mode == "apart":
    print(n, 0, top)
    spots = list(range(n))
    rng.shuffle(spots)
    for i in spots:
        print(i * 9000 + 1, i * 9000 + 1 + rng.randint(1, 8000))
elif mode == "nested":
    print(n, 0, top)
    out = [(10, 6 * 10**8), (7 * 10**8, 8 * 10**8)]
    for _ in range(n - 2):
        l = rng.randint(11, 5 * 10**8)
        out.append((l, l + rng.randint(1, 100)))
    rng.shuffle(out)
    for l, r in out:
        print(l, r)
elif mode == "tail":
    print(n, 0, top)
    for i in rng.sample(range(n), n):
        print(i * 100 + 1, i * 100 + rng.randint(50, 99))
elif mode == "outside":
    a, b = 3 * 10**8, 6 * 10**8
    print(n, a, b)
    out = [(a - 1000, a + 1000), (b - 1000, b + 1000), (8 * 10**8, 9 * 10**8), (1, 100)]
    for i in range(n - 4):
        l = rng.randint(0, a - 2000) if i % 2 else rng.randint(b + 2000, top - 2000)
        out.append((l, l + rng.randint(1, 1000)))
    rng.shuffle(out)
    for l, r in out:
        print(l, r)
elif mode == "touch":
    print(n, 0, n * 1000)
    for i in rng.sample(range(n), n):
        print(i * 1000, (i + 1) * 1000)
else:
    hi = A[3]
    a = rng.randint(0, hi // 3)
    b = rng.randint(a + 1, hi)
    print(n, a, b)
    size = max(1, hi // (n + 1))
    for _ in range(n):
        l = rng.randint(0, hi - 1)
        r = min(hi, l + rng.randint(1, size * (3 if mode == "mix" else 1)))
        print(l, r)
