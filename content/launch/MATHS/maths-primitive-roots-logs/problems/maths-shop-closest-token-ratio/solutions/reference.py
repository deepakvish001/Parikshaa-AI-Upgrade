import sys


def best_pair(p, q, A, B):
    # Return (a, b), the closest allowed fraction to p/q.
    a, b, c, d = 0, 1, 1, 0
    low, high = p, q  # low = p*b - q*a, high = q*c - p*d
    while True:
        na, nb = a + c, b + d  # viz: med
        if na > A or nb > B:
            break
        if low == high:
            return na, nb
        if low > high:
            k = min((low - 1) // high, (A - a) // c)
            if d:
                k = min(k, (B - b) // d)
            a, b, low = a + k * c, b + k * d, low - k * high  # viz: left
        else:
            k = min((high - 1) // low, (B - d) // b)
            if a:
                k = min(k, (A - c) // a)
            c, d, high = c + k * a, d + k * b, high - k * low  # viz: right
    if a == 0:
        return c, d
    if d == 0:
        return a, b
    return (a, b) if low * d <= high * b else (c, d)


def main():
    data = sys.stdin.read().split()
    for i in range(int(data[0])):
        p, q, A, B = map(int, data[1 + 4 * i:5 + 4 * i])
        print(*best_pair(p, q, A, B))


main()
