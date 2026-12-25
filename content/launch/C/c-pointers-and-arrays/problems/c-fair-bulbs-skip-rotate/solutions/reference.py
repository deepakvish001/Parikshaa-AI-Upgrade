import sys


def main():
    data = list(map(int, sys.stdin.read().split()))
    n, q = data[0], data[1]
    a = data[2:2 + n]
    for j in range(q):
        s, d, m, k = data[2 + n + 4 * j:6 + n + 4 * j]
        stop = s - 1 + (m - 1) * d + 1
        part = a[s - 1:stop:d]
        cut = (m - k % m) % m
        a[s - 1:stop:d] = part[cut:] + part[:cut]
    print(*a)


main()
