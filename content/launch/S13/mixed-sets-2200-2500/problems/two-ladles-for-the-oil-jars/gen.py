import random
import sys

A = [int(x) if x.lstrip("-").isdigit() else x for x in sys.stdin.readline().split()]
rng = random.Random(A[0])


def arr(n, lo, hi):
    return [rng.randint(lo, hi) for _ in range(n)]


# jar 1 comes as text (v and the number), so that no digit is lost on the way
n, kind, first, top = A[1], A[2], int(A[3][1:]), A[4]
CAP = 10**18
primes, x = [], first
for p in range(2, 1001):
    e = 0
    while x % p == 0:
        x //= p
        e += 1
    if e:
        primes.append((p, e))


def times(d, limit):
    return d * rng.randint(1, max(1, min(limit, CAP // d)))


def lacking(count):
    # a multiple of first with a few primes taken out one or more times
    d = first
    for p, e in rng.sample(primes, min(count, len(primes))):
        d //= p ** rng.randint(1, e)
    return times(d, top)


def ladles(limit):
    out = [1]
    for p, e in primes:
        out = [d * p**t for d in out for t in range(e + 1) if d * p**t <= limit]
    return out


if kind == "random":
    a = arr(n - 1, 1, top)
elif kind == "parts":
    # any divisor of jar 1, times something
    a = []
    for _ in range(n - 1):
        d = 1
        for p, e in primes:
            d *= p ** rng.randint(0, e)
        a.append(times(d, top))
elif kind == "one":
    a = [lacking(1) for _ in range(n - 1)]
elif kind == "two":
    a = [lacking(rng.randint(0, 2)) for _ in range(n - 1)]
elif kind == "full":
    a = [times(first, top) for _ in range(n - 1)]
elif kind == "same":
    a = [first] * (n - 1)
elif kind == "mostly":
    # nearly all jars are free, a few lack one prime
    a = [times(first, top) for _ in range(n - 1)]
    for _ in range(min(n - 1, 5)):
        a[rng.randrange(n - 1)] = lacking(1)
elif kind == "exact":
    # for every prime power of jar 1 one jar that lacks just that
    a = [first // p**t for p, e in primes for t in range(1, e + 1)][: n - 1]
    a += [first] * (n - 1 - len(a))
elif kind == "powers":
    p = primes[0][0]
    a = []
    for _ in range(n - 1):
        d = 1
        for _ in range(rng.randint(0, 60)):
            if d * p <= CAP:
                d *= p
        a.append(times(d, top))
elif kind in ("groups", "groups-late", "groups-early"):
    # thousands of different gcds with jar 1. The gcd falls to its last value only at one jar of the smallest group
    # (and, for few g, at a jar of the largest group), wherever a walk over the groups starts
    h, q = 100003, 1009
    parts = [d for d in ladles(CAP // (h * q)) if d > 1]
    rng.shuffle(parts)
    a = [h * q * d for d in parts[: n - 4]]
    a += [h * q * rng.choice(parts) for _ in range(n - 4 - len(a))]
    special = [h, first // 2, first]
    rng.shuffle(a)
    if kind == "groups":
        a += special
        rng.shuffle(a)
    else:
        a = a + special if kind == "groups-late" else special + a
elif kind == "spread":
    # the gcd falls in five steps, each at one jar whose group is anywhere in the order
    drops = [41, 43, 47, 53, 59]
    q = 41 * 43 * 47 * 53 * 59
    parts = rng.sample([d for d in ladles(CAP // (101 * q)) if d > 1], n - 1)
    a = [101 * q * d for d in parts]
    for i, r in enumerate(drops):
        a[i] //= r
elif kind == "reread":
    # some jars are full copies of jar 1, all others are different multiples of h, which jar 1 does not have
    h = 999983
    a = [first] * top + [h * v for v in rng.sample(range(10**11, 10**12), n - 1 - top)]
elif kind == "reread-parts":
    h = 1000003
    a = [first] * top + [h * d for d in rng.sample(ladles(CAP // h), n - 1 - top)]
    rng.shuffle(a)
if not kind.startswith("groups") and kind != "reread":
    rng.shuffle(a)
print(n)
print(first, *a)
