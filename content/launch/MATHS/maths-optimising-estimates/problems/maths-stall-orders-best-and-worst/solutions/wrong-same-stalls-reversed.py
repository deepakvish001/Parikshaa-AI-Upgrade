import sys


def best_and_worst(n, m, a, b):
    # stall i earns a[i] a crate, order j moves b[j] crates. Return (largest, smallest).
    a = sorted(a)
    answers = []
    for sign in (1, -1):
        orders = sorted(sign * y for y in b)
        total = 0
        for j, y in enumerate(orders):
            stall = a[j] if y < 0 else a[n - m + j]
            total += stall * y  # viz: give
        answers.append(sign * total)
    ups = sorted(b)
    k = sum(1 for y in ups if y < 0)
    chosen = a[:k] + a[n - m + k:]
    return answers[0], sum(x * y for x, y in zip(chosen, reversed(ups)))


def main():
    data = list(map(int, sys.stdin.read().split()))
    n, m = data[0], data[1]
    print(*best_and_worst(n, m, data[2:2 + n], data[2 + n:2 + n + m]))


main()
