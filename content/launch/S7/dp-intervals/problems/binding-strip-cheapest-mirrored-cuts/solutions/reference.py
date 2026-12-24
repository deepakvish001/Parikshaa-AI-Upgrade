import sys


def cheapest_cuts(s, c):
    # c[i] is the price of the cut after square i (counting from 0).
    n = len(s)
    pal = [False] * n
    before = [0] * n
    best = [0] * n
    for j in range(n):
        if j:
            before[j] = best[j - 1] + c[j - 1]
        low = before[j]
        ch = s[j]
        for i in range(j):
            if s[i] == ch and (j - i < 3 or pal[i + 1]):
                pal[i] = True
                if before[i] < low:
                    low = before[i]
            else:
                pal[i] = False
        pal[j] = True
        best[j] = low  # viz: end
    return best[n - 1]


def main():
    data = sys.stdin.read().split()
    print(cheapest_cuts(data[0], [int(x) for x in data[1:]]))


main()
