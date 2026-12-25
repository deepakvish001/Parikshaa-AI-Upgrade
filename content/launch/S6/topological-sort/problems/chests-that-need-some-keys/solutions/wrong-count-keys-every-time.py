import sys


def main():
    data = sys.stdin.read().split()
    n, m = int(data[0]), int(data[1])
    need = [int(x) for x in data[2:2 + n]]
    rest = data[2 + n:]
    keys = [(int(rest[2 * i]) - 1, int(rest[2 * i + 1]) - 1) for i in range(m)]
    opened = set()
    order = []
    while True:
        held = [0] * n
        for u, v in keys:
            if u in opened:
                held[v] += 1
        ready = [i for i in range(n) if i not in opened and held[i] >= need[i]]
        if not ready:
            break
        opened.add(ready[0])
        order.append(ready[0] + 1)
    print(len(order))
    if order:
        print(*order)


main()
