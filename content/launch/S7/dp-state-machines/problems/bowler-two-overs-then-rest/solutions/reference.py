import sys


def best_spell(n, value):
    rest, one, two = 0, -10**18, -10**18
    for i in range(n):
        rest, one, two = max(rest, one, two), rest + value[i], one + value[i]  # viz: over
    return max(rest, one, two)


def main():
    data = list(map(int, sys.stdin.read().split()))
    print(best_spell(data[0], data[1:]))


main()
