import sys


def cable_costs(n, a, b, c, days):
    root = list(range(n + 1))
    nxt = [0] * (n + 1)
    last = list(range(n + 1))
    gap = [0] * (n + 1)

    def top(x):
        while root[x] != x:
            root[x] = root[root[x]]
            x = root[x]
        return x

    tree = 0
    for j in sorted(range(len(c)), key=c.__getitem__):
        x, y = top(a[j]), top(b[j])
        if x == y:
            continue
        tree += c[j]
        nxt[last[x]] = y
        gap[last[x]] = c[j]
        last[x] = last[y]
        root[y] = x
    place = [0] * (n + 1)
    line = []
    x = top(1)
    while x:
        place[x] = len(line)
        line.append(gap[x])
        x = nxt[x]
    table = [line]
    half = 1
    while 2 * half <= n:
        row = table[-1]
        table.append([row[i] if row[i] > row[i + half] else row[i + half] for i in range(len(row) - half)])
        half *= 2

    answers = []
    for lockers in days:
        spots = sorted(place[x] for x in lockers)
        saved = 0
        for i in range(1, len(spots)):
            left, right = spots[i - 1], spots[i]
            level = (right - left).bit_length() - 1
            most = max(table[level][left], table[level][right - (1 << level)])
            saved += most  # viz: pair
        dearest = sorted(line, reverse=True)[:len(lockers) - 1]
        answers.append(tree - sum(dearest))
    return answers


def main():
    data = list(map(int, sys.stdin.read().split()))
    n, m, q = data[0], data[1], data[2]
    end = 3 + 3 * m
    a = data[3:end:3]
    b = data[4:end:3]
    c = data[5:end:3]
    days = []
    for _ in range(q):
        k = data[end]
        days.append(data[end + 1:end + 1 + k])
        end += 1 + k
    print("\n".join(map(str, cable_costs(n, a, b, c, days))))


main()
