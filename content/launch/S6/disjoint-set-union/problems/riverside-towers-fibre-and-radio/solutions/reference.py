import sys


def root(parent, x):
    while parent[x] != x:
        parent[x] = parent[parent[x]]
        x = parent[x]
    return x


def tower_orders(n, orders):
    # orders holds (t, a, b). Return (pieces laid, networks) after each order.
    parent = list(range(n + 1))
    after = list(range(n + 1))
    count = n
    answers = []

    def link(a, b):
        ra, rb = root(parent, a), root(parent, b)
        if ra == rb:
            return 0
        parent[ra] = rb
        return 1

    for t, a, b in orders:
        laid = 0
        if t == 1:
            gap = root(after, a)
            while gap < b:
                laid += 1
                count -= link(gap, gap + 1)
                after[gap] = gap + 1
                gap = root(after, gap + 1)
        else:
            count -= link(a, b)
        answers.append((laid, count))  # viz: order
    return answers


def main():
    data = sys.stdin.read().split()
    n, q = int(data[0]), int(data[1])
    orders = [(int(data[i]), int(data[i + 1]), int(data[i + 2])) for i in range(2, 2 + 3 * q, 3)]
    for laid, count in tower_orders(n, orders):
        print(laid, count)


main()
