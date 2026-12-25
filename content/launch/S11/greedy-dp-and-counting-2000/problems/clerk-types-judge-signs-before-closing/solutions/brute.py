import sys


def main():
    data = sys.stdin.read().split()
    n, last = int(data[0]), int(data[1])
    files = [tuple(int(x) for x in data[2 + 3 * i:5 + 3 * i]) for i in range(n)]
    best = 0
    used = [False] * n

    def go(clerk, judge, points):
        nonlocal best
        best = max(best, points)
        for i, (a, b, v) in enumerate(files):
            if not used[i]:
                typed = clerk + a
                signed = max(judge, typed) + b
                if signed <= last:
                    used[i] = True
                    go(typed, signed, points + v)
                    used[i] = False

    go(0, 0, 0)
    print(best)


main()
