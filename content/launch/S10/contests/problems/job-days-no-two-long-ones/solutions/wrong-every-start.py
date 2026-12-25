import sys


def main():
    data = list(map(int, sys.stdin.read().split()))
    n, H, R = data[:3]
    h = data[3:]
    M = 1000000007
    normal = [0] * (n + 1)
    long_ = [0] * (n + 1)
    normal[0] = 1
    for i in range(1, n + 1):
        hours = 0
        for j in range(i - 1, -1, -1):
            hours += h[j]
            if hours > R:
                break
            if hours > H:
                long_[i] = (long_[i] + normal[j]) % M
            else:
                normal[i] = (normal[i] + normal[j] + long_[j]) % M
    print((normal[n] + long_[n]) % M)


main()
