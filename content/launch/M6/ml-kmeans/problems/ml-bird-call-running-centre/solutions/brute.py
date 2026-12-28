import sys


def running_centres(calls, start, batch):
    taken = [[] for _ in start]
    centres = [list(c) for c in start]
    at = 0
    while at < len(calls):
        part = calls[at:at + batch]
        at += batch
        for x in part:
            far = [sum((a - b) ** 2 for a, b in zip(x, c)) for c in centres]
            taken[far.index(min(far))].append(x)
        for j, mine in enumerate(taken):
            if mine:
                centres[j] = [sum(col) / len(mine) for col in zip(*mine)]
    return centres, [len(mine) for mine in taken]


def main():
    data = sys.stdin.read().split()
    at = 1
    for _ in range(int(data[0])):
        n, k, d, batch = (int(v) for v in data[at:at + 4])
        at += 4
        rows = [[float(v) for v in data[at + i * d:at + i * d + d]] for i in range(n + k)]
        at += (n + k) * d
        centres, counts = running_centres(rows[:n], rows[n:], batch)
        for c, m in zip(centres, counts):
            print(" ".join("%.6f" % v for v in c), m)


main()
