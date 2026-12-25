# Args: seed n q vmax vmode qmode. Prints one test: "n q", the n pole heights on 1 line (in road order, not
# sorted), then the q asked heights on 1 line.
# Size note: the stated limits are n, q <= 2 * 10^5 and heights up to 10^9, but 4 * 10^5 numbers of 10 digits
# are 4.4 MB, far over the 900 KB input cap. So the tests with n or q near 2 * 10^5 use heights of 1 to 3
# digits (small vmax), and the tests with heights near 10^9 stop at about 4 * 10^4 numbers in all.
# vmode (the heights, each in 1..vmax):
#   rand   - uniform random
#   rise   - a slow random climb: the record height grows a little at a time, with many shorter poles in
#            between, so the first pole tall enough for a random request is anywhere along the road
#   late   - every pole short (1..vmax // 10) except a climbing stretch in the last tenth of the road
#   dec    - non-increasing: the first pole is the tallest
#   same   - every pole has the same height
#   inc    - strictly increasing where possible (sorted heights)
#   saw    - teeth: heights climb and drop again and again, each tooth a little higher than the last
#   spike  - short poles with 1 tallest pole somewhere in the middle
# qmode (the asked heights):
#   rand   - uniform in 1..vmax
#   exact  - record heights (a pole taller than every pole before it), so the first pole tall enough
#            is exactly h tall (catches > instead of >=)
#   over   - mostly above the tallest pole (answer -1), the rest random
#   high   - in the top tenth of the record heights: answers near the end of the road
#   mix    - a mix of all of the above
#   next   - 1 more than a record height (the pole of that record is just too short)
import random
import sys

args = sys.stdin.readline().split()
seed, n, q, vmax = int(args[0]), int(args[1]), int(args[2]), int(args[3])
vmode = args[4] if len(args) > 4 else "rand"
qmode = args[5] if len(args) > 5 else "rand"
rng = random.Random(seed)

if vmode == "rand":
    a = [rng.randint(1, vmax) for _ in range(n)]
elif vmode == "rise":
    a, rec = [], 1
    for i in range(n):
        target = 1 + (vmax - 1) * (i + 1) // n   # the record height should reach about this by pole i
        if rec < target and rng.random() < 0.5:
            rec = rng.randint(rec + 1, target)
            a.append(rec)
        else:
            a.append(rng.randint(1, rec))
elif vmode == "late":
    low = max(1, vmax // 10)
    k = max(1, n // 10)
    a = [rng.randint(1, low) for _ in range(n - k)]
    a += sorted(rng.randint(low, vmax) for _ in range(k))
elif vmode == "dec":
    a = sorted((rng.randint(1, vmax) for _ in range(n)), reverse=True)
elif vmode == "same":
    v = rng.randint(1, vmax)
    a = [v] * n
elif vmode == "inc":
    a = sorted(rng.randint(1, vmax) for _ in range(n))
elif vmode == "saw":
    tooth = rng.randint(5, 40)
    teeth = n // tooth + 1
    a = [max(1, min(vmax, vmax * (i // tooth + 1) // teeth * (i % tooth + 1) // tooth)) for i in range(n)]
elif vmode == "spike":
    low = max(1, vmax // 2)
    a = [rng.randint(1, low) for _ in range(n)]
    a[rng.randrange(n)] = vmax
else:
    raise SystemExit("unknown vmode " + vmode)

top = max(a)
recs, best = [], 0
for v in a:
    if v > best:
        best = v
        recs.append(v)


def ask(qm):
    if qm == "mix":
        qm = rng.choice(["rand", "exact", "over", "high"])
    if qm == "next":
        return min(10**9, rng.choice(recs) + 1)
    if qm == "exact":
        return rng.choice(recs)
    if qm == "over":
        return rng.randint(top + 1, max(top + 1, vmax)) if rng.random() < 0.8 and top < vmax else rng.randint(1, vmax)
    if qm == "high":
        return rng.randint(max(1, top - max(1, top // 10)), top)
    return rng.randint(1, vmax)


hs = [ask(qmode) for _ in range(q)]
sys.stdout.write(f"{n} {q}\n" + " ".join(map(str, a)) + "\n" + " ".join(map(str, hs)) + "\n")
