import sys


def root(parent, x):
    while parent[x] != x:
        parent[x] = parent[parent[x]]
        x = parent[x]
    return x


def fund_ledger(n, entries):
    # entries is a list of (t, a, b). Return one number for each entry with t = 3.
    parent = list(range(n + 1))
    size = [1] * (n + 1)
    box = [0] * (n + 1)
    answers = []
    for t, a, b in entries:
        ra = root(parent, a)
        if t == 1:
            rb = root(parent, b)
            if ra != rb:
                if size[ra] < size[rb]:
                    ra, rb = rb, ra
                parent[rb] = ra
                size[ra] += size[rb]
                box[ra] += box[rb]
            else:
                box[ra] += box[ra]
        elif t == 2:
            box[ra] += b
        elif box[ra] >= b:
            box[ra] -= b
            answers.append(box[ra])
        else:
            answers.append(-1)
        ra = root(parent, a)  # viz: entry
    return answers


def main():
    data = sys.stdin.read().split()
    n, q = int(data[0]), int(data[1])
    entries = [(int(data[i]), int(data[i + 1]), int(data[i + 2])) for i in range(2, 2 + 3 * q, 3)]
    print(*fund_ledger(n, entries), sep="\n")


main()
