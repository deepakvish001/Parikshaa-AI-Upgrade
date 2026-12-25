import sys


def main():
    data = [int(x) for x in sys.stdin.read().split()]
    n, k = data[0], data[1]
    h = data[2:]
    cuts = []

    def total(marks):
        soil = 0
        top = 0
        for i in range(n):
            if i in marks:
                top = 0
            if h[i] > top:
                top = h[i]
            soil += top - h[i]
        return soil

    for _ in range(k - 1):
        have = set(cuts)
        best = min((c for c in range(1, n) if c not in have), key=lambda c: total(have | {c}))
        cuts.append(best)
    print(total(set(cuts)))


main()
