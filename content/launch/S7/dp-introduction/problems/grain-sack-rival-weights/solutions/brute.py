import sys


def walk(values, data, i, chosen):
    if i == len(values):
        return sum(x for x in data if x in chosen)
    best = walk(values, data, i + 1, chosen)
    if values[i] - 1 not in chosen:
        best = max(best, walk(values, data, i + 1, chosen | {values[i]}))
    return best


data = [int(x) for x in sys.stdin.read().split()][1:]
print(walk(sorted(set(data)), data, 0, frozenset()))
