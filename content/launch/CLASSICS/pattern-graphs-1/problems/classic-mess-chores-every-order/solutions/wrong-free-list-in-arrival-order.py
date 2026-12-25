import sys


def main():
    data = sys.stdin.read().split()
    n, m = int(data[0]), int(data[1])
    after = [[] for _ in range(n + 1)]
    wait = [0] * (n + 1)
    for i in range(m):
        a, b = int(data[2 + 2 * i]), int(data[3 + 2 * i])
        after[a].append(b)
        wait[b] += 1
    orders, order = [], []

    def extend(free):
        if len(order) == n:
            orders.append(order[:])
            return
        for i, task in enumerate(free):
            rest = free[:i] + free[i + 1:]
            for b in after[task]:
                wait[b] -= 1
                if wait[b] == 0:
                    rest.append(b)
            order.append(task)
            extend(rest)
            order.pop()
            for b in after[task]:
                wait[b] += 1

    extend([i for i in range(1, n + 1) if wait[i] == 0])
    for found in orders:
        print(*found)
    if not orders:
        print("NONE")


main()
