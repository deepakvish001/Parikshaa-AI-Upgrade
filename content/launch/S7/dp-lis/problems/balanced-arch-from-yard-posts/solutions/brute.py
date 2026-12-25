import sys


def main():
    data = [int(x) for x in sys.stdin.read().split()]
    n, h = data[0], data[1:]
    best, where = 0, 0
    for mask in range(1, 1 << n):
        chosen = [i for i in range(n) if mask >> i & 1]
        size = len(chosen)
        if size % 2 == 0:
            continue
        mid = size // 2
        row = [h[i] for i in chosen]
        if all(row[j] < row[j + 1] for j in range(mid)) and all(row[j] > row[j + 1] for j in range(mid, size - 1)):
            top = chosen[mid] + 1
            if size > best or (size == best and top < where):
                best, where = size, top
    print(best, where)


main()
