import sys

# Brute force: keep the entries that are in the range in a new list, then count the list.
data = sys.stdin.read().split()
n = int(data[0])
a = [int(x) for x in data[1:1 + n]]
lo, hi = int(data[1 + n]), int(data[2 + n])
kept = []
for x in a:
    if x >= lo:
        if x <= hi:
            kept.append(x)
print(len(kept))
