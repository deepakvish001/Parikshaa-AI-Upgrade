import sys


def main():
    data = sys.stdin.read().split()
    n, h = int(data[0]), int(data[1])
    w = [int(v) for v in data[2:]]
    if n > (1 << h):
        print(-1)
        return
    total = 0
    todo = [(0, n - 1, h)]
    while todo:
        i, j, left = todo.pop()
        if i == j:
            continue
        here = sum(w[i : j + 1])
        total += here
        half = 1 << (left - 1)
        seen, best, where = 0, None, i
        for k in range(i, j):
            seen += w[k]
            if k - i + 1 <= half and j - k <= half:
                gap = abs(here - 2 * seen)
                if best is None or gap < best:
                    best, where = gap, k
        todo.append((i, where, left - 1))
        todo.append((where + 1, j, left - 1))
    print(total)


main()
