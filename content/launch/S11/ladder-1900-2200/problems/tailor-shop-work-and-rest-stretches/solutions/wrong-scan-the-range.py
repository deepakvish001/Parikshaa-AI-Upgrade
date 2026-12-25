import sys


def main():
    data = list(map(int, sys.stdin.read().split()))
    n, a, b, c, d = data[:5]
    low = -10**18
    pre = [0]
    for x in data[5:]:
        pre.append(pre[-1] + x)
    work = [0] + [low] * n
    rest = [0] + [low] * n
    for i in range(1, n + 1):
        for j in range(max(0, i - b), i - a + 1):
            if rest[j] > low and rest[j] + pre[i] - pre[j] > work[i]:
                work[i] = rest[j] + pre[i] - pre[j]
        for j in range(max(0, i - d), i - c + 1):
            if work[j] > rest[i]:
                rest[i] = work[j]
    print(max(work[n], rest[n], -1))


main()
