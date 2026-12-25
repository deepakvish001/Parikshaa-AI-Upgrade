import sys


def main():
    sys.setrecursionlimit(10000)
    data = sys.stdin.read().split()
    n, k = int(data[0]), int(data[1])
    cases = [(int(data[2 + 2 * i]), int(data[3 + 2 * i])) for i in range(n)]
    best = [None]
    used = [False] * n

    def go(count, need, balance):
        if best[0] is not None and need >= best[0]:
            return
        if count == k:
            best[0] = need
            return
        for i, (fee, back) in enumerate(cases):
            if not used[i]:
                used[i] = True
                go(count + 1, max(need, fee - balance), balance - fee + back)
                used[i] = False

    go(0, 0, 0)
    print(best[0])


main()
