import sys


def last_fed(n, k, hungry):
    # hungry is a list of enclosure numbers. Return the minute, or -1.
    left = set(hungry)
    place = 0
    for t in range(n):
        left.discard(place)
        if not left:
            return t
        place = (place + k) % n
    return -1
    a, b, u, v = k % n, n, 1, 0
    while b:
        q = a // b
        a, b = b, a - q * b
        u, v = v, u - q * v
    g = a  # viz: gcd
    size = n // g
    inverse = u % size
    best = 0
    for i, x in enumerate(hungry):
        if x % g:
            return -1
        best = max(best, x // g * inverse % size)  # viz: place
    return best


def main():
    data = sys.stdin.read().split()
    n, k, m = int(data[0]), int(data[1]), int(data[2])
    print(last_fed(n, k, [int(x) for x in data[3:3 + m]]))


main()
