import sys


def main():
    data = open(sys.argv[1]).read().split()
    right = open(sys.argv[2]).read().split()
    given = open(sys.argv[3]).read().split()
    if len(given) != len(right):
        print("expected %d classes, found %d" % (len(right), len(given)))
        return 1
    at, done = 1, 0
    for case in range(1, int(data[0]) + 1):
        n, m, D, K = [int(x) for x in data[at:at + 4]]
        at += 4 + n * D + n + m * D
        good = 0
        for want, got in zip(right[done:done + m], given[done:done + m]):
            if not (got.isascii() and got.isdigit() and len(got) < 10 and int(got) < K):
                print("case %d: a class must be a whole number from 0 to %d" % (case, K - 1))
                return 1
            good += int(want) == int(got)
        done += m
        if 10 * good < 9 * m:
            print("case %d: %d of %d unseen photos are right, fewer than 90 out of 100" % (case, good, m))
            return 1
    return 0


sys.exit(main())
