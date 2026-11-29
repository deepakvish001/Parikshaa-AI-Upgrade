import sys

# Brute force: keep every item in one flat list of (shelf, position, item) triples, and answer
# each query by walking the whole list.
data = sys.stdin.read().split()
pos = 0
n = int(data[pos])
pos += 1
triples = []
for s in range(1, n + 1):
    k = int(data[pos])
    pos += 1
    for j in range(k):
        triples.append((s, j + 1, data[pos + j]))
    pos += k
q = int(data[pos])
pos += 1
for _ in range(q):
    s, p = int(data[pos]), int(data[pos + 1])
    pos += 2
    answer = "OUT"
    for (ts, tp, item) in triples:
        if ts == s and tp == p:
            answer = item
            break
    print(answer)
