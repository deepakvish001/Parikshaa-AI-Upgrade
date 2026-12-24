import sys


def main():
    data = sys.stdin.read().split()
    n, m = int(data[0]), int(data[1])
    rules = [(int(data[2 + 2 * i]), int(data[3 + 2 * i])) for i in range(m)]
    opened = set()
    order = []
    for _ in range(n):
        blocked = {v for u, v in rules if u not in opened}
        for gate in range(1, n + 1):
            if gate not in opened and gate not in blocked:
                opened.add(gate)
                order.append(gate)
                break
    print(*order)


main()
