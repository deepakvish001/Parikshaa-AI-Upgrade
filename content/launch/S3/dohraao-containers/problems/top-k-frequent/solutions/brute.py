import sys

# Plainly correct: at every "?", count all the tags posted so far from scratch and sort them
# by (larger count first, then the alphabet). O(q^2), fine for the small tests.
data = sys.stdin.read().split()
q, k = int(data[0]), int(data[1])
posts = []
lines = []
for i in range(q):
    w = data[2 + i]
    if w != "?":
        posts.append(w)
        continue
    counts = {}
    for t in posts:
        counts[t] = counts.get(t, 0) + 1
    best = sorted(counts.items(), key=lambda kv: (-kv[1], kv[0]))[:k]
    lines.append(" ".join(f"{t} {c}" for t, c in best) if best else "EMPTY")
print("\n".join(lines))
