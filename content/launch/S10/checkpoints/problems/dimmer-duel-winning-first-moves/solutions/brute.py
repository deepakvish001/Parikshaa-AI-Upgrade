import sys


def main():
    data = sys.stdin.read().split()
    a = [int(x) for x in data[1:]]
    top = max(a)
    value = [0] * (top + 1)
    for x in range(2, top + 1):
        seen = set()
        for y in range(1, x):
            if 2 * y >= x:
                seen.add(value[y])
        while value[x] in seen:
            value[x] += 1
    total = 0
    for x in a:
        total ^= value[x]
    wins = 0
    for x in a:
        for y in range(1, x):
            if 2 * y >= x and total ^ value[x] ^ value[y] == 0:
                wins += 1
    print(wins)


main()
