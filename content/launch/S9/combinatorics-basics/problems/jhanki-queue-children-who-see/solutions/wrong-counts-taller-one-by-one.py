import sys


def total_viewers(h, k):
    mod = 1000000007
    n = len(h)
    orders = 1
    for i in range(2, n + 1):
        orders = orders * i % mod
    inv = [1] * (n + 1)
    for i in range(2, n + 1):
        inv[i] = (mod - mod // i) * inv[mod % i] % mod
    tall = sorted(h, reverse=True)
    total = 0
    g = 0
    for x in tall:
        g = 0
        for y in tall:
            if y >= x:
                g += 1
        total = (total + min(k, g) * inv[g]) % mod  # viz: child
    return total * orders % mod


def main():
    data = sys.stdin.read().split()
    print(total_viewers([int(x) for x in data[2:]], int(data[1])))


main()
