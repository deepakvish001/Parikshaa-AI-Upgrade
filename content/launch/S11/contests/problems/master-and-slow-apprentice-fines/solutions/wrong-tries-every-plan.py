import sys


def main():
    data = list(map(int, sys.stdin.read().split()))
    n, k = data[0], data[1]
    orders = [(data[2 + 2 * i], data[3 + 2 * i]) for i in range(n)]
    best = [10**18]
    used = [False] * n

    def go(left, master, pupil, fine):
        if left == 0:
            best[0] = min(best[0], fine)
            return
        for i in range(n):
            if used[i]:
                continue
            t, w = orders[i]
            used[i] = True
            go(left - 1, master + t, pupil, fine + w * (master + t))
            go(left - 1, master, pupil + k * t, fine + w * (pupil + k * t))
            used[i] = False

    go(n, 0, 0, 0)
    print(best[0])


main()
