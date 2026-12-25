import sys


def main():
    data = list(map(int, sys.stdin.read().split()))
    n, d = data[0], data[1]
    busy = {}
    out = []
    for i in range(n * d):
        a, c = data[2 + 2 * i], data[3 + 2 * i]
        taken = busy.get((0, a), 0) | busy.get((1, c), 0)
        s = 0
        while taken >> s & 1:
            s += 1
        busy[(0, a)] = busy.get((0, a), 0) | 1 << s
        busy[(1, c)] = busy.get((1, c), 0) | 1 << s
        out.append(min(s + 1, d))
    print(*out)


main()
