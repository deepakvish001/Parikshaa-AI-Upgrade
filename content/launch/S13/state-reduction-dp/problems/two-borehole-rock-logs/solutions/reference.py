import sys


def match_cost(a, b, change, first, step, limit):
    # first is the cost to open a lost block. Return the smallest cost, or -1 if it is above limit.
    n, m = len(a), len(b)
    width = max(0, (limit - first) // step)
    if abs(n - m) > width:
        return -1

    def slide(i, j):
        # the end of the equal letters from a[i], b[j]
        size = 1
        while size:
            if i + size <= n and j + size <= m and a[i:i + size] == b[j:j + size]:
                i += size
                j += size
                size *= 2
            else:
                size //= 2
        return i

    mid = width + 1
    goal = mid + n - m
    main_rows, a_rows, b_rows = [], [], []  # [cost][mid + d]: furthest position in A, d = i - j, -1 for none
    row = [-1] * (2 * width + 3)
    for c in range(limit + 1):
        row = row[:]
        in_a = [-1] * len(row)
        in_b = [-1] * len(row)
        reach = min(width, max(0, c - first) // step)
        swap = main_rows[c - change] if c >= change else None
        fresh = main_rows[c - first - step] if c >= first + step else None
        for at in range(mid - reach, mid + reach + 1):
            d = at - mid
            old = far = row[at]
            if c == 0:
                far = 0
            if swap is not None:
                x = swap[at]
                if 0 <= x < n and x >= far and x - d < m:
                    far = x + 1
            if fresh is not None:
                x = max(fresh[at - 1], a_rows[c - step][at - 1])
                if 0 <= x < n:
                    in_a[at] = x + 1
                    if x >= far:
                        far = x + 1
                x = max(fresh[at + 1], b_rows[c - step][at + 1])
                if x >= 0 and x - d <= m:
                    in_b[at] = x
                    if x > far:
                        far = x
            if far > old:
                row[at] = slide(far, far - d)
        main_rows.append(row)  # viz: level
        a_rows.append(in_a)
        b_rows.append(in_b)
        if row[goal] == n:
            return c
    return -1


def main():
    data = sys.stdin.read().split()
    change, first, step, limit = [int(x) for x in data[2:6]]
    print(match_cost(data[6], data[7], change, first, step, limit))


main()
