import sys


def main():
    data = sys.stdin.read().split()
    n = int(data[0])
    shifts = [(int(data[1 + 2 * i]), int(data[2 + 2 * i])) for i in range(n)]
    cuts = sorted({t for shift in shifts for t in shift})
    alone = [0] * n
    for a, b in zip(cuts, cuts[1:]):
        on = [i for i, (s, e) in enumerate(shifts) if s <= a and b <= e]
        if len(on) == 1:
            alone[on[0]] += b - a
    best = max(alone)
    print(alone.index(best) + 1, best)


main()
