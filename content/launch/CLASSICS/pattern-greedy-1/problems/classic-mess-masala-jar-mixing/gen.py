import random
import sys

A = [int(x) if x.lstrip("-").isdigit() else x for x in sys.stdin.readline().split()]
rng = random.Random(A[0])

n, kind = A[1], A[2]
small = n <= 12
lim = 6 if small else 10**6
target = [rng.randint(2, lim) for _ in range(3)]
def under():
    return [rng.randint(1, t - 1) for t in target]
def over():
    jar = [rng.randint(1, t) for t in target]
    for k in rng.sample(range(3), rng.randint(1, 2)):
        target[k] = min(target[k], lim - 1)
        jar[k] = rng.randint(target[k] + 1, lim)
    return jar
target = [min(t, lim - 1) for t in target]
jars = [under() for _ in range(n)]
if kind == "random":
    jars = [[rng.randint(1, lim) for _ in range(3)] for _ in range(n)]
    target = [max(j[k] for j in jars[:3]) for k in range(3)]
else:
    for i in range(n):
        if rng.random() < 0.3 and kind in ("yes", "trap", "single"):
            jars[i] = over()
    spots = rng.sample(range(n), min(3, n))
    if kind in ("yes", "miss", "trap"):
        missing = rng.randrange(3)
        for k in range(3):
            i = spots[k % len(spots)]
            if kind != "yes" and k == missing:
                continue
            jars[i] = under()
            jars[i][k] = target[k]
        if kind == "trap":
            jar = list(target)
            other = (missing + 1) % 3
            jar[other] = target[other] + 1
            free = [i for i in range(n) if i not in spots]
            if free:
                jars[rng.choice(free)] = jar
    elif kind == "single":
        jars[spots[0]] = list(target)
    elif kind == "close":
        for i in range(n):
            jars[i] = list(target)
            jars[i][rng.randrange(3)] += 1
print(n)
print(*target)
for jar in jars:
    print(*jar)
