import sys


def broken(v):
    return v != v or v in (float("inf"), float("-inf"))


def read_run(row, patience, gain):
    counted = []
    stop = len(row)
    for i in range(1, len(row) + 1):
        v = row[i - 1]
        if not broken(v):
            if not counted or row[counted[-1] - 1] - v > gain + 0.000000001:
                counted.append(i)
        last = counted[-1] if counted else 0
        if i - last == patience:
            stop = i
            break
    if not counted:
        return 0, stop, stop, 0.0
    best = counted[-1]
    lowest = min(v for v in row if not broken(v))
    return best, stop, stop - best, row[best - 1] - lowest


def main():
    data = sys.stdin.read().split()
    at = 1
    for _ in range(int(data[0])):
        k, r, patience, gain = int(data[at]), int(data[at + 1]), int(data[at + 2]), float(data[at + 3])
        at += 4
        for _ in range(k):
            row = [float(v) for v in data[at:at + r]]
            at += r
            print("%d %d %d %.9f" % read_run(row, patience, gain))


main()
