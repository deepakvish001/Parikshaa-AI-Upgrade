import sys


def booth_spots(n, x, y):
    u_lo = v_lo = 10**10
    u_hi = v_hi = -10**10
    for i in range(n):
        u, v = x[i] + y[i], x[i] - y[i]
        u_lo, u_hi = min(u_lo, u), max(u_hi, u)
        v_lo, v_hi = min(v_lo, v), max(v_hi, v)  # viz: house
    d = (max(u_hi - u_lo, v_hi - v_lo) + 1) // 2
    while True:
        a, b = u_hi - d, u_lo + d
        p, q = v_hi - d, v_lo + d
        even_u = b // 2 - (a - 1) // 2
        even_v = q // 2 - (p - 1) // 2
        ways = even_u * even_v + (b - a + 1 - even_u) * (q - p + 1 - even_v)
        if ways > 0:
            return d, ways
        d += 1


def main():
    data = sys.stdin.read().split()
    n = int(data[0])
    a = [int(t) for t in data[1:]]
    print(*booth_spots(n, a[0::2], a[1::2]))


main()
