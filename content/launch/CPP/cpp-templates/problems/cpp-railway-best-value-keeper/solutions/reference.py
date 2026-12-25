import sys


def main():
    data = sys.stdin.read().split()
    target, q = int(data[0]), int(data[1])
    better = {
        "1": lambda a, b: a < b,
        "2": lambda a, b: a > b,
        "3": lambda a, b: a < b,
        "4": lambda a, b: a[1] > b[1],
        "5": lambda a, b: abs(a - target) < abs(b - target),
    }
    best, changes = {}, {}
    pos = 2
    for _ in range(q):
        op = data[pos]
        pos += 1
        if op == "4":
            item = (int(data[pos]), int(data[pos + 1]))
            pos += 2
        elif op == "3":
            item = data[pos]
            pos += 1
        else:
            item = int(data[pos])
            pos += 1
        if op == "6":
            old = best.get("1")
            print(item if old is None or item < old else old, "none" if old is None else old)
            continue
        if op not in best or better[op](item, best[op]):
            best[op] = item
            changes[op] = changes.get(op, 0) + 1
        print(best[op][0] if op == "4" else best[op], changes[op])


main()
