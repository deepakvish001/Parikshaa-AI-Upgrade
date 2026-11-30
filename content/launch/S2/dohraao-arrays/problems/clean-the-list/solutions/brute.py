import sys

# Brute force: build a second list with every reading that is not negative.
data = sys.stdin.read().split()
n = int(data[0])
a = [int(x) for x in data[1:1 + n]]
kept = [x for x in a if x >= 0]
print(len(kept))
print(" ".join(map(str, kept)))
