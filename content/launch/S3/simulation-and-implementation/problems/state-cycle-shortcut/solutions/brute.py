import sys

# Plainly correct and slow in a different way: keep every night's trays in a list, and after each
# night search the whole list for an equal multiset (compared as sorted lists). Once a night
# repeats an earlier night e, night e + c equals night e + c + period for every c, so night k is
# the night with the same position in the period. No dictionary, no clever indexing.
data = sys.stdin.read().split()
t = int(data[0])
pos = 1
out = []
for _ in range(t):
    n, k = int(data[pos]), int(data[pos + 1])
    trays = [int(v) for v in data[pos + 2:pos + 2 + n]]
    pos += 2 + n
    history = [sorted(trays)]
    night = 0
    answer = None
    while True:
        if night == k:
            answer = history[night]
            break
        cur = history[night]
        new = [v - 1 for v in cur if v - 1 > 0] + [len(cur)]
        new = sorted(new)
        night += 1
        earlier = -1
        for e in range(night):
            if history[e] == new:
                earlier = e
                break
        history.append(new)
        if earlier >= 0:
            period = night - earlier
            target = k
            while target >= night:
                target -= period * max(1, (target - night) // period)
            answer = history[target]
            break
    out.append(" ".join(map(str, sorted(answer, reverse=True))))
print("\n".join(out))
