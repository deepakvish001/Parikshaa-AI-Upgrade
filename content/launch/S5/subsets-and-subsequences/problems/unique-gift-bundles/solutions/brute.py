import sys

# Brute force: try all 2^n sets of items, keep the sorted price lists with total k in a
# set (so repeats collapse), then sort the lists as lists of numbers and print them.
data = sys.stdin.read().split()
n, k = int(data[0]), int(data[1])
a = [int(x) for x in data[2:2 + n]]
seen = set()
for mask in range(1 << n):
    picked = sorted(a[i] for i in range(n) if mask >> i & 1)
    if sum(picked) == k:
        seen.add(tuple(picked))
lines = [" ".join(map(str, b)) for b in sorted(seen)]
lines.append(str(len(seen)))
print("\n".join(lines))
