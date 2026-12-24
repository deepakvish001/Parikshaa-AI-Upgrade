import sys


def main():
    data = list(map(int, sys.stdin.read().split()))
    r, c = data[0], data[1]
    best = [0] * c
    for i in range(r):
        for j in range(c):
            before = best[j] if j == 0 else max(best[j], best[j - 1]) if i else best[j - 1]
            best[j] = before + data[3 + i * c + j]
    print(best[-1])


main()
