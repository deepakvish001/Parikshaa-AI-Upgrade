import sys


def primes_of(x):
    out = []
    p = 2
    while p * p <= x:
        if x % p == 0:
            out.append(p)
            while x % p == 0:
                x //= p
        p += 1
    if x > 1:
        out.append(x)
    return out


data = sys.stdin.read().split()
owner = {}
size = [0]
best = 1
known = {}
for t in data[1:]:
    x = int(t)
    if x not in known:
        known[x] = primes_of(x)
    ps = known[x]
    if not ps:
        continue
    group = next((owner[p] for p in ps if p in owner), None)
    if group is None:
        group = len(size)
        size.append(0)
    for p in ps:
        owner.setdefault(p, group)
    size[group] += 1
    best = max(best, size[group])
print(best)
