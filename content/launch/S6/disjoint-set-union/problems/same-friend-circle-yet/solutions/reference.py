import sys


def root(parent, x):
    while parent[x] != x:
        parent[x] = parent[parent[x]]
        x = parent[x]
    return x


def same_circle(n, events):
    # events is a list of (t, a, b). Return "yes"/"no" for each question.
    parent = list(range(n + 1))
    size = [1] * (n + 1)
    answers = []
    for t, a, b in events:
        ra, rb = root(parent, a), root(parent, b)
        if t == 1:
            if ra != rb:
                if size[ra] < size[rb]:
                    ra, rb = rb, ra
                parent[rb] = ra
                size[ra] += size[rb]
            rb = root(parent, b)  # viz: join
        else:
            answers.append("yes" if ra == rb else "no")  # viz: ask
    return answers


def main():
    data = sys.stdin.read().split()
    n, q = int(data[0]), int(data[1])
    events = [(int(data[i]), int(data[i + 1]), int(data[i + 2])) for i in range(2, 2 + 3 * q, 3)]
    print("\n".join(same_circle(n, events)))


main()
