from functools import cmp_to_key, reduce
~ def best_order(x, counters):
    # TODO: your code here
    return [], 0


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
