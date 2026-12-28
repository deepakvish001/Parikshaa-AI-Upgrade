import sys


def share(roll, wing, m):
    good = 0
    for i in range(len(roll)):
        votes = {}
        for j in range(len(roll)):
            if j != i and roll[j] % m == roll[i] % m:
                votes[wing[j]] = votes.get(wing[j], 0) + 1
        if votes:
            most = max(votes.values())
            if min(w for w in votes if votes[w] == most) == wing[i]:
                good += 1
    return good / len(roll)


def main():
    data = [int(x) for x in sys.stdin.read().split()]
    at = 1
    for _ in range(data[0]):
        n, top = data[at], data[at + 1]
        at += 2
        roll = data[at:at + n]
        at += n
        wing = data[at:at + n]
        at += n
        best, value = 2, -1.0
        for m in range(2, top + 1):
            now = share(roll, wing, m)
            if now > value:
                best, value = m, now
        print("%d %.6f %.6f" % (best, value, share(roll, wing, 1)))


main()
