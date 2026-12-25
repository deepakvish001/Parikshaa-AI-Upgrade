import sys


def root(parent, x):
    while parent[x] != x:
        parent[x] = parent[parent[x]]
        x = parent[x]
    return x


def hall_requests(n, k, requests):
    # requests is a list of (a, b). Return (list of answers, number of clubs).
    parent = list(range(n + 1))
    size = [1] * (n + 1)
    clubs = n
    answers = []
    for a, b in requests:
        ra, rb = root(parent, a), root(parent, b)
        if ra == rb:
            answers.append("same")
        elif size[ra] + size[rb] > k:
            answers.append("full")
        else:
            if size[ra] < size[rb]:
                ra, rb = rb, ra
            parent[rb] = ra
            size[ra] += size[rb]
            clubs -= 1
            answers.append("joined")
        ra = root(parent, a)  # viz: request
    return answers, clubs


def main():
    data = sys.stdin.read().split()
    n, k, m = int(data[0]), int(data[1]), int(data[2])
    requests = [(int(data[i]), int(data[i + 1])) for i in range(3, 3 + 2 * m, 2)]
    answers, clubs = hall_requests(n, k, requests)
    print(*answers, clubs, sep="\n")


main()
