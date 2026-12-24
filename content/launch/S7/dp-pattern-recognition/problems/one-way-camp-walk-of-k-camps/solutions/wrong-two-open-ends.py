import sys


def best_trek(k, v, p, w):
    # v[i] points; p[i] parent and w[i] path length of camp i (0-based, p[0] unused).
    n = len(v)
    NEG = -10**9
    shut = [[NEG, x] for x in v]
    open_ = [[NEG, x] for x in v]
    for c in range(n - 1, 0, -1):
        u, d = p[c], w[c]
        a, ao, b, bo = shut[u], open_[u], shut[c], open_[c]
        size = min(len(a) + len(b) - 2, k)
        na = a + [NEG] * (size + 1 - len(a))
        no = ao + [NEG] * (size + 1 - len(ao))
        for i in range(1, len(a)):
            top = min(len(b) - 1, size - i)
            for j in range(1, top + 1):
                x = a[i] + b[j] - 2 * d
                if x > na[i + j]:
                    na[i + j] = x
                y = ao[i] + b[j] - 2 * d
                z = ao[i] + bo[j] - d
                if z > y:
                    y = z
                if y > no[i + j]:
                    no[i + j] = y
            here = i  # viz: merge
        shut[u], open_[u] = na, no
    return open_[0][k]


def main():
    data = list(map(int, sys.stdin.read().split()))
    n, k = data[0], data[1]
    v = data[2:2 + n]
    rest = data[2 + n:]
    p = [0] + [rest[2 * i] - 1 for i in range(n - 1)]
    w = [0] + [rest[2 * i + 1] for i in range(n - 1)]
    print(best_trek(k, v, p, w))


main()
