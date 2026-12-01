import sys

# Brute force: a maximum matching between runners and pairs of spikes, found by trying to
# re-route earlier choices (augmenting paths). It does not use any greedy idea, so it is a fair
# check of the greedy. Fine for small tests.
sys.setrecursionlimit(10000)
data = sys.stdin.read().split()
t = int(data[0])
pos = 1
out = []
for _ in range(t):
    n, m = int(data[pos]), int(data[pos + 1])
    pos += 2
    runners = []
    for _ in range(n):
        runners.append((int(data[pos]), int(data[pos + 1])))
        pos += 2
    sizes = [int(x) for x in data[pos:pos + m]]
    pos += m
    owner = [-1] * m

    def try_runner(i, seen):
        lo, hi = runners[i]
        for j in range(m):
            if lo <= sizes[j] <= hi and not seen[j]:
                seen[j] = True
                if owner[j] == -1 or try_runner(owner[j], seen):
                    owner[j] = i
                    return True
        return False

    count = 0
    for i in range(n):
        if try_runner(i, [False] * m):
            count += 1
    out.append(str(count))
print("\n".join(out))
