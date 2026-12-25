import sys


def main():
    data = [int(x) for x in sys.stdin.read().split()]
    n, q = data[0], data[1]
    flights = [(data[2 + 2 * i], data[3 + 2 * i]) for i in range(n)]
    at = 2 + 2 * n
    for _ in range(q):
        kind, x, y, z = data[at:at + 4]
        at += 4
        if kind == 1:
            flights[x - 1] = (y, z)
        else:
            free = z
            for arrive, need in flights[x - 1:y]:
                if arrive > free:
                    free = arrive
                free += need
            print(free)


main()
