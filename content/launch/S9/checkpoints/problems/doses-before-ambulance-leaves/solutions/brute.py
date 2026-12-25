import sys


def main():
    import itertools
    data = list(map(int, sys.stdin.read().split()))
    n, D = data[0], data[1]
    doses = list(zip(data[2:2 + n], data[2 + n:]))
    best = None
    for order in itertools.permutations(doses):
        busy, ready = 0, 0
        for m, s in order:
            busy += m
            ready = max(ready, busy + s)
        if best is None or ready < best:
            best = ready
    print(D - best if D >= best else -1)


main()
