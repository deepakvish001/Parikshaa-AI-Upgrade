import sys


def main():
    data = list(map(int, sys.stdin.read().split()))
    n, q = data[0], data[1]
    c = data[2:2 + n]
    for t in range(q):
        i, j, size = data[2 + n + 3 * t:5 + n + 3 * t]
        have = {}
        for v in c[i - 1:i - 1 + size]:
            have[v] = have.get(v, 0) + 1
        for v in c[j - 1:j - 1 + size]:
            have[v] = have.get(v, 0) - 1
        plus = [(v, d) for v, d in have.items() if d > 0]
        minus = [(v, d) for v, d in have.items() if d < 0]
        if not plus and not minus:
            print(0, 0)
        elif len(plus) == 1 and len(minus) == 1 and plus[0][1] == 1 and minus[0][1] == -1:
            print(plus[0][0], minus[0][0])
        else:
            print(-1, -1)


main()
