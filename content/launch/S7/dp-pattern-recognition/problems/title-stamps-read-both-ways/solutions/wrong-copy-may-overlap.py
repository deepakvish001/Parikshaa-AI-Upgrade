import sys


def print_cost(s, a, b):
    n = len(s)
    longest = [0] * n
    size = 0
    for i in range(n):
        head = s[:i]
        size = max(size - 1, 0)
        while i + size < n:
            block = s[i:i + size + 1]
            if block in s[:i + size] or block[::-1] in head:
                size += 1
            else:
                break
        longest[i] = size
    cost = [0] * (n + 1)
    start = 0
    for end in range(1, n + 1):
        while start < end and start + longest[start] < end:
            start += 1
        best = cost[end - 1] + a
        if start < end:
            best = min(best, cost[start] + b)
        cost[end] = best  # viz: fill
    return cost[n]


def main():
    data = sys.stdin.read().split()
    print(print_cost(data[0], int(data[1]), int(data[2])))


main()
