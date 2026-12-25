import sys


def main():
    d = list(map(int, sys.stdin.read().split()))
    n, a, b = d[0], d[1], d[2]
    keys = d[3:]
    total = 0
    for l in range(n):
        basis = []
        cancels = False
        for r in range(l, n):
            x = keys[r]
            for v in basis:
                x = min(x, x ^ v)
            if x:
                basis.append(x)
                basis.sort(reverse=True)
            else:
                cancels = True
            opens = []
            for code in (a, b):
                if code == 0:
                    opens.append(cancels)
                    continue
                for v in basis:
                    code = min(code, code ^ v)
                opens.append(code == 0)
            total += opens[0] != opens[1]
    print(total)


main()
