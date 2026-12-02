import sys

# Bug: reads the question as "entries 1..r" and uses pre[r] alone, so the entries before l
# are counted too.
NAMES = ["misread", "edge-case", "overflow", "algorithm", "implementation", "time-limit"]
data = sys.stdin.buffer.read().split()
n, q = int(data[0]), int(data[1])
pre = [[0] * 6]
for i in range(1, n + 1):
    row = pre[-1][:]
    row[int(data[1 + i]) - 1] += 1
    pre.append(row)
out = []
pos = 2 + n
for _ in range(q):
    l, r = int(data[pos]), int(data[pos + 1])
    pos += 2
    cnts = pre[r]
    best = 0
    for k in range(1, 6):
        if cnts[k] > cnts[best]:
            best = k
    out.append(NAMES[best] + " " + str(cnts[best]))
sys.stdout.write("\n".join(out) + "\n")
