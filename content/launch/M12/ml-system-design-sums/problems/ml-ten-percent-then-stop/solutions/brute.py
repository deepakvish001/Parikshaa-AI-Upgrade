import sys
import math


def watch_ramp(shares, total, base, bad, lift, a, b):
    high = math.log(1 - b) - math.log(a)
    low = math.log(b) - math.log(1 - a)
    failing = set(bad)
    step = 0
    sent = failed = 0
    score = 0.0
    for look in range(len(total)):
        for _ in range(total[look] * shares[step] // 100):
            sent += 1
            q = base[look]
            if sent in failing:
                failed += 1
                score += math.log(lift * q) - math.log(q)
            else:
                score += math.log(1 - lift * q) - math.log(1 - q)
        if score >= high:
            return "ROLLBACK", look + 1, step + 1, sent, failed, score
        if score <= low:
            if step == len(shares) - 1:
                return "FINISH", look + 1, step + 1, sent, failed, score
            step += 1
            score = 0.0
    return "WAIT", len(total), step + 1, sent, failed, score


def main():
    data = sys.stdin.read().split()
    at = 1
    for _ in range(int(data[0])):
        s, n = int(data[at]), int(data[at + 1])
        lift, a, b = float(data[at + 2]), float(data[at + 3]), float(data[at + 4])
        at += 5
        shares = [int(x) for x in data[at:at + s]]
        at += s
        total = [int(x) for x in data[at:at + n]]
        at += n
        base = [float(x) for x in data[at:at + n]]
        at += n
        f = int(data[at])
        bad = [int(x) for x in data[at + 1:at + 1 + f]]
        at += 1 + f
        print("%s %d %d %d %d %.6f" % watch_ramp(shares, total, base, bad, lift, a, b))


main()
