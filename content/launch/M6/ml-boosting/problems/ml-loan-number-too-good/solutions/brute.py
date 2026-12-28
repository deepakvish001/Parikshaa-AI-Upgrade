import sys


def codes(trade, day, y, prior, a, new_trade):
    old = []
    for i in range(len(trade)):
        c = s = 0
        for j in range(len(trade)):
            if trade[j] == trade[i] and day[j] < day[i]:
                c += 1
                s += y[j]
        old.append((s + a * prior) / (c + a))
    new = []
    for k in new_trade:
        known = [y[j] for j in range(len(trade)) if trade[j] == k]
        new.append((sum(known) + a * prior) / (len(known) + a))
    return old, new


def main():
    data = sys.stdin.read().split()
    at = 1
    for _ in range(int(data[0])):
        n, q, prior, a = int(data[at]), int(data[at + 1]), float(data[at + 2]), float(data[at + 3])
        at += 4
        rows = []
        for size in (n, n, n, q):
            rows.append([int(v) for v in data[at:at + size]])
            at += size
        old, new = codes(rows[0], rows[1], rows[2], prior, a, rows[3])
        print(" ".join("%.6f" % v for v in old))
        print(" ".join("%.6f" % v for v in new))


main()
