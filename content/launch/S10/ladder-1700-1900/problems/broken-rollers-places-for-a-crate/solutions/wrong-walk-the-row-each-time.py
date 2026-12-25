import sys


def main():
    data = sys.stdin.read().split()
    n, m, q = int(data[0]), int(data[1]), int(data[2])
    b = [int(x) for x in data[3:3 + m]]
    at = 3 + m
    for i in range(q):
        t, need = int(data[at + 2 * i]), int(data[at + 2 * i + 1])
        broken = set(b[:t])
        run, places = 0, 0
        for roller in range(1, n + 1):
            run = 0 if roller in broken else run + 1
            if run >= need:
                places += 1
        print(places)


main()
