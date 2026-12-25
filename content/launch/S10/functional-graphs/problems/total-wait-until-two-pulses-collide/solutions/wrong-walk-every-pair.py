import sys


def main():
    data = list(map(int, sys.stdin.read().split()))
    n = data[0]
    to = [0] + data[1:]
    pairs = total = 0
    for a in range(1, n + 1):
        for b in range(a + 1, n + 1):
            x, y = a, b
            for minute in range(1, n + 2):
                x, y = to[x], to[y]
                if x == y:
                    pairs += 1
                    total += minute
                    break
    print(pairs, total)


main()
