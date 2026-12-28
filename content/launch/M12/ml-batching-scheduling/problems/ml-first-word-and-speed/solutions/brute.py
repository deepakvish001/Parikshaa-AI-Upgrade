import sys


def main():
    data = [int(x) for x in sys.stdin.read().split()]
    at = 1
    for _ in range(data[0]):
        n, m = data[at], data[at + 1]
        at += 2
        arrival = data[at:at + n]
        who = data[at + n:at + n + m]
        when = data[at + n + m:at + n + 2 * m]
        at += n + 2 * m
        for i in range(n):
            mine = sorted(when[j] for j in range(m) if who[j] == i)
            if not mine:
                print("%.6f %.6f" % (-1, 0))
                continue
            gaps = [mine[k + 1] - mine[k] for k in range(len(mine) - 1)]
            print("%.6f %.6f" % (mine[0] - arrival[i], sum(gaps) / len(gaps) if gaps else 0))
        print("%.6f" % (m * 1000 / (max(when) - min(arrival))))


main()
