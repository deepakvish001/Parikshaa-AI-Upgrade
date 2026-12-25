import sys


def main():
    d = list(map(int, sys.stdin.read().split()))
    n, m, cap = d[:3]
    w = d[3:3 + n]
    bad = set()
    for i in range(m):
        a, b = d[3 + n + 2 * i] - 1, d[4 + n + 2 * i] - 1
        bad.add((a, b))
        bad.add((b, a))
    best = [n]
    bags = []

    def place(i):
        if i == n:
            best[0] = min(best[0], len(bags))
            return
        for bag in bags:
            if sum(w[j] for j in bag) + w[i] <= cap and not any((i, j) in bad for j in bag):
                bag.append(i)
                place(i + 1)
                bag.pop()
        bags.append([i])
        place(i + 1)
        bags.pop()

    place(0)
    print(best[0])


main()
