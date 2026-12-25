import sys


def main():
    data = list(map(int, sys.stdin.read().split()))
    n = data[0]
    d = data[1:n + 1]
    c = data[n + 1:]

    def on_time(order):
        clock = good = 0
        for i in order:
            clock += d[i]
            if clock <= c[i]:
                good += 1
        return good

    best, lot = on_time(range(n)), 0
    for j in range(n):
        got = on_time([j] + [i for i in range(n) if i != j])
        if got > best:
            best, lot = got, j + 1
    print(best, lot)


main()
