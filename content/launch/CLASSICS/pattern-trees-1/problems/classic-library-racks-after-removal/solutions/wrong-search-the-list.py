import sys


def chart_tops(n, left, right, gone):
    # left[u], right[u] are the racks under u (0 = none). Return the list of tops.
    tops = []
    loose = [False] * (n + 1)
    loose[1] = True
    stack = [1]
    while stack:
        u = stack.pop()
        if u not in gone and loose[u]:
            tops.append(u)
        for v in (right[u], left[u]):
            if v:
                loose[v] = u in gone
                stack.append(v)
    return tops


def main():
    data = sys.stdin.read().split()
    n = int(data[0])
    left = [0] + [int(x) for x in data[1:2 * n + 1:2]]
    right = [0] + [int(x) for x in data[2:2 * n + 2:2]]
    gone = [int(x) for x in data[2 * n + 2:]]
    tops = chart_tops(n, left, right, gone)
    print(len(tops))
    if tops:
        print(*tops)


main()
