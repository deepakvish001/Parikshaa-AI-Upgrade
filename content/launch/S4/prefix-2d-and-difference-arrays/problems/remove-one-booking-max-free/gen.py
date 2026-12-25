# Args: seed D n mode. Prints one test: "D n", then n lines "l r", 1 booking per line.
# Every stated limit (D <= 10^6, n <= 5 * 10^4) fits in one test: 5 * 10^4 lines of at most
# 15 bytes are about 750 KB.
# mode (the bookings):
#   rand     - l <= r uniform over 1..D
#   short    - lengths 1..20 at random places
#   wide     - lengths from D/2 to D
#   full     - every booking is 1 D
#   same     - every booking is the same random range
#   pairs    - every range appears exactly twice (no day is covered only once)
#   disjoint - bookings that never overlap, with gaps between them
#   cluster  - every booking inside the first D/100 days: most days are never booked
#   nested   - each booking inside the one before it
#   chain    - long overlapping bookings plus 1 short booking fully under another one, so the
#              shortest booking is the one that costs 0 (catches subtracting the length)
#   bridge   - pairs of bookings that touch, each with days of its own, plus 1 short booking across one
#              such joint: the 2 together cover it, but no single booking contains it, so it costs 0
#              (catches looking only for a booking inside another one). Needs n >= 3 and D >= 20 * n
import random
import sys

args = sys.stdin.readline().split()
seed, D, n = int(args[0]), int(args[1]), int(args[2])
mode = args[3] if len(args) > 3 else "rand"
rng = random.Random(seed)


def span(lo, hi, length):
    length = max(1, min(length, hi - lo + 1))
    l = rng.randint(lo, hi - length + 1)
    return l, l + length - 1


books = []
if mode == "rand":
    for _ in range(n):
        s, t = rng.randint(1, D), rng.randint(1, D)
        books.append((min(s, t), max(s, t)))
elif mode == "short":
    books = [span(1, D, rng.randint(1, 20)) for _ in range(n)]
elif mode == "wide":
    books = [span(1, D, rng.randint(max(1, D // 2), D)) for _ in range(n)]
elif mode == "full":
    books = [(1, D)] * n
elif mode == "same":
    s, t = rng.randint(1, D), rng.randint(1, D)
    books = [(min(s, t), max(s, t))] * n
elif mode == "pairs":
    half = [span(1, D, rng.randint(1, D)) for _ in range((n + 1) // 2)]
    for b in half:
        books += [b, b]
    books = books[:n] if n % 2 == 0 else books[:n - 1] + [books[0]]
    rng.shuffle(books)
elif mode == "disjoint":
    cuts = sorted(rng.sample(range(1, D + 1), min(D, 2 * n)))
    books = [(cuts[2 * k], cuts[2 * k + 1]) for k in range(len(cuts) // 2)]
    while len(books) < n:
        books.append(books[rng.randrange(len(books))] if books else (1, 1))
    rng.shuffle(books)
elif mode == "cluster":
    top = max(1, D // 100)
    for _ in range(n):
        s, t = rng.randint(1, top), rng.randint(1, top)
        books.append((min(s, t), max(s, t)))
elif mode == "nested":
    l, r = 1, D
    for _ in range(n):
        books.append((l, r))
        if r - l >= 2:
            l, r = l + rng.randint(0, (r - l) // 4), r - rng.randint(0, (r - l) // 4)
    rng.shuffle(books)
elif mode == "chain":
    for _ in range(n - 1):
        books.append(span(1, D, rng.randint(max(1, D // 4), max(1, D // 2))))
    big = books[0] if books else (1, D)
    books.append(span(big[0], big[1], rng.randint(1, max(1, (big[1] - big[0] + 1) // 10))))
    rng.shuffle(books)
elif mode == "bridge":
    pairs = (n - 1) // 2
    step = D // pairs
    joints = []
    for p in range(pairs):
        s = p * step + 1
        cut = s + rng.randint(8, step - 10)
        books.append((s, cut))
        books.append((cut + 1, s + step - 2))
        joints.append(cut)
    cut = rng.choice(joints)
    books.append((cut - 2, cut + 3))
    rng.shuffle(books)
else:
    raise SystemExit("unknown mode " + mode)

lines = [f"{D} {len(books)}"] + [f"{l} {r}" for l, r in books]
sys.stdout.write("\n".join(lines) + "\n")
