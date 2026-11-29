import sys

# Brute force: two new lists, the non-zero counts in order and the zeros, joined together.
data = sys.stdin.read().split()
n = int(data[0])
a = [int(v) for v in data[1:1 + n]]
kept = []
zeros = []
for v in a:
    if v != 0:
        kept.append(v)
    else:
        zeros.append(v)
print(" ".join(map(str, kept + zeros)))
