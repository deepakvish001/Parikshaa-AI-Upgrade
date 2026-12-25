import sys


def thali_pairs(dals, sabzis, budget):
    return [(dal, sabzi) for (dal, p), (sabzi, q) in zip(dals, sabzis) if p + q <= budget]


def main():
    data = sys.stdin.read().split()
    d, s, budget = int(data[0]), int(data[1]), int(data[2])
    rows = [(data[i], int(data[i + 1])) for i in range(3, 3 + 2 * (d + s), 2)]
    dals, sabzis = rows[:d], rows[d:]
    before = (list(dals), list(sabzis))
    pairs = thali_pairs(dals, sabzis, budget)
    if (dals, sabzis) != before:
        print("lists changed")
        return
    if not isinstance(pairs, list) or not all(isinstance(p, tuple) and len(p) == 2 for p in pairs):
        print("not a list of pairs")
        return
    print(len(pairs))
    for dal, sabzi in pairs:
        print(dal, sabzi)


main()
