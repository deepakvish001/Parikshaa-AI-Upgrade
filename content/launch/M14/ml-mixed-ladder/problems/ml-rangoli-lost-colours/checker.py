import sys


def main():
    # The sheet holds the true colours: the generator asks only dots whose known neighbours settle them, the validator proves it.
    data = open(sys.argv[1]).read().split()
    want = open(sys.argv[2]).read().split("\n")
    got = [row for row in open(sys.argv[3]).read().split("\n")]
    while got and not got[-1].strip():
        got.pop()
    t, at = int(data[0]), 1
    if len(got) != t:
        print("expected %d lines, one for every case" % t)
        return 1
    right = total = 0
    for i in range(t):
        n, m = int(data[at]), int(data[at + 1])
        at += 4 + 3 * n + 2 * m
        mine, sheet = got[i].split(), want[i].split()
        if len(mine) != m:
            print("case %d needs %d colours" % (i + 1, m))
            return 1
        for a, b in zip(mine, sheet):
            if a not in ("0", "1", "2", "3"):
                print("a colour is a whole number from 0 to 3")
                return 1
            right += a == b
        total += m
    if right * 100 < 92 * total:
        print("%d of %d colours are right, below 92 of 100" % (right, total))
        return 1
    return 0


sys.exit(main())
