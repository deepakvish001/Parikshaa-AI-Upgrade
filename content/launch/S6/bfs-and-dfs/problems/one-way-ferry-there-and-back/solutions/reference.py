import sys


def round_trip(n, u, v, t):
    # ferry i goes from u[i] to v[i]. Return the fewest rides there and back, or -1.
    ferry = [[] for _ in range(n + 1)]
    for a, b in zip(u, v):
        ferry[a].append(b)

    def fewest(start, goal):
        rides = [-1] * (n + 1)
        rides[start] = 0
        queue = [start]
        for x in queue:
            for y in ferry[x]:  # viz: visit
                if rides[y] < 0:
                    rides[y] = rides[x] + 1
                    queue.append(y)
        return rides[goal]

    go = fewest(1, t)
    back = fewest(t, 1)
    return -1 if go < 0 or back < 0 else go + back


def main():
    data = [int(x) for x in sys.stdin.read().split()]
    n, t = data[0], data[2]
    print(round_trip(n, data[3::2], data[4::2], t))


main()
