import sys

# Brute force: a matching between stalls and days (augmenting paths).
# Only the days s .. s + n - 1 of a stall can ever be needed, so the days are few.


def most_stamps(starts, ends):
    n = len(starts)
    days = {}
    for i in range(n):
        for d in range(starts[i], min(ends[i], starts[i] + n - 1) + 1):
            days.setdefault(d, None)
    owner = dict(days)

    def place(i, seen):
        for d in range(starts[i], min(ends[i], starts[i] + n - 1) + 1):
            if d in seen:
                continue
            seen.add(d)
            if owner[d] is None or place(owner[d], seen):
                owner[d] = i
                return True
        return False

    return sum(1 for i in range(n) if place(i, set()))


data = sys.stdin.read().split()
t = int(data[0])
pos = 1
out = []
for _ in range(t):
    n = int(data[pos])
    pos += 1
    s = [int(data[pos + 2 * j]) for j in range(n)]
    e = [int(data[pos + 2 * j + 1]) for j in range(n)]
    pos += 2 * n
    out.append(str(most_stamps(s, e)))
print("\n".join(out))
