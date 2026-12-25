import sys


def main():
    data = list(map(int, sys.stdin.read().split()))
    h, w = data[0], data[1]
    g = data[2:]
    used = [v < 0 for v in g]

    def solve(p):
        while p < h * w and used[p]:
            p += 1
        if p == h * w:
            return 0
        used[p] = True
        best = g[p] + solve(p + 1)
        for q, ok in ((p + 1, p % w + 1 < w), (p + w, p + w < h * w)):
            if ok and not used[q]:
                used[q] = True
                best = min(best, solve(p + 1))
                used[q] = False
        used[p] = False
        return best

    print(solve(0))


main()
