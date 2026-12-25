import sys


def main():
    data = list(map(int, sys.stdin.read().split()))
    n = data[0]
    v = [(data[1 + 2 * i], data[2 + 2 * i]) for i in range(n)]
    best, when = 0, 0
    for t in sorted(a for a, _ in v):
        inside = 0
        for a, b in v:
            if a <= t < b:
                inside += 1
        if inside > best:
            best, when = inside, t
    print(best, when)


main()
