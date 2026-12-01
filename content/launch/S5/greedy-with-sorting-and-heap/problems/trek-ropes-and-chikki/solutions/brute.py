import sys
from itertools import combinations

# Brute force: for each camp j, list the climbs on the way and try every way to choose
# which of them get the ropes. Camp j is reachable if some choice leaves at most
# `energy` metres to pay. The answer is the last reachable camp.


def farthest_camp(h, ropes, energy):
    best = 0
    for j in range(1, len(h)):
        climbs = [h[i + 1] - h[i] for i in range(j) if h[i + 1] > h[i]]
        ok = False
        for r in range(min(ropes, len(climbs)) + 1):
            for chosen in combinations(range(len(climbs)), r):
                paid = sum(climbs) - sum(climbs[c] for c in chosen)
                if paid <= energy:
                    ok = True
                    break
            if ok:
                break
        if not ok:
            break
        best = j
    return best


data = sys.stdin.read().split()
t = int(data[0])
pos = 1
out = []
for _ in range(t):
    n, k, e = int(data[pos]), int(data[pos + 1]), int(data[pos + 2])
    pos += 3
    h = [int(x) for x in data[pos:pos + n]]
    pos += n
    out.append(str(farthest_camp(h, k, e)))
print("\n".join(out))
