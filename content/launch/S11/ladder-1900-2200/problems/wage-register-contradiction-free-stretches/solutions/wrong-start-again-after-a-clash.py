import sys


def main():
    data = list(map(int, sys.stdin.read().split()))
    n, m = data[:2]
    total = start = 0
    group, value, members = {}, {}, {}

    def put(a, b, d):
        for w in (a, b):
            if w not in group:
                group[w], value[w], members[w] = w, 0, [w]
        x, y = group[a], group[b]
        if x == y:
            return value[a] - value[b] == d
        if len(members[x]) < len(members[y]):
            a, b, x, y, d = b, a, y, x, -d
        shift = value[a] - d - value[b]
        for w in members[y]:
            group[w] = x
            value[w] += shift
        members[x] += members[y]
        return True

    for i in range(m):
        a, b, d = data[2 + 3 * i: 5 + 3 * i]
        if not put(a, b, d):
            group.clear()
            value.clear()
            members.clear()
            start = i if put(a, b, d) else i + 1
        total += i + 1 - start
    print(total)


main()
