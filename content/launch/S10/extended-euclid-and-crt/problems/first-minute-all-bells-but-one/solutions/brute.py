import sys


def main():
    data = sys.stdin.read().split()
    n = int(data[0])
    bells = [(int(data[2 * i + 1]), int(data[2 * i + 2])) for i in range(n)]
    period = 1
    for p, _ in bells:
        a, b = period, p
        while b:
            a, b = b, a % b
        period = period // a * p
    for x in range(period):
        silent = 0
        for p, r in bells:
            if x % p != r:
                silent += 1
                if silent > 1:
                    break
        if silent <= 1:
            print(x)
            return
    print(-1)


main()
