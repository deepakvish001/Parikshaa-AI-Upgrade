import sys


def most_strips(n, s):
    # Return the most strips used by two borders of equal length, 0 if none.
    total = sum(s)
    best = {0: (0, 0)}
    for x in s:
        new = dict(best)
        for d, (length, used) in best.items():
            for e, got in ((d + x, (length + x, used + 1)), (abs(d - x), (length + x, used + 1))):
                if got > new.get(e, (-1, -1)):
                    new[e] = got
        best = new
    return best[0][1]


def main():
    data = [int(x) for x in sys.stdin.read().split()]
    print(most_strips(data[0], data[1:]))


main()
