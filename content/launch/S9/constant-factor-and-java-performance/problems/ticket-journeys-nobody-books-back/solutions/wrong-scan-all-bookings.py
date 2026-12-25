import sys


def main():
    data = list(map(int, sys.stdin.read().split()))
    n = data[0]
    trips = [(data[1 + 2 * i], data[2 + 2 * i]) for i in range(n)]
    lonely = 0
    pairs = []
    for a, b in trips:
        found = False
        for c, d in trips:
            if c == b and d == a:
                found = True
                break
        if not found:
            lonely += 1
        elif [min(a, b), max(a, b)] not in pairs:
            pairs.append([min(a, b), max(a, b)])
    print(lonely, len(pairs))


main()
