import sys

# Plainly correct: for every minute of the log and every question, add up all the lines with
# a minute <= that one. O(n^2 + n * q), fine for the small tests.
data = sys.stdin.read().split()
n, q = int(data[0]), int(data[1])
log = [(int(data[2 + 2 * i]), int(data[3 + 2 * i])) for i in range(n)]


def level_after(x):
    return sum(d for t, d in log if t <= x)


best, best_t = None, None
for t in sorted(set(t for t, _ in log)):
    v = level_after(t)
    if best is None or v > best:
        best, best_t = v, t
lines = [f"{best} {best_t}"]
for j in range(q):
    lines.append(str(level_after(int(data[2 + 2 * n + j]))))
print("\n".join(lines))
