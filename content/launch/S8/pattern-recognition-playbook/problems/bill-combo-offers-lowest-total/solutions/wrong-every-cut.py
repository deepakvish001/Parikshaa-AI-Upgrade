import sys


def main():
    data = sys.stdin.read().split()
    n, d = int(data[0]), int(data[1])
    price = [int(x) for x in data[2:]]
    best = sum(price)
    todo = [(0, 0)]
    while todo:
        at, total = todo.pop()
        if at == n:
            best = min(best, total)
            continue
        todo.append((at + 1, total + price[at]))
        if at + 1 < n:
            todo.append((at + 2, total + max(0, price[at] + price[at + 1] - d)))
        if at + 2 < n:
            group = price[at:at + 3]
            todo.append((at + 3, total + sum(group) - min(group)))
    print(best)


main()
