import sys


def coolest_peak(temp):
    m = len(temp[0])
    peak = [10**7] * m
    peak[0] = 0
    for row in temp:
        for c in range(m):
            before = min(peak[c], peak[c - 1]) if c > 0 else peak[0]
            peak[c] = max(row[c], before)  # viz: block
    return peak[m - 1]


def main():
    data = sys.stdin.read().split()
    n, m = int(data[0]), int(data[1])
    temp = [[int(x) for x in data[2 + i * m:2 + (i + 1) * m]] for i in range(n)]
    print(coolest_peak(temp))


main()
