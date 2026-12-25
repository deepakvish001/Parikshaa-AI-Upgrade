import sys


def main():
    import sys
    d = list(map(int, sys.stdin.read().split()))
    n, q = d[0], d[1]
    a = d[2:2 + n]
    h = 0
    for v in a:
        h = (h * 31 + v + 1) % 1000003
    tests = {1: lambda v, x: v >= x, 2: lambda v, x: v < x, 3: lambda v, x: v % x == 0, 4: lambda v, x: v != x}
    for i in range(q):
        k, x = d[2 + n + 2 * i], d[3 + n + 2 * i]
        print(len([v for v in a if tests[k](v, x)]), h)


main()
