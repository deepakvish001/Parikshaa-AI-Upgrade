import sys


def main():
    data = sys.stdin.read().split()
    n = int(data[0])
    kids = [[] for _ in range(n + 1)]
    for v in range(2, n + 1):
        kids[int(data[v - 1])].append(v)
    h = [0] + [int(x) for x in data[n : 2 * n]]
    answer = []
    for start in range(1, n + 1):
        seen, todo = 0, [(start, 0)]
        while todo:
            u, high = todo.pop()
            if h[u] > high:
                seen += 1
            high = max(high, h[u])
            for c in kids[u]:
                todo.append((c, high))
        answer.append(seen)
    print(*answer)


main()
