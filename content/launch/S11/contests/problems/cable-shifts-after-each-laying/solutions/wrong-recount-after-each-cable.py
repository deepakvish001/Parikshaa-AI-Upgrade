import sys


def shift_gaps(n, cables):
    parent = list(range(n + 1))
    degree = [0] * (n + 1)
    odd = [0] * (n + 1)
    parity = [0] * (n + 1)

    def root(x):
        while parent[x] != x:
            parent[x] = parent[parent[x]]
            x = parent[x]
        return x

    odd_boxes = stuck = 0
    answers = []
    for index, (u, v) in enumerate(cables):
        for x, y in cables[:index]:
            root(x)
            root(y)
        a, b = root(u), root(v)
        if not odd[a] and parity[a]:
            stuck -= 1
        if a != b:
            if not odd[b] and parity[b]:
                stuck -= 1
            parent[b] = a
            odd[a] += odd[b]
            parity[a] ^= parity[b]
        for box in (u, v):
            degree[box] += 1
            change = 1 if degree[box] % 2 else -1
            odd[a] += change
            odd_boxes += change
        parity[a] ^= 1
        if not odd[a] and parity[a]:
            stuck += 1
        answers.append(odd_boxes + 2 * stuck)  # viz: cable
    return answers


def main():
    data = sys.stdin.read().split()
    n, m = int(data[0]), int(data[1])
    cables = [(int(data[2 + 2 * i]), int(data[3 + 2 * i])) for i in range(m)]
    print(*shift_gaps(n, cables))


main()
