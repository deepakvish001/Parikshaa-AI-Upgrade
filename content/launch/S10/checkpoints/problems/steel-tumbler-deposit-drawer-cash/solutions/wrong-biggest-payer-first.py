import sys


def smallest_cash(x):
    # Return the smallest starting cash when at most one person may move to the front.
    n = len(x)
    total = [0] * (n + 1)
    for i in range(n):
        total[i + 1] = total[i] + x[i]
    after = total[:]
    for i in range(n - 1, -1, -1):
        after[i] = min(after[i], after[i + 1])
    best = after[0]
    before = 0
    for j in [x.index(max(x)) + 1]:
        before = min(total[:j])
        low = min(x[j - 1] + before, after[j])  # viz: move
        best = max(best, low)
        before = min(before, total[j])
    return max(0, -best)


def main():
    data = sys.stdin.read().split()
    x = [int(v) for v in data[1:]]
    print(smallest_cash(x))


main()
