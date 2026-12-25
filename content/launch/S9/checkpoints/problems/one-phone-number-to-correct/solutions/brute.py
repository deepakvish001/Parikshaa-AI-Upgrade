import sys


def reach(f):
    seen = set()
    at = 1
    while at not in seen:
        seen.add(at)
        at = f[at]
    return len(seen)


def main():
    data = [int(x) for x in sys.stdin.read().split()]
    n = data[0]
    f = [0] + data[1:]
    best = reach(f)
    for who in range(1, n + 1):
        old = f[who]
        for new in range(1, n + 1):
            if new != who:
                f[who] = new
                best = max(best, reach(f))
        f[who] = old
    print(best)


main()
