import sys


def read(data, at):
    k = int(data[at])
    rows = [tuple(int(v) for v in data[at + 1 + 3 * i:at + 4 + 3 * i]) for i in range(k)]
    return rows, at + 1 + 3 * k


def paths(rows, into):
    todo = [(1, "")] if rows else []
    while todo:
        node, path = todo.pop()
        value, l, r = rows[node - 1]
        into[path] = into.get(path, 0) + value
        if l:
            todo.append((l, path + "L"))
        if r:
            todo.append((r, path + "R"))


def main():
    data = sys.stdin.read().split()
    first, at = read(data, 0)
    second, at = read(data, at)
    total = {}
    paths(first, total)
    paths(second, total)
    order = sorted(total, key=lambda p: (len(p), p))
    number = {p: i + 1 for i, p in enumerate(order)}
    print(len(order))
    for p in order:
        print(total[p], number.get(p + "L", 0), number.get(p + "R", 0))


main()
