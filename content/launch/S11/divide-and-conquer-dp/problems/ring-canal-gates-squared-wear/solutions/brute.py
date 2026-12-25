import sys


def main():
    data = sys.stdin.read().split()
    n, k = int(data[0]), int(data[1])
    c = data[2:]
    answer = 10**18
    for s in range(n):
        line = c[s:] + c[:s]
        cost = [[0] * (n + 1) for _ in range(n + 1)]
        for i in range(n):
            total = 0
            for j in range(i, n):
                total += int(line[j])
                cost[i][j + 1] = total * total
        best = [0] + [10**18] * n
        for _ in range(k):
            after = [10**18] * (n + 1)
            for i in range(1, n + 1):
                after[i] = min(best[j] + cost[j][i] for j in range(i))
            best = after
        answer = min(answer, best[n])
    print(answer)


main()
