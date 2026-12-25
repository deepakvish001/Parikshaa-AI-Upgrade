import sys


def main():
    data = list(map(int, sys.stdin.read().split()))
    m, n = data[0], data[1]
    trains = [(data[2 + 2 * i], data[3 + 2 * i]) for i in range(n)]
    best = [(-1, 0)] * (m + 1)
    for chosen in range(1 << m):
        value = 0
        for zones, fare in trains:
            if bin(zones & ~chosen).count("1") <= 1:
                value += fare
        d = bin(chosen).count("1")
        if value > best[d][0]:
            best[d] = (value, 1)
        elif value == best[d][0]:
            best[d] = (value, best[d][1] + 1)
    for value, ways in best:
        print(value, ways)


main()
