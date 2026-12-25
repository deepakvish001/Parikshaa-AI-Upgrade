import sys


def main():
    data = sys.stdin.read().split()
    n, T = int(data[0]), int(data[1])
    asleep = [False] * T
    for i in range(n):
        a, b = int(data[2 + 2 * i]), int(data[3 + 2 * i])
        while a != b:
            asleep[a] = True
            a = (a + 1) % T
    best = run = 0
    for minute in range(2 * T):
        run = 0 if asleep[minute % T] else run + 1
        best = max(best, run)
    print(best)


main()
