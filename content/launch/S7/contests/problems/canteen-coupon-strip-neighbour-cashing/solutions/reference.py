import sys


def most_rupees(s, pairs):
    n = len(s)
    none = -10**18
    full = [[none] * (n + 1) for _ in range(n + 1)]
    for i in range(n + 1):
        full[i][i] = 0
    for length in range(2, n + 1, 2):
        for i in range(n - length + 1):
            j = i + length
            value = pairs.get(s[i] + s[j - 1])
            top = none
            if value is not None:
                top = full[i + 1][j - 1] + value
            row = full[i]
            for k in range(i + 2, j, 2):
                total = row[k] + full[k][j]
                if total > top:
                    top = total
            row[j] = top if top > 0 else none  # viz: part
    best = [0] * (n + 1)
    for j in range(1, n + 1):
        top = best[j - 1]
        for i in range(j - 2, -1, -2):
            total = best[i] + full[i][j]
            if total > top:
                top = total
        best[j] = top
    return best[n]


def main():
    data = sys.stdin.read().split()
    s = data[0]
    pairs = {data[2 + 2 * i]: int(data[3 + 2 * i]) for i in range(int(data[1]))}
    print(most_rupees(s, pairs))


main()
