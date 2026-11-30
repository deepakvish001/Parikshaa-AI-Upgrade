import sys

# Plainly correct: walk the path step by step for every query and add each gap's size.
data = sys.stdin.read().split()
n, q = int(data[0]), int(data[1])
h = [int(x) for x in data[2:2 + n]]
pos = 2 + n
for _ in range(q):
    l, r = int(data[pos]), int(data[pos + 1])
    pos += 2
    lo, hi = min(l, r), max(l, r)
    effort = 0
    for step in range(lo, hi):  # from step `step` to step `step + 1`, 1-based
        effort += abs(h[step] - h[step - 1])
    print(effort)
