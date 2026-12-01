import sys

# Bug: never skips equal values. Every zero-sum triplet of positions is printed, so a triplet of
# values made from repeated changes appears more than once.
data = sys.stdin.buffer.read().split()
n = int(data[0])
d = sorted(int(v) for v in data[1:1 + n])
found = []
for i in range(n - 2):
    l, r = i + 1, n - 1
    while l < r:
        s = d[i] + d[l] + d[r]
        if s < 0:
            l += 1
        elif s > 0:
            r -= 1
        else:
            found.append(f"{d[i]} {d[l]} {d[r]}")
            l += 1
            r -= 1
sys.stdout.write("\n".join([str(len(found))] + found) + "\n")
