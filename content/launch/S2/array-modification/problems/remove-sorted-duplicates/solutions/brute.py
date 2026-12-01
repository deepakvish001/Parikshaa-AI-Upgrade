import sys

# Brute force: build a new list and add a value only if it is not in the new list yet.
data = sys.stdin.read().split()
n = int(data[0])
a = [int(v) for v in data[1:1 + n]]
kept = []
for v in a:
    if v not in kept:
        kept.append(v)
print(len(kept))
print(" ".join(map(str, kept)))
