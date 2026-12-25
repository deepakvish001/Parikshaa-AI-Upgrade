import sys


def main():
    data = list(map(int, sys.stdin.read().split()))
    n, D = data[0], data[1]
    a, u, p = data[2:2 + n], data[2 + n:2 + 2 * n], data[2 + 2 * n:2 + 3 * n]
    states = {(): 0}
    for j in range(n):
        new = {}
        for stock, income in states.items():
            # stock holds pairs (last fresh day, pieces), oldest first
            fresh = [x for x in stock if x[0] >= j]
            if a[j]:
                fresh.append((j + D, a[j]))
            for sold in range(min(u[j], sum(x[1] for x in fresh)) + 1):
                left, rest = sold, []
                for last, pieces in fresh:
                    take = min(left, pieces)
                    left -= take
                    if pieces > take:
                        rest.append((last, pieces - take))
                key = tuple(rest)
                value = income + sold * p[j]
                if value > new.get(key, -1):
                    new[key] = value
        states = new
    print(max(states.values()))


main()
