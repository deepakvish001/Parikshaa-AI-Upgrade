import sys


def main():
    data = [int(x) for x in sys.stdin.read().split()]
    n, m, s, k = data[:4]
    doctors = data[4:4 + k]
    rest = data[4 + k:]
    far = 10**9
    best = [far] * (n + 1)
    best[s] = 0
    changed = True
    while changed:
        changed = False
        for i in range(m):
            a, b = rest[2 * i], rest[2 * i + 1]
            for x, y in ((a, b), (b, a)):
                if best[x] + 1 < best[y]:
                    best[y] = best[x] + 1
                    changed = True
    options = sorted((best[d], d) for d in doctors if best[d] < far)
    if options:
        print(options[0][1], options[0][0])
    else:
        print(-1)


main()
