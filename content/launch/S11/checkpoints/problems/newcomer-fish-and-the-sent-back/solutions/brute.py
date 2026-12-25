import sys


def main():
    data = list(map(int, sys.stdin.read().split()))
    k, g, q = data[0], data[1], data[2]
    c = data[3 : 3 + k]
    at = 3 + k
    groups = [(data[at + 2 * i], data[at + 2 * i + 1]) for i in range(g)]
    at += 2 * g
    for _ in range(q):
        m, t = data[at], data[at + 1]
        at += 2
        every = groups + [(m, t)]
        worst = 0
        for s in range(1 << k):
            fish = sum(amount for mask, amount in every if mask | s == s)
            room = sum(c[j] for j in range(k) if s >> j & 1)
            worst = max(worst, fish - room)
        print(worst)


main()
