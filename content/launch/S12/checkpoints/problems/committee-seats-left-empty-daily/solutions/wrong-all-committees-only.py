import sys


def empty_seats(n, m, a, b, changes):
    # changes is a list of (t, k, c). Return a list with one number for each change.
    a = list(a)
    b = list(b)
    at_least = [0] * (n + 2)
    for x in b:
        at_least[x] += 1
    for v in range(n, -1, -1):
        at_least[v] += at_least[v + 1]
    members = [0] * (m + 2)
    for x in a:
        members[x] += 1
    for v in range(m, -1, -1):
        members[v] += members[v + 1]
    size = 1
    while size < m:
        size *= 2
    best = [-10**18] * (2 * size)
    lazy = [0] * (2 * size)
    short = 0
    for t, seats in enumerate(sorted(b, reverse=True), 1):
        short += seats - members[t]
        best[size + t - 1] = short  # viz: start
    for node in range(size - 1, 0, -1):
        best[node] = max(best[2 * node], best[2 * node + 1])

    def add_from(t, c):
        node = size + t - 1
        best[node] += c
        lazy[node] += c
        while node > 1:
            if not node & 1:
                best[node + 1] += c
                lazy[node + 1] += c
            node >>= 1
            left = best[2 * node]
            right = best[2 * node + 1]
            best[node] = (left if left > right else right) + lazy[node]

    answers = []
    for kind, k, c in changes:
        k -= 1
        if kind == 1:
            old = a[k]
            a[k] = old + c
            add_from(old + 1 if c > 0 else old, -c)
        else:
            old = b[k]
            b[k] = old + c
            if c > 0:
                t = at_least[old + 1] + 1
                at_least[old + 1] += 1
            else:
                t = at_least[old]
                at_least[old] -= 1
            add_from(t, c)
        willing = sum(1 for x in a if x)
        answers.append(max(0, sum(b) - sum(a), sum(x - willing for x in b if x > willing)))
    return answers


def main():
    data = list(map(int, sys.stdin.read().split()))
    n, m, q = data[:3]
    a = data[3:3 + n]
    b = data[3 + n:3 + n + m]
    rest = data[3 + n + m:]
    changes = list(zip(rest[0::3], rest[1::3], rest[2::3]))
    print("\n".join(map(str, empty_seats(n, m, a, b, changes))))


main()
