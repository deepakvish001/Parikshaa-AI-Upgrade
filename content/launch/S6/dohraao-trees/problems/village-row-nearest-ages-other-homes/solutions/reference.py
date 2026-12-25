import sys


def closest_ages(n, parent, age):
    # parent[i] for i = 2..n, age[i] for i = 1..n
    gen = [0] * (n + 1)
    for i in range(2, n + 1):
        gen[i] = gen[parent[i]] + 1
    order = sorted(range(1, n + 1), key=lambda i: (gen[i], age[i]))
    best = -1
    for at in range(1, n):
        a, b = order[at - 1], order[at]
        usable = gen[a] == gen[b] and parent[a] != parent[b]  # viz: look
        if usable and (best < 0 or age[b] - age[a] < best):
            best = age[b] - age[a]
    return best


def main():
    data = sys.stdin.read().split()
    n = int(data[0])
    age = [0] + [int(x) for x in data[1:n + 1]]
    parent = [0, 0] + [int(x) for x in data[n + 1:]]
    print(closest_ages(n, parent, age))


main()
