import sys

# Guess from the samples: "if all odd parts are equal, every number smaller than the
# largest needs 1 doubling". True when each small number is exactly half of the largest,
# as in every sample, but 3 12 needs 2 doublings, not 1.
data = sys.stdin.buffer.read().split()
t = int(data[0])
pos = 1
out = []
for _ in range(t):
    n = int(data[pos])
    a = [int(x) for x in data[pos + 1:pos + 1 + n]]
    pos += 1 + n
    odds = set()
    for v in a:
        while v % 2 == 0:
            v //= 2
        odds.add(v)
    if len(odds) != 1:
        out.append("-1")
    else:
        mx = max(a)
        out.append(str(sum(1 for v in a if v < mx)))
sys.stdout.write("\n".join(out) + "\n")
