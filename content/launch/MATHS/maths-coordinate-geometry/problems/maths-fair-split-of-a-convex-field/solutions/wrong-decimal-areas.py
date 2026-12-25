import sys


def fair_bund(x, y):
    # Return (k, difference of twice the areas).
    n = len(x)
    wedge = []
    for i in range(1, n - 1):
        ax, ay = x[i] - x[0], y[i] - y[0]
        bx, by = x[i + 1] - x[0], y[i + 1] - y[0]
        wedge.append(abs(float(ax) * by - float(ay) * bx) / 2)
    total = sum(wedge)
    part = 0
    best_k, best = 0, None
    for k in range(3, n):
        part += wedge[k - 3]  # viz: grow
        gap = int(abs(total - 2 * part) * 2)
        if best is None or gap < best:
            best_k, best = k, gap
    return best_k, best


def main():
    v = list(map(int, sys.stdin.read().split()))
    print(*fair_bund(v[1::2], v[2::2]))


main()
