import sys


def main():
    data = sys.stdin.read().split()
    n, g, s = int(data[0]), int(data[1]), data[2]
    total = 0
    for L in range(1, n + 1):
        for i in range(0, n - 2 * L - g + 1):
            j = i + L + g
            if sum(1 for k in range(L) if s[i + k] != s[j + k]) <= 1:
                total += 1
    print(total)


main()
