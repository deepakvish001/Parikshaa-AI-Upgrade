import sys


def count_mirrored(s):
    n = len(s)
    pal = [False] * n
    total = 0
    for j in range(n):
        for i in range(j):
            pal[i] = s[i] == s[j] and (j - i < 3 or pal[i + 1])  # viz: cell
            total += pal[i]
        pal[j] = True
    return total


def main():
    print(count_mirrored(sys.stdin.read().strip()))


main()
