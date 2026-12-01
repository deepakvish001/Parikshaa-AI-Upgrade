import sys

# Bug: the "r largest" bound takes the numbers n - r .. n - 1 instead of n - r + 1 .. n, so it thinks
# the top total is smaller than it is and throws away branches that need the number n.
data = sys.stdin.read().split()
t = int(data[0])
out = []
for q in range(t):
    n, k, s, m = (int(x) for x in data[1 + 4 * q:5 + 4 * q])
    ways, path = [], []

    def pick(start, r, rem):
        if r == 0:
            ways.append(path[:])
            return
        for v in range(start, n - r + 2):
            if r * v + r * (r - 1) // 2 > rem:
                break
            if v + (r - 1) * (n - 1) - (r - 1) * (r - 2) // 2 < rem:
                continue
            path.append(v)
            pick(v + 1, r - 1, rem - v)
            path.pop()
            if len(ways) == m:
                return

    pick(1, k, s)
    out.append(str(len(ways)))
    out.extend(" ".join(map(str, w)) for w in ways)
print("\n".join(out))
