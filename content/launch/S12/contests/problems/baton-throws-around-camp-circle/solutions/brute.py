import sys


def main():
    data = sys.stdin.read().split()
    n, m = int(data[0]), int(data[1])
    a = [int(x) for x in data[2:]]
    seen = set()
    places = set()
    at = 0
    step = 0
    while (at, step) not in seen:
        seen.add((at, step))
        places.add(at)
        at = (at + a[step]) % n
        step = (step + 1) % m
    print(len(places))


main()
