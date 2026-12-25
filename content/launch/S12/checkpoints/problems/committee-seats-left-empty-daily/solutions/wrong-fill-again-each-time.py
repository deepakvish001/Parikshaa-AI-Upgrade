import sys


def main():
    data = list(map(int, sys.stdin.read().split()))
    n, m, q = data[:3]
    a = data[3:3 + n]
    b = data[3 + n:3 + n + m]
    for x in range(q):
        t, k, c = data[3 + n + m + 3 * x:6 + n + m + 3 * x]
        if t == 1:
            a[k - 1] += c
        else:
            b[k - 1] += c
        room = list(a)
        empty = 0
        for need in sorted(b, reverse=True):
            room.sort(reverse=True)
            got = 0
            while got < need and got < n and room[got] > 0:
                room[got] -= 1
                got += 1
            empty += need - got
        print(empty)


main()
