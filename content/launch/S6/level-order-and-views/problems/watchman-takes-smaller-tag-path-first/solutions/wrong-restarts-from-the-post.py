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

    done = [False] * n
    out = []
    for _ in range(n):
        stack = [0]
        while True:
            u = stack.pop()
            if not done[u]:
                break
            kids = [c for c in (left[u], right[u]) if c != -1]
            kids.sort(key=lambda c: -val[c])
            stack.extend(kids)
        done[u] = True
        out.append(val[u])
    print(*out)


main()
