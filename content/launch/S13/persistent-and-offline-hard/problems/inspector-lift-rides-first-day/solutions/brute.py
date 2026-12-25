import sys


def main():
    data = list(map(int, sys.stdin.read().split()))
    n, m, q = data[:3]
    tunnels = [(data[3 + 2 * i], data[4 + 2 * i]) for i in range(m)]
    base = 3 + 2 * m
    trips = [tuple(data[base + 3 * i:base + 3 * i + 3]) for i in range(q)]
    label = list(range(n + 1))
    answer = [-1] * q
    for day in range(m + 1):
        if day > 0:
            u, v = tunnels[day - 1]
            a, b = label[u], label[v]
            label = [a if x == b else x for x in label]
        for j, (l, r, k) in enumerate(trips):
            if answer[j] < 0 and sum(label[i] != label[i + 1] for i in range(l, r)) <= k:
                answer[j] = day
    print("\n".join(map(str, answer)))


main()
