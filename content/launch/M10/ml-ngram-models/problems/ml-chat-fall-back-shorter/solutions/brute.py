import sys


def row_of(counts, u, d):
    everything = sum(u)
    total = sum(counts)
    if total == 0:
        return [x / everything for x in u], 1.0
    free = [b for b in range(len(u)) if counts[b] == 0]
    room = sum(u[b] for b in free)
    if room == 0:
        return [c / total for c in counts], 0.0
    pot = 0.0
    row = [0.0] * len(u)
    for b, c in enumerate(counts):
        if c > 0:
            row[b] = (c - d) / total
            pot += d / total
    for b in free:
        row[b] = pot * u[b] / room
    return row, pot / (room / everything)


def main():
    data = sys.stdin.read().split()
    at = 1
    for _ in range(int(data[0])):
        H, V, q = int(data[at]), int(data[at + 1]), int(data[at + 2])
        d = float(data[at + 3])
        at += 4
        u = [int(x) for x in data[at:at + V]]
        at += V
        rows = []
        for _ in range(H):
            rows.append(row_of([int(x) for x in data[at:at + V]], u, d))
            at += V
        for _ in range(q):
            row, alpha = rows[int(data[at])]
            print("%.8f %.8f" % (row[int(data[at + 1])], alpha))
            at += 2


main()
