import sys

data = sys.stdin.buffer.read().split()
n = int(data[0])
a = [int(t) for t in data[1:1 + n]]
count = {}
pairs = 0
for x in a:
    core, d = x, 2
    while d * d <= core:
        # Bug: removes p^2 only once, so 16 = 2^4 becomes 4, not 1
        if core % (d * d) == 0:
            core //= d * d
        d += 1
    pairs += count.get(core, 0)
    count[core] = count.get(core, 0) + 1
print(pairs)
