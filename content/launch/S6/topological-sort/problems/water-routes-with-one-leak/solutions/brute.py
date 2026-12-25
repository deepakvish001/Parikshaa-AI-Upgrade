import sys


def main():
    data = sys.stdin.read().split()
    n, m = int(data[0]), int(data[1])
    out = [[] for _ in range(n + 1)]
    for i in range(m):
        u, v, w = (int(x) for x in data[2 + 3 * i:5 + 3 * i])
        out[u].append((v, w))
    total = 0
    stack = [(1, 0)]
    while stack:
        gate, leaks = stack.pop()
        if gate == n:
            total += 1
        for v, w in out[gate]:
            if leaks + w <= 1:
                stack.append((v, leaks + w))
    print(total % 1000000007)


main()
