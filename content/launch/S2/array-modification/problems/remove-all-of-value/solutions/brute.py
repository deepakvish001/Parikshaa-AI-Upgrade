import sys

# Brute force: collect the kept values in a second list, then copy them back to the front of a.
data = sys.stdin.read().split()
n, x = int(data[0]), int(data[1])
a = data[2:2 + n]
kept = []
for v in a:
    if int(v) != x:
        kept.append(v)
for j in range(len(kept)):
    a[j] = kept[j]
m = len(kept)
print(m)
print(" ".join(a[:m]))
