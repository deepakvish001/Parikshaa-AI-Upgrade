import sys


def main():
    sys.setrecursionlimit(300000)
    data = sys.stdin.read().split()
    n, length, gap, cost = (int(x) for x in data[:4])
    earn = [int(x) for x in data[4:]]

    def go(day):
        if day >= n:
            return 0
        best = go(day + 1)
        if day + length <= n:
            best = max(best, sum(earn[day:day + length]) - cost + go(day + length + gap))
        return best

    print(go(0))


main()
