import sys


def main():
    data = [int(x) for x in sys.stdin.read().split()]
    n, years = data[0], [0] + data[1:]
    path = [1]
    while True:
        below = [d for d in (2 * path[-1], 2 * path[-1] + 1) if d <= n]
        if not below:
            break
        path.append(sorted(below, key=lambda d: (-years[d], d))[0])
    after = years[:]
    for upper, lower in zip(path, path[1:]):
        after[upper] = years[lower]
    after[path[-1]] = 0
    print(path[-1])
    print(*after[1:])


main()
