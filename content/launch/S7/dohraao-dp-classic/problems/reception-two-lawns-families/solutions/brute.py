import sys


def main():
    from itertools import product
    data = list(map(int, sys.stdin.read().split()))
    n, A, B = data[:3]
    s = data[3:]
    best = (0, 0)
    for plan in product((0, 1, 2), repeat=n):
        g = sum(s[i] for i in range(n) if plan[i] == 1)
        t = sum(s[i] for i in range(n) if plan[i] == 2)
        if g <= A and t <= B:
            best = max(best, (g + t, -sum(p > 0 for p in plan)))
    print(best[0], -best[1])


main()
