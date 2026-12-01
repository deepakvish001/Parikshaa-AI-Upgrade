import sys

# Plainly correct: keep the dictionary as a list of (word, points) and scan it for every query.
# For the ranking, pick the best remaining word k times.
data = sys.stdin.read().split()
n, q, k = int(data[0]), int(data[1]), int(data[2])
entries = [(data[3 + 2 * i], int(data[4 + 2 * i])) for i in range(n)]
lines = []
for j in range(q):
    w = data[3 + 2 * n + j]
    answer = "unknown"
    for word, pts in entries:
        if word == w:
            answer = str(pts)
    lines.append(answer)
left = list(entries)
top = []
for _ in range(k):
    best = left[0]
    for e in left:
        if e[1] > best[1] or (e[1] == best[1] and e[0] < best[0]):
            best = e
    top.append(best[0])
    left.remove(best)
lines.append(" ".join([str(len(entries))] + top))
print("\n".join(lines))
