import sys


def deepest_split(n, p):
    best, where = 0, 0
    for k in range(n + 1):
        x, y, carry, depth = k, n - k, 0, 0
        while x or y or carry:
            carry = 1 if x % p + y % p + carry >= p else 0
            depth += carry
            x //= p
            y //= p
        if depth > best:
            best, where = depth, k
    return best, where
    top, places = 1, 0
    while top * p <= n:
        top *= p  # viz: place
        places += 1
    stuck, rest = 0, n
    while stuck < places and rest % p == p - 1:
        rest //= p
        stuck += 1
    depth = places - stuck
    return depth, (n % top + 1 if depth else 0)


def main():
    data = sys.stdin.read().split()
    for i in range(int(data[0])):
        print(*deepest_split(int(data[1 + 2 * i]), int(data[2 + 2 * i])))


main()
