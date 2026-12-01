import sys

# Plainly correct: look at every pair i < j and count it when the 2 posts share x or share y,
# but are not at the very same spot.
data = sys.stdin.read().split()
n = int(data[0])
pts = [(int(data[1 + 2 * i]), int(data[2 + 2 * i])) for i in range(n)]
pairs = 0
for i in range(n):
    for j in range(i + 1, n):
        (a, b), (c, d) = pts[i], pts[j]
        if (a == c or b == d) and (a, b) != (c, d):
            pairs += 1
print(pairs)
