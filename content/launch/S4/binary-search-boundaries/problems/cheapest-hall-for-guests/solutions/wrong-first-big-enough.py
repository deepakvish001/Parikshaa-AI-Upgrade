import sys

# Bug: sorts by capacity, finds the smallest hall that fits, and prints its rent. It assumes a
# smaller hall is always cheaper, but a bigger hall further along can have a lower rent.
data = sys.stdin.buffer.read().split()
n, q = int(data[0]), int(data[1])
halls = sorted((int(data[2 + 2 * i]), int(data[3 + 2 * i])) for i in range(n))
out = []
for j in range(q):
    g = int(data[2 + 2 * n + j])
    lo, hi = 0, n - 1
    idx = -1
    while lo <= hi:
        mid = lo + (hi - lo) // 2
        if halls[mid][0] >= g:
            idx = mid
            hi = mid - 1
        else:
            lo = mid + 1
    out.append(halls[idx][1] if idx >= 0 else -1)
sys.stdout.write("\n".join(map(str, out)) + "\n")
