import sys


def main():
    data = list(map(int, sys.stdin.read().split()))
    p = sorted((min(x, y), max(x, y)) for x, y in zip(data[1::2], data[2::2]))
    best = []
    for i, (s, l) in enumerate(p):
        top = 0
        for j in range(i):
            if p[j][0] < s and p[j][1] < l and best[j] > top:
                top = best[j]
        best.append(top + 1)
    print(max(best))


main()
