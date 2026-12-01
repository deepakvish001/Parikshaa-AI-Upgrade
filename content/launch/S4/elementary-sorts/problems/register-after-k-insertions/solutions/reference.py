import sys


def main():
    data = sys.stdin.buffer.read().split()
    n, k = int(data[0]), int(data[1])
    a = [int(x) for x in data[2:2 + n]]
    # After k steps of insertion sort, the first k + 1 sheets are in sorted order and the
    # sheets after them have not been touched. So sort only that prefix.
    pre = a[:k + 1]
    res = []
    pre.sort()  # viz: sorted
    for x in pre:
        res.append(x)  # viz: put
    for i in range(k + 1, n):
        res.append(a[i])  # viz: keep
    sys.stdout.write(" ".join(map(str, res)) + "\n")


main()
