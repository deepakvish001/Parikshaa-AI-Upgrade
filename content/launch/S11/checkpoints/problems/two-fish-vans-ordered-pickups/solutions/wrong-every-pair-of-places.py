import sys


def main():
    data = list(map(int, sys.stdin.read().split()))
    n, sa, sb, p, q = data[:5]
    states = {(sa, sb): 0}
    for x in data[5:]:
        after = {}
        for (a, b), cost in states.items():
            for key, extra in (((x, b), p * abs(x - a)), ((a, x), q * abs(x - b))):
                if key not in after or cost + extra < after[key]:
                    after[key] = cost + extra
        states = after
    print(min(states.values()))


main()
