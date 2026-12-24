import sys


def main():
    data = sys.stdin.read().split()
    n, s = int(data[0]), int(data[1])
    x = [int(v) for v in data[2:2 + n]]
    r = [int(v) for v in data[2 + n:]]
    left = list(range(n))
    at, time, lost = s, 0, 0

    def minutes(k):
        return x[k] - at if x[k] >= at else 2 * (at - x[k])

    while left:
        k = min(left, key=minutes)
        time += minutes(k)
        at = x[k]
        lost += r[k] * time
        left.remove(k)
    print(lost)


main()
