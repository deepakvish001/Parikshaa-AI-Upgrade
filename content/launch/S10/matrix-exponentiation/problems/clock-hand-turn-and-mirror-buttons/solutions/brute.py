import sys


def main():
    data = list(map(int, sys.stdin.read().split()))
    m, s, n, b = data[:4]
    buttons = [data[4 + 2 * i: 6 + 2 * i] for i in range(b)]
    now = [0] * m
    now[s] = 1
    for _ in range(n):
        after = [0] * m
        for x in range(m):
            for kind, d in buttons:
                y = (x + d) % m if kind == 0 else (d - x) % m
                after[y] = (after[y] + now[x]) % 1000000007
        now = after
    print(*now)


main()
