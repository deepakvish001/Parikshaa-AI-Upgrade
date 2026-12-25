import sys


def main():
    data = list(map(int, sys.stdin.read().split()))
    n = data[0]
    parent = [0, 0] + data[1:n]
    year = [0] + data[n:]
    answer = [0] * (n + 1)
    for a in range(1, n + 1):
        for b in range(a + 1, n + 1):
            x, y, walk = a, b, 0
            while x != y:
                if x > y:
                    x = parent[x]
                else:
                    y = parent[y]
                walk += 1
            if walk >= abs(year[a] - year[b]):
                answer[x] += 1
    for v in range(n, 1, -1):
        answer[parent[v]] += answer[v]
    print(*answer[1:])


main()
