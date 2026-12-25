import sys


def main():
    data = [int(x) for x in sys.stdin.read().split()]
    n = data[0]
    p, d = data[1::2], data[2::2]
    order = sorted(range(n), key=lambda i: d[i])
    total = 0
    for i in order:
        total += p[i]
        if total > d[i]:
            print(-1)
            return
    again = True
    while again:
        again = False
        now = 0
        for x in range(n - 1):
            a, b = order[x], order[x + 1]
            if a > b and now + p[b] + p[a] <= d[a]:
                order[x], order[x + 1] = b, a
                again = True
            now += p[order[x]]
    print(*(i + 1 for i in order))


main()
