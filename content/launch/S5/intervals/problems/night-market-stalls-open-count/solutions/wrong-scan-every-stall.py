import sys

# Slow: for every moment, tests every stall. Correct, but n * q is 6 * 10^8 tests
# for 2 * 10^4 stalls and 3 * 10^4 moments.
data = sys.stdin.buffer.read().split()
n, q = int(data[0]), int(data[1])
ls = [int(data[2 + 2 * k]) for k in range(n)]
rs = [int(data[3 + 2 * k]) for k in range(n)]
out = []
for x in data[2 + 2 * n:2 + 2 * n + q]:
    p = int(x)
    c = 0
    for k in range(n):
        if ls[k] <= p < rs[k]:
            c += 1
    out.append(c)
sys.stdout.write("\n".join(map(str, out)) + "\n")
