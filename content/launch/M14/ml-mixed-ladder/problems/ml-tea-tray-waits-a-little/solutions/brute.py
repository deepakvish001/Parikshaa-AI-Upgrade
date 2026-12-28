import sys


def tray_report(arrive, cups, patience, trip):
    queue, waits, loads = [], [], []
    second, back, seen = 0, 0, 0
    while len(waits) < len(arrive):
        while seen < len(arrive) and arrive[seen] == second:
            queue.append(second)
            seen += 1
        if second >= back and queue:
            if len(queue) >= cups or second - queue[0] >= patience:
                load = queue[:cups]
                queue = queue[cups:]
                waits += [second - c for c in load]
                loads.append(len(load))
                back = second + trip
        second += 1
    waits.sort()

    def place(p):
        k = 1
        while 100 * k < p * len(waits):
            k += 1
        return waits[k - 1]

    return place(50), place(95), sum(x / cups for x in loads) / len(loads)


def main():
    data = [int(v) for v in sys.stdin.read().split()]
    at = 1
    for _ in range(data[0]):
        n, cups, patience, trip = data[at:at + 4]
        at += 4
        half, slow, fill = tray_report(data[at:at + n], cups, patience, trip)
        at += n
        print("%d %d %.6f" % (half, slow, fill))


main()
