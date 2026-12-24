import sys


def best_route(n, h):
    # Return the post numbers of the halts, or [] when there is no route.
    from bisect import bisect_left

    if n > 1 and h[0] >= h[n - 1]:
        return []
    reach = [0] * n
    reach[n - 1] = 1
    ends = [-h[n - 1]]
    for i in range(n - 2, -1, -1):
        if h[i] < h[n - 1]:
            k = bisect_left(ends, -h[i])
            if k == len(ends):
                ends.append(-h[i])
            else:
                ends[k] = -h[i]
            reach[i] = k + 1  # viz: reach
    route = [1]
    need, last = reach[0] - 1, h[0]
    for i in range(1, n):
        if reach[i] == need and h[i] > last:
            route.append(i + 1)  # viz: halt
            need, last = need - 1, h[i]
    return route


def main():
    data = [int(x) for x in sys.stdin.read().split()]
    route = best_route(data[0], data[1:])
    if route:
        print(len(route))
        print(*route)
    else:
        print(-1)


main()
