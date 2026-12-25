import sys


def main():
    data = [int(v) for v in sys.stdin.read().split()]
    n = data[0]
    guards = [data[1 + 3 * i:4 + 3 * i] for i in range(n)]
    gx, gy, gr = guards[0]
    total = 0
    for x in range(gx - gr, gx + gr + 1):
        for y in range(gy - gr, gy + gr + 1):
            if all(max(abs(x - a), abs(y - b), abs(x - a + y - b)) <= c for a, b, c in guards):
                total += 1
    print(total)


main()
