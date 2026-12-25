import sys


def closed_heights(n, left, right, queries):
    # left[v] and right[v] are the next stations (0 for none). Return one answer per query.
    depth = [0] * (n + 1)
    order = [1]
    for v in order:
        for c in (left[v], right[v]):
            if c:
                depth[c] = depth[v] + 1
                order.append(c)
    deep = depth[:]
    for v in reversed(order):
        for c in (left[v], right[v]):
            if c and deep[c] > deep[v]:
                deep[v] = deep[c]
    first = [d - 1 for d in range(n)]
    second = first[:]
    for v in order:
        d, r = depth[v], deep[v]
        if r > first[d]:
            first[d], second[d] = r, first[d]  # viz: put
        elif r > second[d]:
            second[d] = r  # viz: put2
    other = [0] * (n + 1)
    for v in order:
        a, b = left[v], right[v]
        if a and b:
            other[a], other[b] = b, a
    answer = []
    for x in queries:
        d = depth[x]
        if deep[x] < deep[1]:
            answer.append(deep[1])
        else:
            answer.append(deep[other[x]] if other[x] else d - 1)
    return answer


def main():
    data = list(map(int, sys.stdin.read().split()))
    n = data[0]
    body = data[2:2 + 2 * n]
    left = [0] + body[0::2]
    right = [0] + body[1::2]
    print(*closed_heights(n, left, right, data[2 + 2 * n:]), sep="\n")


main()
