import sys


def main():
    data = [int(x) for x in sys.stdin.read().split()]
    n, limit, p, q = data[:4]
    states = {(p, q, 0): 0, (q, p, 0): 0}  # (level of the last cage, level of the other, run) -> travel
    for i in range(n):
        a, b = data[4 + 2 * i], data[5 + 2 * i]
        after = {}
        for (last, other, run), travel in states.items():
            if run < limit:
                key = (b, other, run + 1)
                cost = travel + abs(last - a) + abs(a - b)
                if cost < after.get(key, 1 << 60):
                    after[key] = cost
            key = (b, last, 1)
            cost = travel + abs(other - a) + abs(a - b)
            if cost < after.get(key, 1 << 60):
                after[key] = cost
        states = after
    print(min(states.values()))


main()
