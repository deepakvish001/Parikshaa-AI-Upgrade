import sys


def main():
    data = [int(x) for x in sys.stdin.read().split()]
    at = 1
    for _ in range(data[0]):
        n, f, s = data[at:at + 3]
        at += 3
        closed = set(data[at:at + s])
        at += s
        good, bad = 0, None
        for stage in range(1, n + 1):
            if stage in closed:
                continue
            if stage < f:
                good = stage
            elif bad is None:
                bad = stage
        print(good, bad)


main()
