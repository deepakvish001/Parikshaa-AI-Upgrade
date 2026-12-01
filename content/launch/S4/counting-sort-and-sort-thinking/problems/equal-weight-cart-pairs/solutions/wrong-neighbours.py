import sys

# Mistake: after sorting, pairs each parcel with its neighbour (w[0] + w[1], w[2] + w[3], ...).
# Neighbours are the closest weights, but equal totals need light + heavy, so most YES cases
# print NO.
data = sys.stdin.buffer.read().split()
n = int(data[0])
w = sorted(int(x) for x in data[1:1 + 2 * n])
target = w[0] + w[1]
ok = all(w[2 * i] + w[2 * i + 1] == target for i in range(n))
print(f"YES {target}" if ok else "NO")
