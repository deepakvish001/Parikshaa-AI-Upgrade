import sys


def main():
    data = list(map(int, sys.stdin.read().split()))
    n, k = data[0], data[1]
    orders = [(data[2 + 2 * i], data[3 + 2 * i]) for i in range(n)]
    orders.sort(key=lambda o: o[0] / o[1])
    master = pupil = total = 0
    for t, w in orders:
        if master + t <= pupil + k * t:
            master += t
            total += w * master
        else:
            pupil += k * t
            total += w * pupil
    print(total)


main()
