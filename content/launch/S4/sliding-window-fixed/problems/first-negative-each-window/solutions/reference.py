import sys
from collections import deque


def main():
    data = sys.stdin.buffer.read().split()
    n, k = int(data[0]), int(data[1])
    a = [int(x) for x in data[2:2 + n]]
    neg = deque()  # 0-based indices of the losses seen so far, oldest at the front
    out = []
    for i in range(n):
        if a[i] < 0:
            neg.append(i)  # viz: push
        if i >= k - 1:
            # The window that ends at i is i - k + 1 .. i. Drop the losses that are left of it.
            while neg and neg[0] < i - k + 1:
                old = neg.popleft()  # viz: drop
            out.append(a[neg[0]] if neg else 0)  # viz: emit
    sys.stdout.write(" ".join(map(str, out)) + "\n")


main()
