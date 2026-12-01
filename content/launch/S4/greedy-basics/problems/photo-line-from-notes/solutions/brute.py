import sys

# Plainly correct, and a different idea from the reference: fill the line from the front.
# The next person must be someone whose count already matches the people placed so far
# (cnt[p] = placed people at least as tall as p). If 2 people match, the shorter must go
# first: putting a taller one in front of them would raise the shorter one's count past its
# note. So place the shortest match, update the counts, and repeat. O(n^2).
data = sys.stdin.read().split()
n = int(data[0])
h = [int(data[1 + 2 * p]) for p in range(n)]
k = [int(data[2 + 2 * p]) for p in range(n)]
cnt = [0] * n
placed = [False] * n
line = []
for _ in range(n):
    best = -1
    for p in range(n):
        if not placed[p] and cnt[p] == k[p] and (best < 0 or h[p] < h[best]):
            best = p
    placed[best] = True
    line.append(best + 1)
    for p in range(n):
        if not placed[p] and h[best] >= h[p]:
            cnt[p] += 1
print(" ".join(map(str, line)))
