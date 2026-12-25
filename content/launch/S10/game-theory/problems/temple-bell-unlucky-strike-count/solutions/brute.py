import sys


def main():
    data = [int(x) for x in sys.stdin.read().split()]
    k, m, days = data[0], data[1], data[3:]
    top = max(days)
    take = [0] * (top + 1)
    for n in range(1, top + 1):
        for s in range(1, min(k, n) + 1):
            if s != m and take[n - s] == 0:
                take[n] = s
                break
    for n in days:
        print(take[n])


main()
