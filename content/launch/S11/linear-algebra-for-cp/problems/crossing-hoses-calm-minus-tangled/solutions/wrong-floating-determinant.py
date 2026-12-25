import sys


def main():
    data = sys.stdin.read().split()
    n = int(data[0])
    a = [[float(c) for c in row] for row in data[1:1 + n]]
    det = 1.0
    for col in range(n):
        pivot = max(range(col, n), key=lambda r: abs(a[r][col]))
        if abs(a[pivot][col]) < 1e-9:
            print(0)
            return
        if pivot != col:
            a[col], a[pivot] = a[pivot], a[col]
            det = -det
        det *= a[col][col]
        for r in range(col + 1, n):
            f = a[r][col] / a[col][col]
            if f:
                a[r] = [x - f * y for x, y in zip(a[r], a[col])]
    print(round(det) % 998244353)


main()
