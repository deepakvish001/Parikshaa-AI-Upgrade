import sys

# Mistake: pairs the first parcel with the last one in input order, without sorting first.
# Smallest-with-largest only works on the sorted list.
data = sys.stdin.buffer.read().split()
n = int(data[0])
m = 2 * n
w = [int(x) for x in data[1:1 + m]]
target = w[0] + w[m - 1]
ok = all(w[i] + w[m - 1 - i] == target for i in range(n))
print(f"YES {target}" if ok else "NO")
