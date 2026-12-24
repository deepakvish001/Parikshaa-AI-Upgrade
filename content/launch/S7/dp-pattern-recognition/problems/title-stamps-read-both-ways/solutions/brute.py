import sys


def main():
    data = sys.stdin.read().split()
    s, a, b = data[0], int(data[1]), int(data[2])
    n = len(s)
    cost = [0] * (n + 1)
    for j in range(1, n + 1):
        cost[j] = cost[j - 1] + a
        for i in range(1, j):
            block = s[i:j]
            if block in s[:i] or block[::-1] in s[:i]:
                cost[j] = min(cost[j], cost[i] + b)
    print(cost[n])


main()
