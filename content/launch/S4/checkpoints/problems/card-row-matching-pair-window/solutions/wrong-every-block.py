import sys


def main():
    data = list(map(int, sys.stdin.read().split()))
    n, lo, hi = data[0], data[1], data[2]
    c = data[3:]
    total = 0
    for start in range(n):
        count = {}
        score = 0
        for end in range(start, n):
            x = c[end]
            score += count.get(x, 0)
            count[x] = count.get(x, 0) + 1
            if lo <= score <= hi:
                total += 1
    print(total)


main()
