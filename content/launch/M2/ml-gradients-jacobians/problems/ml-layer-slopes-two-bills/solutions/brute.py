import sys


def chain_and_bills(weights, slopes):
    first = len(weights[0][0])
    columns = []
    for c in range(first):
        move = [1.0 if i == c else 0.0 for i in range(first)]
        for W, s in zip(weights, slopes):
            move = [s[r] * sum(a * b for a, b in zip(W[r], move)) for r in range(len(W))]
        columns.append(move)
    last = len(weights[-1])
    from_out = from_in = 0
    for i in range(len(weights)):
        rows, cols = len(weights[i]), len(weights[i][0])
        if i < len(weights) - 1:
            from_out += last * rows * cols
        if i > 0:
            from_in += rows * cols * first
    return [[col[r] for col in columns] for r in range(last)], from_out, from_in


def main():
    lines = sys.stdin.read().split("\n")
    at = 1
    for _ in range(int(lines[0])):
        L = int(lines[at])
        at += 1
        weights, slopes = [], []
        for _ in range(L):
            rows, cols = map(int, lines[at].split())
            slopes.append([float(v) for v in lines[at + 1].split()])
            weights.append([[float(v) for v in lines[at + 2 + r].split()] for r in range(rows)])
            at += 2 + rows
        J, a, b = chain_and_bills(weights, slopes)
        print(a, b)
        for row in J:
            print(" ".join("%.6f" % v for v in row))


main()
