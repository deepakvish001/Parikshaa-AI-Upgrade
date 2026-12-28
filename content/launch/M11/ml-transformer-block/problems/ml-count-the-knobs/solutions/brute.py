import sys


def count_knobs(vocab, ctx, d, layers, heads, hidden, bias, tied):
    arrays = [(0, vocab, d), (1, ctx, d)]
    for _ in range(layers):
        for _ in range(4):
            arrays.append((2, d, d))
            if bias:
                arrays.append((2, 1, d))
        for a, b in ((d, hidden), (hidden, d)):
            arrays.append((3, a, b))
            if bias:
                arrays.append((3, 1, b))
        for _ in range(2):
            arrays.append((4, 1, d))
            if bias:
                arrays.append((4, 1, d))
    arrays.append((4, 1, d))
    if bias:
        arrays.append((4, 1, d))
    if not tied:
        arrays.append((5, d, vocab))
    parts = [0] * 7
    for part, a, b in arrays:
        parts[part] += a * b
        parts[6] += a * b
    return parts


def main():
    data = [int(v) for v in sys.stdin.read().split()]
    for c in range(data[0]):
        print(*count_knobs(*data[1 + 8 * c:9 + 8 * c]))


main()
