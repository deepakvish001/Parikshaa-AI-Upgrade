import sys


def odd_seats(a):
    # Seats 1, 3, 5, ... are boxes 0, 2, 4, ...: start at box 0 and jump by 2.
    # A row of n seats has (n + 1) // 2 odd seats.
    n = len(a)
    res = [0] * ((n + 1) // 2)
    j = 0
    for i in range(0, n, 2):
        res[j] = a[i]  # viz: pick
        j += 1
    return res


def main():
    data = sys.stdin.buffer.read().split()
    n = int(data[0])
    a = [int(x) for x in data[1:1 + n]]
    res = odd_seats(a)
    sys.stdout.write(" ".join(map(str, res)) + "\n")


main()
