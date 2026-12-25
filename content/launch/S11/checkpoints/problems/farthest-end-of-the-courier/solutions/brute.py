import sys


def main():
    data = list(map(int, sys.stdin.read().split()))
    at = 1
    ends = {(0, 0)}
    for _ in range(data[0]):
        c = data[at]
        moves = [(data[at + 1 + 2 * j], data[at + 2 + 2 * j]) for j in range(c)]
        at += 1 + 2 * c
        ends = {(x + dx, y + dy) for x, y in ends for dx, dy in moves}
    print(max(x * x + y * y for x, y in ends))


main()
