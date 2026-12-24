import sys


def fewest_flights(n, flights, budget, k):
    # flights is a list of (u, v, w). Return the smallest number of flights, or -1.
    before = {1: 0}
    for used in range(1, k + 1):
        now = dict(before)
        for u, v, w in flights:
            if u in before and (v not in now or before[u] + w < now[v]):
                now[v] = before[u] + w  # viz: better
        if n in now and now[n] <= budget:
            return used
        before = now
    return -1


def main():
    data = list(map(int, sys.stdin.read().split()))
    n, m, budget, k = data[:4]
    flights = [tuple(data[4 + 3 * i:7 + 3 * i]) for i in range(m)]
    print(fewest_flights(n, flights, budget, k))


main()
