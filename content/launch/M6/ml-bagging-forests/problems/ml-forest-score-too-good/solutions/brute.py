import sys


def main():
    data = [int(x) for x in sys.stdin.read().split()]
    at = 1
    for _ in range(data[0]):
        T, m, n, C = data[at:at + 4]
        at += 4
        piles = []
        for _ in range(T):
            piles.append(set(data[at:at + m]))
            at += m
        votes = []
        for _ in range(T):
            votes.append(data[at:at + n])
            at += n
        y = data[at:at + n]
        at += n
        good = used = 0
        for i in range(n):
            tally = [0] * C
            for k in range(T):
                if i not in piles[k]:
                    tally[votes[k][i]] += 1
            if sum(tally) == 0:
                continue
            used += 1
            if tally.index(max(tally)) == y[i]:
                good += 1
        print("%.6f %d" % (good / used if used else 0.0, used))


main()
