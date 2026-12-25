import sys


def main():
    data = sys.stdin.read().split()
    d, a, b = int(data[0]), data[1], data[2]
    n, m = len(a), len(b)
    t = [[0] * (m + 1) for _ in range(n + 1)]
    for i in range(1, n + 1):
        for j in range(1, m + 1):
            if a[i - 1] == b[j - 1]:
                t[i][j] = t[i - 1][j - 1] + 1
            else:
                t[i][j] = max(t[i - 1][j], t[i][j - 1])
    i, j, pairs = n, m, []
    while i and j:
        if a[i - 1] == b[j - 1]:
            pairs.append((i, j))
            i, j = i - 1, j - 1
        elif t[i - 1][j] >= t[i][j - 1]:
            i -= 1
        else:
            j -= 1
    flows = sum(1 for p, q in zip(pairs, pairs[1:]) if p == (q[0] + 1, q[1] + 1))
    print(len(pairs) + d * flows)


main()
