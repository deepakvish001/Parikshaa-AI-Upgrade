import sys


def main():
    data = list(map(int, sys.stdin.read().split()))
    n, m = data[0], data[1]
    routes = []
    at = 2
    for _ in range(m):
        c, size = data[at], data[at + 1]
        routes.append((c, set(data[at + 2:at + 2 + size])))
        at += 2 + size
    seen = {(1, 0)}
    front = [(1, 0)]
    rides = 0
    while front:
        if any(stop == n for stop, _ in front):
            print(rides)
            return
        rides += 1
        new = []
        for stop, last in front:
            for c, stops in routes:
                if c != last and stop in stops:
                    for other in stops:
                        if (other, c) not in seen:
                            seen.add((other, c))
                            new.append((other, c))
        front = new
    print(-1)


main()
