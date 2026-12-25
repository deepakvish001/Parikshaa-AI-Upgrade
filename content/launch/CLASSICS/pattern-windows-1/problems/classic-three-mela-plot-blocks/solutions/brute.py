import sys


def main():
    data = sys.stdin.read().split()
    n, k = int(data[0]), int(data[1])
    a = [int(x) for x in data[2:]]
    pre = [0]
    for x in a:
        pre.append(pre[-1] + x)
    top, ans = -1, None
    for i in range(n - 3 * k + 1):
        for j in range(i + k, n - 2 * k + 1):
            for m in range(j + k, n - k + 1):
                total = pre[i + k] - pre[i] + pre[j + k] - pre[j] + pre[m + k] - pre[m]
                if total > top:
                    top, ans = total, (i + 1, j + 1, m + 1)
    print(*ans)


main()
