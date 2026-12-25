import sys


def partner_pairs(n, m, q, subject, language, links, limit):
    # subject[i], language[i] for library i = 1..n; links is a list of (u, v, w).
    side = n + 1
    root = list(range(n + 1))
    size = [1] * (n + 1)
    members = [[i] for i in range(n + 1)]
    count = {}

    def keys(group, x):
        base = group * side * side
        return (base + subject[x] * side, base + language[x],
                base + subject[x] * side + language[x])

    for x in range(1, n + 1):
        for key in keys(x, x):
            count[key] = 1

    def find(x):
        while root[x] != x:
            root[x] = root[root[x]]
            x = root[x]
        return x

    links = sorted(links, key=lambda link: link[2])
    answer = [0] * q
    total = 0
    used = 0
    for j in sorted(range(q), key=lambda i: limit[i]):
        while used < m and links[used][2] <= limit[j]:
            u, v, _ = links[used]
            used += 1
            a, b = find(u), find(v)
            if a == b:
                continue
            if size[a] < size[b]:
                a, b = b, a
            for x in members[b]:
                same_s, same_l, same_both = keys(a, x)
                total += count.get(same_s, 0) + count.get(same_l, 0) - count.get(same_both, 0)
                for key in keys(a, x):
                    count[key] = count.get(key, 0) + 1
            for x in members[b]:
                for key in keys(a, x):
                    count[key] = count.get(key, 0) + 1
            root[b] = a
            size[a] += size[b]
            members[a] += members[b]
        answer[j] = total  # viz: ask
    return answer


def main():
    data = list(map(int, sys.stdin.read().split()))
    n, m, q = data[:3]
    subject = [0] + data[3:3 + n]
    language = [0] + data[3 + n:3 + 2 * n]
    at = 3 + 2 * n
    links = [tuple(data[at + 3 * j:at + 3 * j + 3]) for j in range(m)]
    limit = data[at + 3 * m:]
    print(*partner_pairs(n, m, q, subject, language, links, limit))


main()
