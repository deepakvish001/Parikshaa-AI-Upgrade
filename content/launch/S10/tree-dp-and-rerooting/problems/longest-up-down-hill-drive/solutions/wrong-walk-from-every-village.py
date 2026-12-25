import sys


def main():
    data = list(map(int, sys.stdin.read().split()))
    n = data[0]
    h = [0] + data[1:n + 1]
    adj = [[] for _ in range(n + 1)]
    for i, p in enumerate(data[n + 1:], 2):
        adj[i].append(p)
        adj[p].append(i)
    best, ways = 0, 0
    for start in range(1, n + 1):
        stack = [(start, 0, 0, 0)]
        while stack:
            x, came, last, length = stack.pop()
            if start <= x:
                if length > best:
                    best, ways = length, 1
                elif length == best:
                    ways += 1
            for y in adj[x]:
                if y == came or h[y] == h[x]:
                    continue
                step = 1 if h[y] > h[x] else -1
                if step != last:
                    stack.append((y, x, step, length + 1))
    print(best, ways)


main()
