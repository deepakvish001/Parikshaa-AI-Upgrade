import sys


def main():
    data = list(map(int, sys.stdin.read().split()))
    n, s = data[0], data[1]
    like = [data[2 + i * n:2 + (i + 1) * n] for i in range(n)]
    tables = []
    best = [0]

    def go(i, total):
        if i == n:
            best[0] = max(best[0], total)
            return
        for table in tables:
            if len(table) < s:
                gain = sum(like[i][j] for j in table)
                table.append(i)
                go(i + 1, total + gain)
                table.pop()
        tables.append([i])
        go(i + 1, total)
        tables.pop()

    go(0, 0)
    print(best[0])


main()
