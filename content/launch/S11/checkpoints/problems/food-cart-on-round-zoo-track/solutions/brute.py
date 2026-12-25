import sys


def main():
    data = sys.stdin.read().split()
    n, k, m = int(data[0]), int(data[1]), int(data[2])
    first = {}
    place = 0
    for t in range(n):
        first.setdefault(place, t)
        place = (place + k) % n
    times = [first.get(int(x), -1) for x in data[3:3 + m]]
    print(-1 if -1 in times else max(times))


main()
