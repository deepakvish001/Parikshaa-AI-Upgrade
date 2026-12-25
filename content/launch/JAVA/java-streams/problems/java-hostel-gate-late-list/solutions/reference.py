import sys


def main():
    d = sys.stdin.read().split()
    n, limit = int(d[0]), int(d[1])
    out = [d[2 + 2 * i].upper() for i in range(n) if int(d[3 + 2 * i]) > limit]
    print(" ".join(out) if out else "NONE")


main()
