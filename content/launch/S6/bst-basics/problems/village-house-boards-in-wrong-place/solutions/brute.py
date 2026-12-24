import sys


def main():
    data = sys.stdin.read().split()
    n = int(data[0])
    val, left, right = [0] * (n + 1), [0] * (n + 1), [0] * (n + 1)
    for i in range(1, n + 1):
        val[i], left[i], right[i] = map(int, data[3 * i - 2:3 * i + 1])
    above = [0] * (n + 1)
    for u in range(1, n + 1):
        for c in (left[u], right[u]):
            if c:
                above[c] = u
    total = 0
    for house in range(1, n + 1):
        child, bad = house, False
        while above[child]:
            u = above[child]
            if left[u] == child and val[house] >= val[u]:
                bad = True
            if right[u] == child and val[house] <= val[u]:
                bad = True
            child = u
        total += bad
    print(total)


main()
