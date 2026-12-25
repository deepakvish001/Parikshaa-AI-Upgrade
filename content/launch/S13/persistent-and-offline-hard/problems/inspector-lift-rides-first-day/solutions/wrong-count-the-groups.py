import sys


def main():
    data = list(map(int, sys.stdin.read().split()))
    n, m, q = data[:3]
    base = 3 + 2 * m
    trips = [tuple(data[base + 3 * i:base + 3 * i + 3]) for i in range(q)]
    label = list(range(n + 1))
    answer = [-1] * q
    for day in range(m + 1):
        if day > 0:
            a, b = label[data[1 + 2 * day]], label[data[2 + 2 * day]]
            label = [a if x == b else x for x in label]
        for j, (l, r, k) in enumerate(trips):
            if answer[j] < 0 and len(set(label[l:r + 1])) - 1 <= k:
                answer[j] = day
    print("\n".join(map(str, answer)))


main()
