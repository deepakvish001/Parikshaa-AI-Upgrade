import random
import sys

A = [int(x) if x.lstrip("-").isdigit() else x for x in sys.stdin.readline().split()]
rng = random.Random(A[0])

# Args: seed q maxweight maxboot style, or: seed mode (same|exact|rising|greedy|mixed)
if isinstance(A[1], str):
    mode, q, ev = A[1], 60000, []
    if mode == "same":  # very many parcels of very few weights
        ev = [("parcel", rng.randint(1, 3)) for _ in range(q - 40)]
        ev += [("bus", rng.randint(500, 4000)) for _ in range(40)]
    elif mode == "exact":  # the boot is exactly one or two waiting parcels
        while len(ev) < q - 3:
            x, y = rng.randint(1, 10**8), rng.randint(1, 10**8)
            ev += [("parcel", x), ("parcel", y), ("bus", rng.choice((x, x + y, x + y - 1)))]
    elif mode == "rising":  # weights arrive in increasing order
        h = q // 2
        ev = [("parcel", 1000 + i) for i in range(h)]
        ev += [("bus", rng.randint(1, 4000)) for _ in range(q - h)]
    elif mode == "greedy":  # the heaviest first choice is not the best filling
        while len(ev) < q - 4:
            u = rng.randint(1, 10**8)
            ev += [("parcel", 6 * u), ("parcel", 4 * u), ("parcel", 4 * u), ("bus", 8 * u)]
    else:  # mixed: buses come between parcels and leftovers wait
        for _ in range(q):
            if rng.random() < 0.45:
                ev.append(("bus", rng.randint(1, 3000)))
            else:
                ev.append(("parcel", rng.randint(1, 1000)))
        ev[-1] = ("bus", 10**9)
    print(len(ev))
    for row in ev:
        print(*row)
    sys.exit()

q, hi, cmax, style = A[1], A[2], A[3], A[4]
print(q)
for k in range(q):
    if style == 1:
        if k < q // 2:
            print("parcel", rng.randint(hi // 2, hi))
        else:
            print("bus", rng.randint(1, cmax))
    elif k == q - 1 or rng.random() < 0.3:
        print("bus", rng.randint(1, cmax))
    else:
        print("parcel", rng.randint(1, hi))
