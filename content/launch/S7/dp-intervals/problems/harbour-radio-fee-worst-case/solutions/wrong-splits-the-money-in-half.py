import sys


def worst_fee(f):
    pre = [0]
    for x in f:
        pre.append(pre[-1] + x)

    def solve(i, j):
        if i > j:
            return 0
        k = min(range(i, j + 1), key=lambda m: max(pre[m] - pre[i], pre[j + 1] - pre[m + 1]))
        return f[k] + max(solve(i, k - 1), solve(k + 1, j))

    sys.setrecursionlimit(5000)
    return solve(0, len(f) - 1)


def main():
    data = sys.stdin.read().split()
    print(worst_fee([int(x) for x in data[1:]]))


main()
