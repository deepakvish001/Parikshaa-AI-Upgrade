import sys


def main():
    data = sys.stdin.read().split()
    space, q = int(data[0]), int(data[1])
    items = []
    at = 2
    for _ in range(q):
        op, item = data[at], data[at + 1]
        at += 2
        found = -1
        for i in range(len(items)):
            if items[i][0] == item:
                found = i
                break
        if op == "L":
            if found < 0:
                print(-1)
            else:
                entry = items.pop(found)
                items.append(entry)
                print(entry[1])
            continue
        price, size = data[at], int(data[at + 1])
        at += 2
        if found >= 0:
            items.pop(found)
        items.append((item, price, size))
        removed = 0
        while True:
            total = 0
            for entry in items:
                total += entry[2]
            if total <= space:
                break
            items.pop(0)
            removed += 1
        print(removed)


main()
