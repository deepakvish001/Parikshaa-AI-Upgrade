import sys


def main():
    data = sys.stdin.read().split()
    block, r, m = data[0], int(data[1]), int(data[2])
    seen = {}
    order = []
    value = 0
    for copies in range(r):
        if value in seen:
            start = seen[value]
            print(order[start + (r - start) % (copies - start)])
            return
        seen[value] = copies
        order.append(value)
        for ch in block:
            value = (value * 10 + int(ch)) % m
    print(value)


main()
