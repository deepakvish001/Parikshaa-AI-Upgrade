import sys


def diagonal_order(n, rows):
    # rows[i] is the list of numbers on shelf i. Return them in reading order.
    slants = {}
    for i in range(n - 1, -1, -1):
        for j, book in enumerate(rows[i][:len(rows[0])]):
            slants.setdefault(i + j, []).append(book)  # viz: drop
    order = []
    for d in range(len(slants)):
        order.extend(slants[d])
    return order


def main():
    data = sys.stdin.read().split()
    n, p = int(data[0]), 1
    rows = []
    for _ in range(n):
        k = int(data[p])
        rows.append([int(x) for x in data[p + 1:p + 1 + k]])
        p += 1 + k
    print(*diagonal_order(n, rows))


main()
