import sys


def kth_tour(a, b, k):
    n, m = len(a), len(b)
    cap = 2 * 10**12
    common = sorted(set(a) & set(b))

    def places(s):
        table = [None] * (len(s) + 1)
        table[len(s)] = [-1] * len(common)
        for i in range(len(s) - 1, -1, -1):
            row = table[i + 1][:]
            if s[i] in common:
                row[common.index(s[i])] = i
            table[i] = row
        return table

    next_a, next_b = places(a), places(b)
    size = [[0] * (m + 1) for _ in range(n + 1)]
    for i in range(n - 1, -1, -1):
        for j in range(m - 1, -1, -1):
            if a[i] == b[j]:
                size[i][j] = size[i + 1][j + 1] + 1
            else:
                size[i][j] = max(size[i + 1][j], size[i][j + 1])
    count = [[1] * (m + 1) for _ in range(n + 1)]
    for i in range(n - 1, -1, -1):
        row_a = next_a[i]
        for j in range(m - 1, -1, -1):
            want = size[i][j]
            if want:
                total = 0
                for p, q in zip(row_a, next_b[j]):
                    if p >= 0 and q >= 0 and size[p + 1][q + 1] + 1 == want:
                        total += count[p + 1][q + 1]
                count[i][j] = total if total < cap else cap
        filled = count[i][0]  # viz: row
    if size[0][0] == 0 or k > count[0][0]:
        return "-1"
    i = j = 0
    tour = []
    while size[i][j]:
        for letter, p, q in zip(common, next_a[i], next_b[j]):
            if p >= 0 and q >= 0 and size[p + 1][q + 1] + 1 == size[i][j]:
                if k > count[p + 1][q + 1]:
                    k -= count[p + 1][q + 1]
                else:
                    tour.append(letter)
                    i, j = p + 1, q + 1
                    break
    return "".join(tour)


def main():
    a, b, k = sys.stdin.read().split()
    print(kth_tour(a, b, int(k)))


main()
