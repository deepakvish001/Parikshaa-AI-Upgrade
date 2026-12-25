import sys


def rows(row, free):
    if not free:
        yield row
        return
    i, rest = free[0], free[1:]
    yield from rows(row, rest)
    for j in rest:
        row[i], row[j] = row[j], row[i]
        yield from rows(row, [x for x in rest if x != j])
        row[i], row[j] = row[j], row[i]


def main():
    data = list(map(int, sys.stdin.read().split()))
    for q in range(data[0]):
        n, K = data[1 + 2 * q:3 + 2 * q]
        answer = "-1"
        if K <= n * (n - 1) // 2:
            for row in rows(list(range(1, n + 1)), list(range(n))):
                if sum(row[i] > row[j] for i in range(n) for j in range(i + 1, n)) == K:
                    answer = " ".join(map(str, row))
                    break
        print(answer)


main()
