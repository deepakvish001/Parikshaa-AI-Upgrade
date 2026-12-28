import sys


def name(run, limit, jump, share):
    for j, v in enumerate(run):
        if v == "nan" or v == "inf" or float(v) > limit:
            return "blown", j + 1
    run = [float(v) for v in run]
    for j in range(1, len(run)):
        if run[j] > jump * run[j - 1]:
            return "spiky", j + 1
    for v in run:
        if v <= (1 - share) * run[0]:
            return "ok", 0
    return "flat", 0


def main():
    data = iter(sys.stdin.read().split())
    for _ in range(int(next(data))):
        r, n, limit = int(next(data)), int(next(data)), int(next(data))
        jump, share = float(next(data)), float(next(data))
        for _ in range(r):
            print("%s %d" % name([next(data) for _ in range(n)], limit, jump, share))


main()
