import sys

# Plainly correct: k times, scan every problem and take the not-yet-picked unsolved one inside
# [r + 100, r + 200] with the smallest (rating, id). Stop early when nothing is left.
data = sys.stdin.read().split()
n, r, k = int(data[0]), int(data[1]), int(data[2])
rows = [(int(data[3 + 3 * j]), int(data[4 + 3 * j]), int(data[5 + 3 * j])) for j in range(n)]
taken = set()
out = []
for _ in range(k):
    best = None
    for pid, rating, solved in rows:
        if solved == 0 and r + 100 <= rating <= r + 200 and pid not in taken:
            if best is None or (rating, pid) < best:
                best = (rating, pid)
    if best is None:
        break
    taken.add(best[1])
    out.append(f"{best[1]} {best[0]}")
print("\n".join(out) if out else "none")
