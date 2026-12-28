import sys


def alarm_report(alarms, truth):
    report = []
    for row in alarms:
        caught = false_rings = missed = 0
        for rang, fraud in zip(row, truth):
            if rang and fraud:
                caught += 1
            elif rang:
                false_rings += 1
            elif fraud:
                missed += 1
        if caught == 0:
            report.append((0.0, 0.0, 0.0))
        else:
            p = caught / (caught + false_rings)
            r = caught / (caught + missed)
            report.append((p, r, 2 * caught / (2 * caught + false_rings + missed)))
    return report


def main():
    data = sys.stdin.read().split()
    at = 1
    for _ in range(int(data[0])):
        r, n = int(data[at]), int(data[at + 1])
        at += 2
        truth = [int(x) for x in data[at:at + n]]
        at += n
        alarms = []
        for _ in range(r):
            alarms.append([int(x) for x in data[at:at + n]])
            at += n
        for row in alarm_report(alarms, truth):
            print("%.6f %.6f %.6f" % row)


main()
