import sys
import math


def by_luck(hits, others):
    throws = hits + others
    ways = sum(math.comb(throws, x) for x in range(hits, throws + 1))
    return ways / 2 ** throws


def main():
    data = sys.stdin.read().split()
    at = 1
    for _ in range(int(data[0])):
        s, q, alpha = int(data[at]), int(data[at + 1]), float(data[at + 2])
        at += 3
        rows = []
        for _ in range(s + 2):
            rows.append(data[at:at + q])
            at += q
        old, new, tags = rows[0], rows[1], rows[2:]
        p = []
        for tag in tags:
            broken = fixed = 0
            for j in range(q):
                if tag[j] == "1" and old[j] != new[j]:
                    if old[j] == "1":
                        broken += 1
                    else:
                        fixed += 1
            p.append(by_luck(broken, fixed))
        raised = []
        for mine in p:
            worst = 0
            for other in p:
                if other <= mine:
                    left = sum(1 for third in p if third >= other)
                    worst = max(worst, min(1, left * other))
            raised.append(worst)
        gain = by_luck(sum(1 for a, b in zip(old, new) if a < b), sum(1 for a, b in zip(old, new) if a > b))
        if min(raised) <= alpha:
            say = "stop"
        elif gain <= alpha:
            say = "ship"
        else:
            say = "wait"
        print(" ".join("%.9f" % v for v in raised))
        print("%.9f %s" % (gain, say))


main()
