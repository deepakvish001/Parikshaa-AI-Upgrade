import sys


def main():
    data = list(map(int, sys.stdin.read().split()))
    n, m, k = data[0], data[1], data[2]
    out = [[] for _ in range(n + 1)]
    for i in range(m):
        out[data[3 + 2 * i]].append(data[4 + 2 * i])
    for row in out:
        row.sort(reverse=True)
    stack = [[1]]
    while stack:
        chain = stack.pop()
        if chain[-1] == n:
            k -= 1
            if k == 0:
                print(*chain)
                return
        for v in out[chain[-1]]:
            stack.append(chain + [v])
    print(-1)


main()
