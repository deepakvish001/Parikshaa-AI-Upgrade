import sys


def root(parent, x):
    while parent[x] != x:
        parent[x] = parent[parent[x]]
        x = parent[x]
    return x


def pair_counts(n, notices):
    # notices is a list of (a, b). Return the number of pairs after each notice.
    parent = list(range(n + 1))
    size = [1] * (n + 1)
    pairs = 0
    answers = []
    for a, b in notices:
        ra, rb = root(parent, a), root(parent, b)
        if ra != rb:
            if size[ra] < size[rb]:
                ra, rb = rb, ra
            pairs += size[ra] * size[rb]
            parent[rb] = ra
            size[ra] += size[rb]
        answers.append(pairs)  # viz: merge
    return answers


def main():
    data = sys.stdin.read().split()
    n, m = int(data[0]), int(data[1])
    notices = [(int(data[i]), int(data[i + 1])) for i in range(2, 2 + 2 * m, 2)]
    print(*pair_counts(n, notices), sep="\n")


main()
