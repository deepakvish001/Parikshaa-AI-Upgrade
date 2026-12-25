import sys


def main():
    with open(sys.argv[1]) as f:
        n, a, b, lo, hi = map(int, f.read().split())
    with open(sys.argv[2]) as f:
        want = f.read().split()
    with open(sys.argv[3]) as f:
        got = f.read().split()
    if want == ["-1"]:
        if got != ["-1"]:
            print("no register exists, expected -1")
            sys.exit(1)
        return
    if got == ["-1"]:
        print("a register exists")
        sys.exit(1)
    if len(got) != n:
        print("wrong number of days")
        sys.exit(1)
    try:
        log = [int(x) for x in got]
    except ValueError:
        print("not an integer")
        sys.exit(1)
    if log[0] != a or log[-1] != b:
        print("wrong first or last weight")
        sys.exit(1)
    if any(not lo <= w <= hi for w in log):
        print("a weight is outside the band")
        sys.exit(1)
    if any(abs(x - y) != 1 for x, y in zip(log, log[1:])):
        print("a night does not change the weight by exactly 1")
        sys.exit(1)


main()
