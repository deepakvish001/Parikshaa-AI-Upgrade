import sys


def main():
    data = list(map(int, sys.stdin.read().split()))
    k, T = data[0], data[1]
    bells = [(data[2 + 2 * i], data[3 + 2 * i]) for i in range(k)]
    total = 0
    for second in range(1, T + 1):
        for start, period in bells:
            if second >= start and (second - start) % period == 0:
                total += 1
                break
    print(total)


main()
