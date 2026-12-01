import sys

# Brute force: cut the time line at every l and r. Each small piece between two neighbouring cut points is
# either fully burning or fully off; check it against every job. Neighbouring burning pieces form one burn.
data = sys.stdin.read().split()
t = int(data[0])
pos = 1
out = []
for _ in range(t):
    n = int(data[pos])
    pos += 1
    jobs = []
    for _ in range(n):
        jobs.append((int(data[pos]), int(data[pos + 1])))
        pos += 2
    cuts = sorted(set([l for l, r in jobs] + [r for l, r in jobs]))
    total = 0
    burns = 0
    prev_on = False
    for a, b in zip(cuts, cuts[1:]):
        on = any(l <= a and b <= r for l, r in jobs)
        if on:
            total += b - a
            if not prev_on:
                burns += 1
        prev_on = on
    out.append(f"{total} {burns}")
print("\n".join(out))
