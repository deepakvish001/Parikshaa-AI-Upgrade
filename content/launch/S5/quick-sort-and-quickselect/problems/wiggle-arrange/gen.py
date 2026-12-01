# Args: seed t nlo nhi vlo vhi [mode]. Prints one test: t shelves, each with n in nlo..nhi weights
# in vlo..vhi. The total of all n must stay at most 100000 (the tests with a big n use small weights, to stay below 900 KB).
# Modes (for every shelf):
#   random  (default) weights uniform in vlo..vhi,
#   tight   one middle weight appears exactly floor(n / 2) times: a wave still exists,
#   over    odd n: a weight that is not the lightest appears (n + 1) / 2 times: no wave,
#   minheavy  odd n: the lightest weight appears (n + 1) / 2 times: a wave exists,
#   mix     each shelf picks one of random, tight, over, minheavy,
#   sorted  distinct weights in rising order, reversed  falling order,
#   organ   rising then falling, equal  every weight the same.
import random
import sys

args = sys.stdin.readline().split()
seed, t, nlo, nhi, vlo, vhi = map(int, args[:6])
mode = args[6] if len(args) > 6 else "random"
rng = random.Random(seed)


def distinct(n):
    if vhi - vlo + 1 >= 3 * n:
        return rng.sample(range(vlo, vhi + 1), n)
    return [rng.randint(vlo, vhi) for _ in range(n)]


def shelf(n, md):
    if md == "mix":
        md = rng.choice(["random", "tight", "over", "minheavy"])
    if md in ("over", "minheavy") and n % 2 == 0:
        n -= 1 if n > 1 else -1
    if md == "random":
        return [rng.randint(vlo, vhi) for _ in range(n)]
    if md == "tight":
        f = n // 2
        v = rng.randint(vlo + 1, vhi - 1)
        rest = [rng.choice((rng.randint(vlo, v - 1), rng.randint(v + 1, vhi))) for _ in range(n - f)]
        a = [v] * f + rest
        rng.shuffle(a)
        return a
    if md == "over":
        f = (n + 1) // 2
        v = rng.randint(vlo + 1, vhi)
        rest = [rng.randint(vlo, v - 1) if i == 0 else rng.randint(vlo, vhi) for i in range(n - f)]
        rest = [x if x != v else vlo for x in rest]
        a = [v] * f + rest
        rng.shuffle(a)
        return a
    if md == "minheavy":
        f = (n + 1) // 2
        v = rng.randint(vlo, vhi - 1)
        rest = [rng.randint(v + 1, vhi) for _ in range(n - f)]
        a = [v] * f + rest
        rng.shuffle(a)
        return a
    if md == "sorted":
        return sorted(distinct(n))
    if md == "reversed":
        return sorted(distinct(n), reverse=True)
    if md == "organ":
        a = sorted(distinct(n))
        return a[0::2] + a[1::2][::-1]
    if md == "equal":
        return [rng.randint(vlo, vhi)] * n
    raise SystemExit("unknown mode " + md)


shelves = [shelf(rng.randint(nlo, nhi), mode) for _ in range(t)]
assert sum(len(s) for s in shelves) <= 100000
lines = [str(t)]
for s in shelves:
    lines.append(str(len(s)))
    lines.append(" ".join(map(str, s)))
print("\n".join(lines))
