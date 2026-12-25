import sys


def common_routine(a, b, c):
    # Return the length of the longest subsequence that a, b and c all share.
    new = [[0] * (len(c) + 1) for _ in range(len(b) + 1)]
    for x in a:
        old = new
        new = [[0] * (len(c) + 1) for _ in range(len(b) + 1)]
        for j, y in enumerate(b):
            up, row, same = new[j], new[j + 1], x == y
            before, over = old[j], old[j + 1]
            for k, z in enumerate(c):
                if same and x == z:
                    row[k + 1] = before[k] + 1  # viz: match
                    continue
                best = over[k + 1]
                if up[k + 1] > best:
                    best = up[k + 1]
                row[k + 1] = row[k] if row[k] > best else best
    return new[len(b)][len(c)]


def main():
    a, b, c = sys.stdin.read().split()
    print(common_routine(a, b, c))


main()
