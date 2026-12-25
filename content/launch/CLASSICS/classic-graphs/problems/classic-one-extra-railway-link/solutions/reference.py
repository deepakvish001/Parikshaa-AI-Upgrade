import sys


def extra_link(n, frm, to):
    # link i goes from frm[i] to to[i]. Return the position of the link to remove.
    into = [-1] * (n + 1)
    first = second = -1
    for i in range(n):
        v = to[i]
        if into[v] >= 0:
            first, second = into[v], i
        else:
            into[v] = i
    root = list(range(n + 1))

    def find(x):
        while root[x] != x:
            root[x] = root[root[x]]
            x = root[x]
        return x

    for i in range(n):
        if i == second:
            continue
        a, b = find(frm[i]), find(to[i])
        if a == b:
            return first if first >= 0 else i
        root[b] = a  # viz: join
    return second


def main():
    data = list(map(int, sys.stdin.read().split()))
    n = data[0]
    frm = data[1:2 * n + 1:2]
    to = data[2:2 * n + 2:2]
    i = extra_link(n, frm, to)
    print(frm[i], to[i])


main()
