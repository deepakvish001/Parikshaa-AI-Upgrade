import sys


def main():
    expected = open(sys.argv[2]).read().split()
    got = open(sys.argv[3]).read().split()
    if len(got) != len(expected):
        print("wrong number of values")
        sys.exit(1)
    for e, g in zip(expected, got):
        try:
            x = float(g)
        except ValueError:
            print("not a number")
            sys.exit(1)
        if not abs(x - float(e)) <= 1e-6 * max(1.0, abs(float(e))):
            print("expected", e, "got", g)
            sys.exit(1)


main()
