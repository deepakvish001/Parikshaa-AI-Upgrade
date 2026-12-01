import sys


def main():
    data = sys.stdin.buffer.read().split()
    n = int(data[0])
    a = [int(x) for x in data[1:1 + n]]
    # fwd[i] = best total of a block that ends at song i, nothing dropped
    # bwd[i] = best total of a block that starts at song i, nothing dropped
    fwd = [0] * n
    bwd = [0] * n
    fwd[0] = a[0]
    best = a[0]
    for i in range(1, n):
        fwd[i] = max(a[i], fwd[i - 1] + a[i])
        best = max(best, fwd[i])   # viz: fwd
    bwd[n - 1] = a[n - 1]
    for i in range(n - 2, -1, -1):
        bwd[i] = max(a[i], bwd[i + 1] + a[i])   # viz: bwd
    # drop song i: the best block ending at i - 1 joined to the best block starting at i + 1
    for i in range(1, n - 1):
        joined = fwd[i - 1] + bwd[i + 1]
        best = max(best, joined)   # viz: join
    print(best)


main()
