import sys


def total_left(a):
    # Return the number of bundles left, added over all shifts.
    n = len(a)
    table = [None] * n
    whole = [0] * (n + 1)
    for x in range(n - 1, -1, -1):
        level, end, before = a[x], x, 0
        row = [(x, 0)]
        while True:
            y = end + 1
            if y == n:
                whole[x] = before + 1
                break
            step = level - a[y]
            if step < 0 or step >= len(table[y]):
                whole[x] = before + (n - end) + whole[y]
                break
            far, inner = table[y][step]
            before += far - end + inner + 1  # viz: tie
            end = far
            level += 1
            row.append((end, before))
        table[x] = row
    return sum(whole)


def main():
    data = sys.stdin.buffer.read().split()
    print(total_left([int(x) for x in data[1:]]))


main()
