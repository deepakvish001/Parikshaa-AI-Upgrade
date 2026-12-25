import sys


def main():
    data = list(map(int, sys.stdin.read().split()))
    n = data[0]
    jobs = [(data[1 + 2 * i], data[2 + 2 * i]) for i in range(n)]
    best = [10**18]

    def go(left, a, b, cost):
        if cost >= best[0]:
            return
        if not left:
            best[0] = cost
            return
        for i in range(len(left)):
            t, w = left[i]
            rest = left[:i] + left[i + 1:]
            go(rest, a + t, b, cost + w * (a + t))
            go(rest, a, b + 2 * t, cost + w * (b + 2 * t))

    go(jobs, 0, 0, 0)
    print(best[0])


main()
