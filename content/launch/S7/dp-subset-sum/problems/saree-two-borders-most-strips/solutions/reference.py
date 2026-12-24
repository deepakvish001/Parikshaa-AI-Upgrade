import sys


def most_strips(n, s):
    # Return the most strips used by two borders of equal length, 0 if none.
    total = sum(s)
    best = [-1] * (total + 1)
    best[0] = 0
    for x in s:
        new = best[:]
        for d in range(total + 1):
            if best[d] < 0:
                continue
            for e in (d + x, abs(d - x)):
                if e <= total and best[d] + 1 > new[e]:
                    new[e] = best[d] + 1
        best = new  # viz: strip
    return best[0]


def main():
    data = [int(x) for x in sys.stdin.read().split()]
    print(most_strips(data[0], data[1:]))


main()
