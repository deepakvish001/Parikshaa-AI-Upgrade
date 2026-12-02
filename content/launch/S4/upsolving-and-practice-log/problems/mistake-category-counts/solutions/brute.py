import sys

# Plainly correct: count each category with a full scan of the log, then print the categories by
# taking, 5 times, the not-yet-printed one with the largest count (the earliest in the fixed order on
# a tie). The most recent mistake is the line with the largest (day, line number).
CATS = ["misread", "edge-case", "overflow", "algorithm", "typo"]
data = sys.stdin.read().split()
n = int(data[0])
log = [(int(data[1 + 3 * k]), data[2 + 3 * k], data[3 + 3 * k]) for k in range(n)]
counts = [sum(1 for e in log if e[2] == c) for c in CATS]
done = [False] * 5
for _ in range(5):
    pick = None
    for c in range(5):
        if not done[c] and (pick is None or counts[c] > counts[pick]):
            pick = c
    done[pick] = True
    if counts[pick] > 0:
        print(CATS[pick], counts[pick])
best = max(range(n), key=lambda k: (log[k][0], k))
print(log[best][2])
