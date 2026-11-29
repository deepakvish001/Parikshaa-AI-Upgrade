import sys

# Plainly correct, no maps: for every position count its id by hand. For each count c from 1 to n,
# collect the ids whose count is c in a list without repeats, and print c and the list's length.
data = sys.stdin.read().split()
n = int(data[0])
a = data[1:1 + n]
times = [sum(1 for y in a if y == x) for x in a]
lines = []
for c in range(1, n + 1):
    ids = []
    for i in range(n):
        if times[i] == c and a[i] not in ids:
            ids.append(a[i])
    if ids:
        lines.append(f"{c} {len(ids)}")
print("\n".join(lines))
