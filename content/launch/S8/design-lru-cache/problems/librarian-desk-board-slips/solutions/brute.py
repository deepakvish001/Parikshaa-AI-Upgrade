import sys


def main():
    data = sys.stdin.read().split()
    capacity, q = int(data[0]), int(data[1])
    slips = []
    at = 2
    for _ in range(q):
        op, book = data[at], data[at + 1]
        at += 2
        found = -1
        for i in range(len(slips)):
            if slips[i][0] == book:
                found = i
                break
        if op == "L":
            if found < 0:
                print(-1)
            else:
                slip = slips.pop(found)
                slips.append(slip)
                print(slip[1])
        else:
            shelf = data[at]
            at += 1
            if found >= 0:
                slips.pop(found)
            elif len(slips) == capacity:
                slips.pop(0)
            slips.append((book, shelf))


main()
