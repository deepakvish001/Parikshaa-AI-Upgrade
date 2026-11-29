import sys

# Plainly correct: pick the earliest remaining time again and again (selection sort),
# comparing hours, then minutes, then seconds. O(n^2), so only for small tests.
data = sys.stdin.read().split()
n = int(data[0])
left = [tuple(int(x) for x in data[1 + i].split(":")) for i in range(n)]
lines = []
while left:
    best = 0
    for i in range(1, len(left)):
        if left[i] < left[best]:
            best = i
    h, m, s = left.pop(best)
    lines.append("%02d:%02d:%02d" % (h, m, s))
print("\n".join(lines))
