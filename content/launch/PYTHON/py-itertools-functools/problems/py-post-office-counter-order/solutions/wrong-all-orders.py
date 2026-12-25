from functools import cmp_to_key, reduce


def compare(a, b):
    left = a[2] * (b[1] - 1)
    right = b[2] * (a[1] - 1)
    if left != right:
        return -1 if left < right else 1
    return -1 if a[0] < b[0] else 1


def best_order(x, counters):
    from itertools import permutations
    order = min(permutations(counters), key=lambda o: (reduce(lambda v, c: v * c[1] + c[2], o, x), [c[0] for c in o]))
    charge = reduce(lambda value, c: value * c[1] + c[2], order, x)
    return [c[0] for c in order], charge


def main():
    n, x = map(int, input().split())
    counters = []
    for _ in range(n):
        name, m, p = input().split()
        counters.append((name, int(m), int(p)))
    names, charge = best_order(x, counters)
    print(*names)
    print(charge)


main()
