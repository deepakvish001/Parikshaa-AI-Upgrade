import sys


def main():
    data = sys.stdin.read().split()
    n = int(data[0])
    a = [int(x) for x in data[1:n + 1]]
    b = [int(x) for x in data[n + 1:]]
    best = -1
    for mask in range(1 << n):
        top = [b[i] if mask >> i & 1 else a[i] for i in range(n)]
        low = [a[i] if mask >> i & 1 else b[i] for i in range(n)]
        if all(top[i - 1] < top[i] and low[i - 1] < low[i] for i in range(1, n)):
            used = bin(mask).count("1")
            if best < 0 or used < best:
                best = used
    print(best)


main()
