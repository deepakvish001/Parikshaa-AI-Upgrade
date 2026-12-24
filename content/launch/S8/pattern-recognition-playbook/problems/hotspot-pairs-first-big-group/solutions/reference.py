import sys


def first_big(n, k, links):
    # links holds (u, v). Return the 1-based number of the first good link, or -1.
    boss = list(range(n + 1))
    people = [1] * (n + 1)

    def lead(x):
        while boss[x] != x:
            boss[x] = boss[boss[x]]
            x = boss[x]
        return x

    for i, (u, v) in enumerate(links):
        a, b = lead(u), lead(v)
        if a != b:  # viz: link
            if people[a] < people[b]:
                a, b = b, a
            boss[b] = a
            people[a] += people[b]  # viz: join
            if people[a] >= k:
                return i + 1
    return -1


def main():
    data = sys.stdin.read().split()
    n, m, k = int(data[0]), int(data[1]), int(data[2])
    links = [(int(data[3 + 2 * i]), int(data[4 + 2 * i])) for i in range(m)]
    print(first_big(n, k, links))


main()
