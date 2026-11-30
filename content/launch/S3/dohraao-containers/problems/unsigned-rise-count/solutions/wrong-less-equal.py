import sys

# Bug: counts a[i] <= a[i + 1]. 2 equal readings in a row are not a rise.
data = sys.stdin.buffer.read().split()
q = int(data[0])
p = 1
out = []
for _ in range(q):
    k = int(data[p])
    a = [int(t) for t in data[p + 1:p + 1 + k]]
    p += 1 + k
    out.append(str(sum(1 for i in range(k - 1) if a[i] <= a[i + 1])))
sys.stdout.write("\n".join(out) + "\n")
