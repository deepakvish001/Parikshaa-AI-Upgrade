import sys


def main():
    data = list(map(int, sys.stdin.read().split()))
    n, m, q = data[:3]
    dye = data[3:3 + n]
    at = 3 + n
    joins = [(data[at + 2 * i] - 1, data[at + 2 * i + 1] - 1) for i in range(m)]
    at += 2 * m
    for i in range(q):
        u, c = data[at + 2 * i] - 1, data[at + 2 * i + 1]
        label = list(range(n))
        answer = 0 if dye[u] == c else -1
        for t, (a, b) in enumerate(joins, start=1):
            if answer >= 0:
                break
            old, new = label[b], label[a]
            if old != new:
                label = [new if x == old else x for x in label]
            if any(label[w] == label[u] and dye[w] == c for w in range(n)):
                answer = t
        print(answer)


main()
