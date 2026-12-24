import sys


def main():
    data = list(map(int, sys.stdin.read().split()))
    n, k, s = data[0], data[1], data[2:]
    big = 10**30
    row = [0] + [big] * n
    answer = big
    for _ in range(k):
        new = [big] * (n + 1)
        for i in range(1, n + 1):
            total, top = 0, 0
            for j in range(i - 1, -1, -1):
                total += s[j]
                top = max(top, s[j])
                new[i] = min(new[i], max(row[j], total + top))
        row = new
        answer = min(answer, row[n])
    print(answer)


main()
