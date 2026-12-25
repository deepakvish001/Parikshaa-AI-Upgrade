import sys


def main():
    data = [int(v) for v in sys.stdin.read().split()]
    n, d = data[0], data[1]
    p = [(data[2 + 2 * k], data[3 + 2 * k]) for k in range(n)]

    def cross(a, b, c):
        return (b[0] - a[0]) * (c[1] - a[1]) - (b[1] - a[1]) * (c[0] - a[0])

    inner = []
    for px in range(min(v[0] for v in p), max(v[0] for v in p) + 1):
        for py in range(min(v[1] for v in p), max(v[1] for v in p) + 1):
            if all(cross(p[k], p[(k + 1) % n], (px, py)) > 0 for k in range(n)):
                inner.append((px, py))
    total = 0
    for i in range(n):
        for j in range(i + 2, n):
            if i == 0 and j == n - 1:
                continue
            left = right = 0
            for q in inner:
                s = cross(p[i], p[j], q)
                if s > 0:
                    left += 1
                elif s < 0:
                    right += 1
            if abs(left - right) <= d:
                total += 1
    print(total)


main()
