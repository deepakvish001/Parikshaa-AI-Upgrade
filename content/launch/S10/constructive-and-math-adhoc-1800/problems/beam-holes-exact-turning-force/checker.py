import sys


def fail(why):
    print(why)
    sys.exit(1)


def main():
    n, t = [int(x) for x in open(sys.argv[1]).read().split()]
    want = open(sys.argv[2]).read().split()
    out = open(sys.argv[3]).read().split()
    if want[0] == "-1":
        if out != ["-1"]:
            fail("expected -1")
        return
    if len(out) != n or not all(w.isdigit() and len(w) < 8 for w in out):
        fail("expected n weights")
    a = [int(x) for x in out]
    if sorted(a) != list(range(1, n + 1)):
        fail("every weight 1..n must be used exactly once")
    total = sum((i + 1) * w for i, w in enumerate(a))
    if total != t:
        fail("the total pull is not t")


main()
