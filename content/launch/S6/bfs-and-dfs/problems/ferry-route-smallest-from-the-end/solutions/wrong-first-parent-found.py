import sys


def book_route(n, u, v):
    # Return the chosen route as a list from 1 to n, or an empty list.
    ferry = [[] for _ in range(n + 1)]
    for a, b in zip(u, v):
        ferry[a].append(b)
        ferry[b].append(a)
    rides = [-1] * (n + 1)
    rides[1] = 0
    queue = [1]
    for x in queue:
        for y in ferry[x]:
            if rides[y] < 0:
                rides[y] = rides[x] + 1
                queue.append(y)  # viz: found
    if rides[n] < 0:
        return []
    route = [n]
    while route[-1] != 1:
        x = route[-1]
        back = next(y for y in ferry[x] if rides[y] == rides[x] - 1)
        route.append(back)  # viz: step
    return route[::-1]


def main():
    data = [int(x) for x in sys.stdin.read().split()]
    route = book_route(data[0], data[2::2], data[3::2])
    if route:
        print(len(route) - 1)
        print(*route)
    else:
        print(-1)


main()
