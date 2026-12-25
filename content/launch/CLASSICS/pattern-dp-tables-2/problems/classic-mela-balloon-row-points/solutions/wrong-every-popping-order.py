import sys


def best(row, memo):
    if row in memo:
        return memo[row]
    top = 0
    for i in range(len(row)):
        for j in range(i + 1, len(row) + 1):
            if row[j - 1] != row[i]:
                break
            top = max(top, (j - i) ** 2 + best(row[:i] + row[j:], memo))
    memo[row] = top
    return top


def main():
    data = sys.stdin.read().split()
    print(best(tuple(data[1:]), {}))


main()
