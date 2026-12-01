import sys

# Bug: sorts, splits into a short half and a long half, and pairs them in the same order:
# a[i] with a[n + i]. The longest job then gets the longest of the short jobs, not the shortest.
data = sys.stdin.buffer.read().split()
n = int(data[0])
a = sorted(int(x) for x in data[1:1 + 2 * n])
print(max(a[i] + a[n + i] for i in range(n)))
