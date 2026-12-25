import sys


def border_ring(n, u, v, f):
    # Sari i has border colours u[i], v[i] and fabric f[i]. Return the ring (1-based) or [].
    # TODO: your code here
    return []


def main():
    data = list(map(int, sys.stdin.read().split()))
    n, m = data[0], data[1]
    u = data[2::3]
    v = data[3::3]
    f = data[4::3]
    # solve and print
    pass


main()
