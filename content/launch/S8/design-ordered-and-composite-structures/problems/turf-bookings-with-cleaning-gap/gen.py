# Modes (after the seed): anti (shuffled), sorted (rising starts), exact (break of
# exactly gap), later (clash with the next booking), cancel (cancel inside a booking),
# else: q gap span longest.
import random
import sys

A = [int(x) if x.lstrip("-").isdigit() else x for x in sys.stdin.readline().split()]
rng = random.Random(A[0])

mode = A[1]
if mode == "anti":
    q = 40000
    print(q, 1)
    order = list(range(q))
    rng.shuffle(order)
    for i in order:
        print("B", i * 10, i * 10 + 5)
elif mode == "sorted":
    # the diary fills from the earliest time to the latest
    q = 40000
    print(q, 1)
    for i in range(q):
        print("B", i * 10, i * 10 + 5)
elif mode == "exact":
    # neighbours exactly gap apart, and one unit too close on either side
    q, gap = 30000, 10
    print(q, gap)
    for i in range(q // 6):
        base = i * 1000
        print("B", base + 100, base + 200)
        print("B", base + 209, base + 300)
        print("B", base + 10, base + 91)
        print("B", base + 210, base + 300)
        print("B", base + 10, base + 90)
        print("C", base + 100)
elif mode == "later":
    # the clash is always with the booking that starts after the new one
    q, gap = 30000, 1000000
    print(q, gap)
    for i in range(300):
        base = (300 - i) * 3000000
        print("B", base, base + 10)
    for i in range(q - 300):
        base = rng.randint(1, 300) * 3000000
        start = base - rng.randint(1, gap)
        print("B", start, start + rng.randint(1, 10))
elif mode == "cancel":
    # cancel times that are inside a booking or at its end must delete nothing
    q = 30000
    print(q, 0)
    for i in range(q):
        base = rng.randint(0, 30) * 100
        r = rng.random()
        if r < 0.45:
            start = base + rng.choice([0, 0, 50])
            print("B", start, start + 50)
        else:
            print("C", base + rng.choice([0, 25, 50, 99]))
else:
    q, gap, span, long = A[2], A[3], A[4], A[5]
    print(q, gap)
    used = []
    for i in range(q):
        if used and rng.random() < 0.2:
            print("C", rng.choice(used) if rng.random() < 0.8 else rng.randint(0, span))
        else:
            s = rng.randint(0, span - 1)
            used.append(s)
            print("B", s, min(span, s + rng.randint(1, long)))
