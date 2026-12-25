import sys


def main():
    data = list(map(int, sys.stdin.read().split()))
    n, log = data[0], data[1:]
    seen = {()}
    for code in log:
        seen |= {t + (code,) for t in seen if not t or t[-1] != code}
    print((len(seen) - 1) % 1000000007)


main()
