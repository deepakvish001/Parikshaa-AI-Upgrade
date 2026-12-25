import sys


def main():
    data = list(map(int, sys.stdin.read().split()))
    n, k = data[:2]
    col = data[2:]
    huge = 10**18
    old = [0] + [huge] * n
    for day in range(1, k + 1):
        new = [huge] * (n + 1)
        for i in range(day, n + 1):
            seen = {}
            cost = 0
            for j in range(i - 1, day - 2, -1):
                c = col[j]
                if c in seen:
                    cost += seen[c] - j
                seen[c] = j
                if old[j] + cost < new[i]:
                    new[i] = old[j] + cost
        old = new
    print(old[n])


main()
