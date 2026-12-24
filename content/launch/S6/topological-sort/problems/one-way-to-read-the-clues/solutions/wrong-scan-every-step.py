import sys


def main():
    data = sys.stdin.read().split()
    n, m = int(data[0]), int(data[1])
    rules = [(int(data[2 + 2 * i]), int(data[3 + 2 * i])) for i in range(m)]
    seen = set()
    order = []
    choice = 0
    while len(order) < n:
        blocked = {v for u, v in rules if u not in seen}
        free = [x for x in range(1, n + 1) if x not in seen and x not in blocked]
        if not free:
            print("IMPOSSIBLE")
            return
        if len(free) > 1 and choice == 0:
            choice = len(order) + 1
        seen.add(free[0])
        order.append(free[0])
    if choice:
        print("MANY", choice)
    else:
        print("UNIQUE")
        print(*order)


main()
