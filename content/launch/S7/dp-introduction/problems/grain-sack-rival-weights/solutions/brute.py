import sys


def walk(values, data, d, i, chosen):
    if i == len(values):
        return sum(x for x in data if x in chosen)
    best = walk(values, data, d, i + 1, chosen)
    if all(values[i] - other > d for other in chosen):
        best = max(best, walk(values, data, d, i + 1, chosen + [values[i]]))
    return best


data = [int(x) for x in sys.stdin.read().split()]
print(walk(sorted(set(data[2:])), data[2:], data[1], 0, []))
