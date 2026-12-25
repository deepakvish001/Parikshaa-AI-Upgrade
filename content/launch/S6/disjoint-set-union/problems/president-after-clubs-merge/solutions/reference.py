import sys


def root(parent, x):
    while parent[x] != x:
        parent[x] = parent[parent[x]]
        x = parent[x]
    return x


def presidents(n, news):
    # news holds (1, a, b), (2, x, 0) or (3, x, 0). Return the answer of each type 2.
    parent = list(range(n + 1))
    size = [1] * (n + 1)
    boss = list(range(n + 1))
    answers = []
    for t, a, b in news:
        ra = root(parent, a)
        if t == 1:
            rb = root(parent, b)
            if ra != rb:
                if size[rb] > size[ra] or (size[rb] == size[ra] and boss[rb] < boss[ra]):
                    ra, rb = rb, ra
                parent[rb] = ra
                size[ra] += size[rb]
        elif t == 2:
            answers.append(boss[ra])
        else:
            boss[ra] = a
        ra = root(parent, a)  # viz: news
    return answers


def main():
    data = iter(sys.stdin.read().split())
    n, q = int(next(data)), int(next(data))
    news = []
    for _ in range(q):
        t, a = int(next(data)), int(next(data))
        news.append((t, a, int(next(data)) if t == 1 else 0))
    print(*presidents(n, news), sep="\n")


main()
