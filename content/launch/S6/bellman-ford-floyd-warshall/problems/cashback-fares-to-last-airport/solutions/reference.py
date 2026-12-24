import sys


def cheapest_fare(n, flights):
    # flights is a list of (u, v, w). Return the smallest total, or None.
    best = {1: 0}
    for _ in range(n - 1):
        changed = False
        for u, v, w in flights:
            if u in best and (v not in best or best[u] + w < best[v]):
                best[v] = best[u] + w  # viz: lower
                changed = True
        if not changed:
            break
    return best.get(n)


def main():
    data = list(map(int, sys.stdin.read().split()))
    n, m = data[0], data[1]
    flights = [tuple(data[2 + 3 * i:5 + 3 * i]) for i in range(m)]
    answer = cheapest_fare(n, flights)
    print("unreachable" if answer is None else answer)


main()
