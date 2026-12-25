import sys


def main():
    data = list(map(int, sys.stdin.read().split()))
    n, K, F = data[0], data[1], data[2]
    total = 0
    on = set()
    for x in data[3:]:
        if x in on or len(on) == K:
            total += len(on) - F
            on = set()
        on.add(x)
    print(total + len(on) - F)


main()
