import sys


def all_orders(n, rules):
    # rules is a list of (a, b): a before b. Return the orders, each a list, in dictionary order.
    before = [0] * n
    for a, b in rules:
        before[b - 1] |= 1 << (a - 1)
    full = (1 << n) - 1
    done = 0
    while True:
        ready = 0
        for i in range(n):
            if not done >> i & 1 and before[i] & done == before[i]:
                ready |= 1 << i
        if not ready:
            break
        done |= ready
    if done != full:
        return []
    orders, order = [], []

    def extend(used):
        if used == full:
            orders.append(order[:])
            return
        for i in range(n):
            if not used >> i & 1 and before[i] & used == before[i]:
                order.append(i + 1)  # viz: take
                extend(used | 1 << i)
                order.pop()

    extend(0)
    orders.sort(key=lambda o: " ".join(map(str, o)))
    return orders


def main():
    data = sys.stdin.read().split()
    n, m = int(data[0]), int(data[1])
    rules = [(int(data[2 + 2 * i]), int(data[3 + 2 * i])) for i in range(m)]
    orders = all_orders(n, rules)
    if not orders:
        print("NONE")
    for order in orders:
        print(*order)


main()
