import sys


def easier_pace(losses, rate, factor, patience, gain, rest, smallest):
    rates, cuts = [], []
    target = None
    began = 0
    rest_until = 0
    for i, loss in enumerate(losses, 1):
        broken = loss != loss
        if not broken and (target is None or loss < target):
            target = loss * (1 - gain)
            began = i
        if i <= rest_until:
            began = i
        if i - began > patience:
            lower = rate * factor
            if lower < smallest:
                lower = smallest
            if lower < rate:
                cuts.append(i)
            rate = lower
            began = i
            rest_until = i + rest
        rates.append(rate)
    return rates, cuts


def main():
    data = sys.stdin.read().split()
    at = 1
    for _ in range(int(data[0])):
        n, rate, factor = int(data[at]), float(data[at + 1]), float(data[at + 2])
        patience, gain = int(data[at + 3]), float(data[at + 4])
        rest, smallest = int(data[at + 5]), float(data[at + 6])
        at += 7
        losses = [float(x) for x in data[at:at + n]]
        at += n
        rates, cuts = easier_pace(losses, rate, factor, patience, gain, rest, smallest)
        print(" ".join("%.12f" % x for x in rates))
        print(" ".join(str(x) for x in [len(cuts)] + cuts))


main()
