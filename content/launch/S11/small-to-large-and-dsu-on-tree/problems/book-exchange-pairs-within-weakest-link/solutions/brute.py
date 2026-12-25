import sys


def main():
    data = list(map(int, sys.stdin.read().split()))
    n = data[0]
    books = [0] + data[1:n + 1]
    near = [[] for _ in range(n + 1)]
    for j in range(n - 1):
        u, v, c = data[n + 1 + 3 * j:n + 4 + 3 * j]
        near[u].append((v, c))
        near[v].append((u, c))
    total = 0
    for a in range(1, n + 1):
        stack = [(a, 0, 10**9)]
        while stack:
            x, back, low = stack.pop()
            if x > a and abs(books[a] - books[x]) <= low:
                total += 1
            for y, c in near[x]:
                if y != back:
                    stack.append((y, x, min(low, c)))
    print(total)


main()
