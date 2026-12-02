import sys

# Plainly correct, without the core idea: every common score must be the first score times
# some 2^p * 3^q. Try every such target with p, q up to 40 and check, for each score, whether
# target / score is made of 2s and 3s only; count the boosters it needs. Keep the cheapest.
data = sys.stdin.read().split()
n = int(data[0])
x = [int(v) for v in data[1:1 + n]]


def boosters(q):
    c = 0
    while q % 2 == 0:
        q //= 2
        c += 1
    while q % 3 == 0:
        q //= 3
        c += 1
    return c if q == 1 else None


best = None
for p in range(41):
    for q in range(41):
        target = x[0] * 2**p * 3**q
        total = 0
        for v in x:
            if target % v != 0:
                total = None
                break
            c = boosters(target // v)
            if c is None:
                total = None
                break
            total += c
        if total is not None and (best is None or total < best):
            best = total
print(best if best is not None else -1)
