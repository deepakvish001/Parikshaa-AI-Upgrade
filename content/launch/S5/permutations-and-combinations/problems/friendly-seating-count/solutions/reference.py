import sys

sys.setrecursionlimit(10000)


def count_seatings(h, d, used, last, placed):
    # Seats 0..placed-1 are filled, friend `last` sits in seat placed-1 (-1: no one yet),
    # used[i] tells who is seated. Returns how many ways there are to fill the other seats
    # so that every two neighbours differ in height by at most d.
    n = len(h)
    if placed == n:
        return 1  # viz: full
    total = 0
    for i in range(n):
        if used[i]:
            continue
        if last != -1 and abs(h[i] - h[last]) > d:
            continue  # viz: cut
        used[i] = True
        total += count_seatings(h, d, used, i, placed + 1)
        used[i] = False
    return total


def main():
    data = sys.stdin.buffer.read().split()
    n, d = int(data[0]), int(data[1])
    h = [int(x) for x in data[2:2 + n]]
    print(count_seatings(h, d, [False] * n, -1, 0))


main()
