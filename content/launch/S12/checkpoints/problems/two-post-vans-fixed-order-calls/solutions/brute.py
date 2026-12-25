import sys


def main():
    data = list(map(int, sys.stdin.read().split()))
    n, p, q, s, t = data[:5]
    best = {(s, t): 0}
    for x in data[5:]:
        new = {}
        for (a, b), cost in best.items():
            for state, extra in (((x, b), p * abs(x - a)), ((a, x), q * abs(x - b))):
                v = cost + extra
                if v < new.get(state, v + 1):
                    new[state] = v
        best = new
    print(min(best.values()))


main()
