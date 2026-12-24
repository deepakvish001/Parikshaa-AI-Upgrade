import sys


def islands_at_rides(n, u, v, s, k):
    # Return how many islands need exactly k rides from island s.
    ferry = [[] for _ in range(n + 1)]
    for a, b in zip(u, v):
        ferry[a].append(b)
        ferry[b].append(a)
    rides = [-1] * (n + 1)
    rides[s] = 0
    queue = [s]
    for x in queue:
        for y in ferry[x]:  # viz: visit
            if rides[y] < 0:
                rides[y] = rides[x] + 1
                queue.append(y)
    return sum(1 for r in rides if 0 <= r <= k)


def main():
    data = [int(x) for x in sys.stdin.read().split()]
    n, s, k = data[0], data[2], data[3]
    print(islands_at_rides(n, data[4::2], data[5::2], s, k))


main()
