import sys

data = list(map(int, sys.stdin.read().split()))
n, m, q = data[0], data[1], data[2]
books = data[3:3 + n]
at = 3 + n
routes = sorted((data[j + 2], data[j] - 1, data[j + 1] - 1) for j in range(at, at + 3 * m, 3))
at += 3 * m


def find(boss, x):
    while boss[x] != x:
        boss[x] = boss[boss[x]]
        x = boss[x]
    return x


out = []
for i in range(q):
    x, need = data[at + 2 * i] - 1, data[at + 2 * i + 1]
    boss = list(range(n))
    total = books[:]
    answer = 0 if total[x] >= need else -1
    if answer < 0:
        for day, u, v in routes:
            a, b = find(boss, u), find(boss, v)
            if a != b:
                boss[b] = a
                total[a] += total[b]
                if total[find(boss, x)] >= need:
                    answer = day
                    break
    out.append(answer)
print(*out)
