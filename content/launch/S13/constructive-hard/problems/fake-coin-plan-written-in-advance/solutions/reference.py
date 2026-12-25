import sys


def make_rows(n, g, w):
    # one row of w numbers (1 left, -1 right, 0 aside) for each coin
    first, second = 0, 0
    rows = []
    groups = n // 3
    if n % 3 == 2 and g == 0:
        t = w - 3
        rows = [[1, 1, -1] + [-1] * t, [0, 0, -1] + [-1] * t, [0, -1, 1] + [1] * t, [-1, 0, 1] + [1] * t]
        groups -= 1
        first = (3 ** (w - 2) - 1) // 2
        second = 3 ** (w - 2) + 2 * first
    code = 0
    while groups:
        code += 1
        row = []
        x = code
        for _ in range(w - 1):
            row.append((0, 1, -1)[x % 3])
            x //= 3
        row = [0] + row[::-1]
        if next(v for v in row if v) == -1 or code in (first, second):
            continue
        for _ in range(3):
            rows.append(row)
            row = [-1 if v == 1 else v + 1 for v in row]
        groups -= 1
    if n % 3:
        rows.append([0] * w)
    if n % 3 == 2 and g:
        rows.append([1] * w)
    return rows


def plan_weighings(n, g):
    # Return None if no plan works. Else return one list for each weighing:
    # entry i is 1 if coin i is on the left pan, -1 on the right, 0 aside (entry 0 is coin 0).
    if n == 2 and g == 0:
        return None
    w = 0
    while (3 ** w + 2 * g - 1) // 2 < n and n > 1:
        w += 1
    side = [[0] * (n + 1) for _ in range(w)]
    rows = make_rows(n, g, w)
    for coin in range(1, n + 1):
        row = rows[coin - 1]  # viz: coin
        for c in range(w):
            side[c][coin] = row[c]
            side[c][0] -= row[c]
    return side


def main():
    n, g = map(int, sys.stdin.read().split())
    side = plan_weighings(n, g)
    if side is None:
        print(-1)
        return
    out = [str(len(side))]
    for s in side:
        left = [str(i) for i in range(n + 1) if s[i] == 1]
        right = [str(i) for i in range(n + 1) if s[i] == -1]
        out += [str(len(left)), " ".join(left), " ".join(right)]
    print("\n".join(out))


main()
