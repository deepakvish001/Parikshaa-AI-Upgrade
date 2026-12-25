import sys


def main():
    data = list(map(int, sys.stdin.read().split()))
    p, k = data[0], data[1]
    m = p ** k
    boss = list(range(m))

    def root(x):
        while boss[x] != x:
            boss[x] = boss[boss[x]]
            x = boss[x]
        return x

    groups = m
    answers = []
    for a in data[3:]:
        for x in range(m):
            u, v = root(x), root(a * x % m)
            if u != v:
                boss[u] = v
                groups -= 1
        answers.append(groups)
    print(*answers)


main()
