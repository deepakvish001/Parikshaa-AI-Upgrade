import sys


def count_treks(n, trails):
    order = sorted(trails, key=lambda t: -t[2])
    reach = [0] * (n + 1)
    i = 0
    while i < len(order):
        j = i
        while j < len(order) and order[j][2] == order[i][2]:
            j += 1
        old = {}
        for a, b, _ in order[i:j]:
            old[a] = reach[a]
            old[b] = reach[b]
        for a, b, w in order[i:j]:
            first, second = reach[a], reach[b]
            reach[a] |= second | (1 << b)  # viz: join
            reach[b] |= first | (1 << a)
        i = j
    ones = getattr(int, "bit_count", None) or (lambda value: bin(value).count("1"))
    total = 0
    for camp in range(1, n + 1):
        total += ones(reach[camp]) - (reach[camp] >> camp & 1)
    return total


def main():
    data = sys.stdin.read().split()
    n, m = int(data[0]), int(data[1])
    trails = [(int(data[2 + 3 * i]), int(data[3 + 3 * i]), int(data[4 + 3 * i])) for i in range(m)]
    print(count_treks(n, trails))


main()
