import sys
from itertools import combinations


def main():
    data = list(map(int, sys.stdin.read().split()))
    hours, m, k = data[:3]
    shifts = [data[3 + 3 * i:6 + 3 * i] for i in range(m)]
    best = -1
    for chosen in combinations(shifts, k):
        pay = sum(s[2] for s in chosen)
        if best != -1 and pay >= best:
            continue
        watched = set()
        for a, b, _ in chosen:
            watched.update(range(a, b + 1))
        if len(watched) == hours:
            best = pay
    print(best)


main()
