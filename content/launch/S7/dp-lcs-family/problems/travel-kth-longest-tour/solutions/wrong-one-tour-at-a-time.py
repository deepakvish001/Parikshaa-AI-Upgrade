import sys


def main():
    a, b, k = sys.stdin.read().split()
    k = int(k)
    n, m = len(a), len(b)
    size = [[0] * (m + 1) for _ in range(n + 1)]
    for i in range(n - 1, -1, -1):
        for j in range(m - 1, -1, -1):
            size[i][j] = size[i + 1][j + 1] + 1 if a[i] == b[j] else max(size[i + 1][j], size[i][j + 1])
    common = sorted(set(a) & set(b))
    tour = []
    left = [k]

    def walk(i, j):
        if not size[i][j]:
            left[0] -= 1
            return left[0] == 0
        for c in common:
            p, q = a.find(c, i), b.find(c, j)
            if p >= 0 and q >= 0 and size[p + 1][q + 1] + 1 == size[i][j]:
                tour.append(c)
                if walk(p + 1, q + 1):
                    return True
                tour.pop()
        return False

    print("".join(tour) if size[0][0] and walk(0, 0) else -1)


main()
