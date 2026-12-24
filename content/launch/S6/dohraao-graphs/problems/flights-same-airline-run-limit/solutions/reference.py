import sys


def fewest_flights(n, k, flights):
    out = [[] for _ in range(n + 1)]
    for u, v, a in flights:
        out[u].append((v, a))
    seen = [False] * ((n + 1) * 4 * (k + 1))
    queue = [(1, 0, 0, 0)]
    for city, last, run, steps in queue:
        if city == n:
            return steps
        for v, a in out[city]:
            length = run + 1 if a == last else 1
            key = (v * 4 + a) * (k + 1) + length if length <= k else -1
            if key >= 0 and not seen[key]:
                seen[key] = True
                queue.append((v, a, length, steps + 1))  # viz: go
    return -1


def main():
    data = list(map(int, sys.stdin.read().split()))
    n, m, k = data[:3]
    flights = [data[3 + 3 * i:6 + 3 * i] for i in range(m)]
    print(fewest_flights(n, k, flights))


main()
