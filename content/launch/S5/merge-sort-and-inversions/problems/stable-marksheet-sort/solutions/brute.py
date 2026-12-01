import sys

# Brute force: Python's own sorted() is stable, so equal marks keep the input order.
data = sys.stdin.read().split()
n = int(data[0])
names = [data[1 + 2 * q] for q in range(n)]
marks = [int(data[2 + 2 * q]) for q in range(n)]
order = sorted(range(n), key=lambda s: -marks[s])
out = [names[s] for s in order]
out.append(str(sum(1 for p in range(n) if order[p] != p)))
print("\n".join(out))
