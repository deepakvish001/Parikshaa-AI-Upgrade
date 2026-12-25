import sys


def main():
    lines = sys.stdin.read().split("\n")
    n, q = map(int, lines[0].split())
    order = [int(x) for x in lines[1].split()]
    place = {x: i for i, x in enumerate(order)}
    todo = {}
    for i in range(q):
        p, op, x = lines[2 + i].split()
        todo.setdefault(int(p), []).append((op, int(x)))
    seen = []
    i = 0
    while i < len(order):
        p = order[i]
        i += 1
        if p is None:
            continue
        seen.append(p)
        for op, x in todo.pop(p, []):
            there = x in place
            if op in "DB" and there:
                order[place.pop(x)] = None
            if (op == "A" and not there) or (op == "B" and there):
                place[x] = len(order)
                order.append(x)
    left = [x for x in order if x is not None]
    print(" ".join(map(str, seen)) if seen else "none")
    print(" ".join(map(str, left)) if left else "none")


main()
