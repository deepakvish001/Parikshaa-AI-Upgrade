import sys


def main():
    data = list(map(int, sys.stdin.buffer.read().split()))
    n, m, q = data[0], data[1], data[2]
    c = [0] + data[3:3 + n]
    lines = [(data[3 + n + 2 * i], data[4 + n + 2 * i]) for i in range(m)]
    at = 3 + n + 2 * m
    for j in range(q):
        a, b, need = data[at + 3 * j:at + 3 * j + 3]
        group = list(range(n + 1))
        total = c[:]

        def root(x):
            while group[x] != x:
                group[x] = group[group[x]]
                x = group[x]
            return x

        answer = -1
        for day in range(m + 1):
            if day:
                u, v = root(lines[day - 1][0]), root(lines[day - 1][1])
                if u != v:
                    group[u] = v
                    total[v] += total[u]
            x, y = root(a), root(b)
            if total[x] + (total[y] if x != y else 0) >= need:
                answer = day
                break
        print(answer)


main()
