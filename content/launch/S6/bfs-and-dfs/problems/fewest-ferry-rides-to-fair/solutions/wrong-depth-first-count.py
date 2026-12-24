import sys


def fewest_rides(n, u, v, t):
    # Return the fewest rides from island 1 to island t, or -1.
    ferry = [[] for _ in range(n + 1)]
    for a, b in zip(u, v):
        ferry[a].append(b)
        ferry[b].append(a)
    rides = [-1] * (n + 1)
    rides[1] = 0
    queue = [1]
    while queue:
        x = queue.pop()
        for y in ferry[x]:  # viz: visit
            if rides[y] < 0:
                rides[y] = rides[x] + 1
                queue.append(y)
    return rides[t]


def main():
    data = [int(x) for x in sys.stdin.read().split()]
    n, t = data[0], data[2]
    print(fewest_rides(n, data[3::2], data[4::2], t))


main()
