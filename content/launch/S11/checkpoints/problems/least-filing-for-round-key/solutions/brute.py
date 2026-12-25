import sys


def main():
    data = list(map(int, sys.stdin.read().split()))
    n = data[0]
    a = data[1:1 + n]
    b = data[1 + n:1 + 2 * n]
    works = []
    for r in range(n):
        total = 0
        for i in range(n):
            tooth = a[(i + r) % n]
            if tooth > b[i]:
                total += tooth - b[i]
        works.append(total)
    best = min(works)
    print(best, works.index(best), works.count(best))


main()
