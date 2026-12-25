import sys


def best_show(a, b, d):
    m = len(b)
    none = -(10 ** 9)
    best = [0] * (m + 1)
    tied = [none] * (m + 1)
    for x in a:
        corner, chain = 0, none
        for j in range(1, m + 1):
            up, held = best[j], tied[j]
            value = none
            if b[j - 1] == x:
                value = 1 + max(corner, chain + d)  # viz: match
            left = best[j - 1]
            best[j] = max(up, left, value)
            tied[j] = value
            corner, chain = up, held
    return best[m]


def main():
    data = sys.stdin.read().split()
    print(best_show(data[1], data[2], int(data[0])))


main()
