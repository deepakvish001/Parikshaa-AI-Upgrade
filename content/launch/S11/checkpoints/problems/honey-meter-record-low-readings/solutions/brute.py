import sys


def main():
    data = sys.stdin.read().split()
    for i in range(int(data[0])):
        N, m, a, b = map(int, data[4 * i + 1:4 * i + 5])
        best, count, last, x = m, 0, 0, b
        for day in range(N):
            if x < best:
                best, count, last = x, count + 1, day
                if best == 0:
                    break
            x = (x + a) % m
        print(count, last)


main()
