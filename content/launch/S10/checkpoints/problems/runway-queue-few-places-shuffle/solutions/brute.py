import sys


def main():
    data = [int(x) for x in sys.stdin.read().split()]
    n, c, a, b = data[:4]
    sep = [data[4 + c * x:4 + c * x + c] for x in range(c)]
    rest = data[4 + c * c:]
    planes = [(rest[2 * i], rest[2 * i + 1] - 1) for i in range(n)]
    used = [False] * n
    best = [10**18]

    def place(turn, time, last):
        if turn == n:
            best[0] = min(best[0], time)
            return
        for i in range(n):
            if used[i] or not i - a <= turn <= i + b:
                continue
            ready, kind = planes[i]
            at = ready if last < 0 else max(ready, time + sep[last][kind])
            used[i] = True
            if all(used[j] or turn + 1 <= j + b for j in range(n)):
                place(turn + 1, at, kind)
            used[i] = False

    place(0, 0, -1)
    print(best[0])


main()
