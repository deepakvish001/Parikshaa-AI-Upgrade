import sys


def main():
    data = sys.stdin.read().split()
    d, a, b = int(data[0]), data[1], data[2]

    def go(i, j):
        best = 0
        for p in range(i + 1, len(a)):
            for q in range(j + 1, len(b)):
                if a[p] == b[q]:
                    gain = 1 + (d if i >= 0 and p == i + 1 and q == j + 1 else 0)
                    best = max(best, gain + go(p, q))
        return best

    print(go(-1, -1))


main()
