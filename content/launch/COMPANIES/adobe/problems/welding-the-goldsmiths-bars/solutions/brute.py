import sys


def main():
    data = sys.stdin.read().split()
    row = tuple(int(x) for x in data[1 : 1 + int(data[0])])
    seen = {}

    def go(bars):
        if bars in seen:
            return seen[bars]
        best = len(bars)
        for i in range(len(bars) - 1):
            x, y = bars[i], bars[i + 1]
            if abs(x - y) <= 1:
                best = min(best, go(bars[:i] + (max(x, y) + 1,) + bars[i + 2 :]))
        seen[bars] = best
        return best

    print(go(row))


main()
