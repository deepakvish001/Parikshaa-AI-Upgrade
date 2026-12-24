import sys


def richest_stack(W, d, w, p):
    tops = []
    best = 0
    for i in range(len(d)):
        x, price = w[i], p[i]
        row = [0] * (W + 1)
        if x <= W:
            row[x] = price
            for j in range(i):
                if d[j] >= d[i]:
                    old = tops[j]
                    for c in range(x + 1, W + 1):
                        prev = old[c - x]
                        if prev and prev + price > row[c]:
                            row[c] = prev + price
        tops.append(row)
        best = max(best, max(row))  # viz: pot
    return best


def main():
    data = list(map(int, sys.stdin.read().split()))
    n, W = data[0], data[1]
    print(richest_stack(W, data[2::3], data[3::3], data[4::3]))


main()
