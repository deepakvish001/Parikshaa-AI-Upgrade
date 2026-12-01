import sys
from bisect import bisect_left, insort

# Wrong greedy: "a short show leaves the most room", so it takes the shortest shows first
# (ties: smaller id) and keeps each one that does not clash with the shows already taken.
# A short show in the middle can block 2 longer shows that fit together: 1-6, 5-8, 7-12.
data = sys.stdin.buffer.read().split()
n = int(data[0])
shows = []
for i in range(n):
    s, e = int(data[1 + 2 * i]), int(data[2 + 2 * i])
    shows.append((e - s, i + 1, s, e))
shows.sort()
starts, taken = [], []  # taken is kept sorted by start time
for _, sid, s, e in shows:
    p = bisect_left(starts, s)
    if p > 0 and taken[p - 1][1] > s:
        continue
    if p < len(starts) and starts[p] < e:
        continue
    starts.insert(p, s)
    taken.insert(p, (s, e, sid))
print(len(taken))
print(" ".join(str(t[2]) for t in taken))
