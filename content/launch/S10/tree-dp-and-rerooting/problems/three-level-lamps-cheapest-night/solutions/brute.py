import sys


def main():
    data = list(map(int, sys.stdin.read().split()))
    n = data[0]
    level = data[1:n + 1]
    cost = data[n + 1:2 * n + 1]
    rest = data[2 * n + 1:]
    reach = [[i] for i in range(n)]
    for a, b in zip(rest[0::2], rest[1::2]):
        reach[a - 1].append(b - 1)
        reach[b - 1].append(a - 1)
    best = -1
    for code in range(3 ** n):
        lamp = level[:]
        total, x = 0, code
        for i in range(n):
            turns = x % 3
            x //= 3
            total += turns * cost[i]
            for j in reach[i]:
                lamp[j] += turns
        if all(y % 3 == 0 for y in lamp) and (best < 0 or total < best):
            best = total
    print(best)


main()
