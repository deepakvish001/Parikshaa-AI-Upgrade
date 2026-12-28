import sys


def quality(rows):
    opened = [s for s, y in rows if y == 1]
    rest = [s for s, y in rows if y == 0]
    if not opened or not rest:
        return None
    worth = 0.0
    for a in opened:
        for b in rest:
            if a > b:
                worth += 1
            elif a == b:
                worth += 0.5
    return worth / (len(opened) * len(rest))


def main():
    data = sys.stdin.read().split()
    at = 1
    for _ in range(int(data[0])):
        n = int(data[at])
        at += 1
        score = [float(v) for v in data[at:at + n]]
        label = [int(v) for v in data[at + n:at + 2 * n]]
        person = data[at + 2 * n:at + 3 * n]
        at += 3 * n
        whole = quality(list(zip(score, label)))
        groups = {}
        for s, y, p in zip(score, label, person):
            groups.setdefault(p, []).append((s, y))
        up = down = 0
        for rows in groups.values():
            a = quality(rows)
            if a is not None:
                up += len(rows) * a
                down += len(rows)
        print("%.6f %.6f" % (-1 if whole is None else whole, up / down if down else -1))


main()
