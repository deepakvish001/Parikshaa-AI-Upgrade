import sys


def main():
    n, k, *p = map(int, sys.stdin.read().split())
    out = []
    for i in range(n):
        paid, left, j = p[i], k, i + 1
        while j < n and left > 0:
            left -= 1
            if p[j] < paid:
                paid, left = p[j], k
            j += 1
        out.append(p[i] - paid)
    print(*out)


main()
