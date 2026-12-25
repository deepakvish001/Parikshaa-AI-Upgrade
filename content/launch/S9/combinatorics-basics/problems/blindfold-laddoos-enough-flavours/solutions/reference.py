import sys


def fewest_picks(a, queries):
    a = sorted(a, reverse=True)
    n = len(a)
    pre = [0]
    for x in a:
        pre.append(pre[-1] + x)
    answers = []
    for t, r in queries:
        lo, hi = 0, n
        while lo < hi:
            mid = (lo + hi) // 2
            if a[mid] >= r:
                lo = mid + 1
            else:
                hi = mid
        if lo < t:
            answers.append(-1)  # viz: none
        else:
            answers.append(pre[t - 1] + (lo - t + 1) * (r - 1) + pre[n] - pre[lo] + 1)  # viz: ask
    return answers


def main():
    data = list(map(int, sys.stdin.read().split()))
    n, q = data[0], data[1]
    rest = data[2 + n :]
    queries = [(rest[2 * i], rest[2 * i + 1]) for i in range(q)]
    print("\n".join(map(str, fewest_picks(data[2 : 2 + n], queries))))


main()
