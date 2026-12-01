import sys


def main():
    data = sys.stdin.buffer.read().split()
    n = int(data[0])
    a = [int(x) for x in data[1:1 + n]]
    # Phase 1: send every label v in 1..n to its home index v - 1 by swaps.
    # A label that is out of range, or whose home already holds v, stays where it is.
    for i in range(n):
        while 1 <= a[i] <= n and a[a[i] - 1] != a[i]:
            v = a[i]
            j = v - 1                # compute the target index first
            a[i], a[j] = a[j], v     # viz: swap
    # Phase 2: the first index whose label is not its home number gives the answer.
    ans = n + 1
    for i in range(n):
        if a[i] != i + 1:
            ans = i + 1   # viz: found
            break
    sys.stdout.write(str(ans) + "\n")


main()
