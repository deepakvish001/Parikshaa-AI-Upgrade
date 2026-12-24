import sys


def main():
    data = list(map(int, sys.stdin.read().split()))
    n, m = data[0], data[1]
    t = data[2:2 + n]
    rules = [(data[2 + n + 2 * i] - 1, data[3 + n + 2 * i] - 1) for i in range(m)]
    done = t[:]
    for _ in range(n + 1):
        changed = False
        for u, v in rules:
            if done[u] + t[v] > done[v]:
                done[v] = done[u] + t[v]
                changed = True
        if not changed:
            print(max(done))
            return
    print(-1)


main()
