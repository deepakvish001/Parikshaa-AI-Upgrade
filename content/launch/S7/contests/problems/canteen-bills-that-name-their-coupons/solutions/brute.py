import sys


def main():
    data = sys.stdin.read().split()
    v = [int(x) for x in data[1:]]
    totals = [0]
    for c in v:
        totals += [t + c for t in totals]
    seen = {}
    for t in totals:
        seen[t] = seen.get(t, 0) + 1
    print(sum(1 for t, k in seen.items() if t > 0 and k == 1))


main()
