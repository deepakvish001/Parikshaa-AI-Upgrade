import sys
from math import exp, expm1


def piece(x, fail, save, restart):
    lose = -expm1(-(x + save) / fail)
    through = exp(-(x + save) / fail)
    tries = lose / through
    ran = fail * lose / through
    return ran + tries * restart


def plan(work, fail, save, restart):
    low, high = 0.0, 2.0 * fail
    for _ in range(100):
        x = (low + high) / 2
        up = exp((x + save) / fail)
        if x * up / fail < expm1((x + save) / fail):
            low = x
        else:
            high = x
    n = 1
    best = piece(work, fail, save, restart) if (work + save) / fail < 700 else float("inf")
    while True:
        s = (work / (n + 1) + save) / fail
        cost = (n + 1) * piece(work / (n + 1), fail, save, restart) if s < 700 else float("inf")
        if cost < best or best == float("inf"):
            best = cost
            n += 1
        else:
            break
    return low, piece(low, fail, save, restart) / low, n, best


def main():
    data = [float(x) for x in sys.stdin.read().split()]
    for i in range(int(data[0])):
        gap, slow, n, hours = plan(*data[1 + 4 * i:5 + 4 * i])
        print("%.9f %.9f %d %.9f" % (gap, slow, n, hours))


main()
