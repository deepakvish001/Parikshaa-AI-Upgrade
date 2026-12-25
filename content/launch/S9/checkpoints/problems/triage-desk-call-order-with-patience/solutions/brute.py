import sys


def main():
    import itertools

    data = [int(x) for x in sys.stdin.read().split()]
    n, k = data[0], data[1]
    u = data[2:2 + n]
    best_key = None
    best = None
    for order in itertools.permutations(range(n)):
        passed = [0] * n
        for at, who in enumerate(order):
            for later in order[at + 1:]:
                if later < who:
                    passed[later] += 1
        if max(passed) > k:
            continue
        key = [(u[who], -who) for who in order]
        if best_key is None or key > best_key:
            best_key = key
            best = order
    print(*[who + 1 for who in best])


main()
