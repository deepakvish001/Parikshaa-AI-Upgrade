import sys

# Brute force: for every different value, count it again over the whole list.
data = sys.stdin.read().split()
n, k = int(data[0]), int(data[1])
a = [int(x) for x in data[2:2 + n]]
found = []
for v in sorted(set(a)):
    if a.count(v) == k:
        found.append(v)
print(" ".join(map(str, found)) if found else "NONE")
