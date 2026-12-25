import sys


def main():
    data = sys.stdin.read().split()
    m = int(data[0])
    a = [int(v) for v in data[1:m + 1]]
    rest = [int(v) for v in data[m + 1:]]
    val, left, right = [a[0]], [-1], [-1]
    at, i = 1, 0
    while i < len(val):
        for side in (left, right):
            if at < m and a[at] != -1:
                side[i] = len(val)
                val.append(a[at])
                left.append(-1)
                right.append(-1)
            at += 1
        i += 1
    n = len(val)

    def pick(k):
        found, stack = [], [(0, 0, 0)]
        while stack:
            u, row, col = stack.pop()
            if col == k:
                found.append((row, len(found), val[u]))
            if right[u] != -1:
                stack.append((right[u], row + 1, col + 1))
            if left[u] != -1:
                stack.append((left[u], row + 1, col - 1))
        return found

    out = []
    d = 0
    while True:
        got = False
        for x in ([0] if d == 0 else [-d, d]):
            found = pick(x)
            if found:
                got = True
                out += [t[2] for t in sorted(found, key=lambda t: t[0])]
        if not got:
            break
        d += 1
    print(*out)


main()
