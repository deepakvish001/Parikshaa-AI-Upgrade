import sys

# WRONG (too slow): walks every day from l to r. Correct, but a range can hold
# 10^12 days, and even one such question is far beyond 3 seconds.
data = sys.stdin.buffer.read().split()
a = [int(x) for x in data[:7]]
q = int(data[7])
out = []
for qi in range(q):
    l, r = int(data[8 + 2 * qi]), int(data[9 + 2 * qi])
    total = 0
    for d in range(l, r + 1):
        total += a[(d - 1) % 7]
    out.append(str(total))
sys.stdout.write("\n".join(out) + "\n")
