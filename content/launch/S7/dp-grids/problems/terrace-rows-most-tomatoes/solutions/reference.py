import sys


def most_kilos(kg):
    best = kg[0][:]
    m = len(best)
    for row in kg[1:]:
        nxt = [0] * m
        for j in range(m):
            nxt[j] = row[j] + max(best[max(0, j - 1):j + 2])  # viz: pick
        best = nxt
    return max(best)


def main():
    data = sys.stdin.read().split()
    n, m = int(data[0]), int(data[1])
    kg = [[int(x) for x in data[2 + i * m:2 + (i + 1) * m]] for i in range(n)]
    print(most_kilos(kg))


main()
