import sys


def main():
    n, a, b, f = map(int, sys.stdin.read().split())
    total = 2**n - 1
    used = [False] * 2**n
    used[a] = used[f] = True
    path = [a]
    lever = [0]
    while path:
        if len(path) == total and path[-1] == b:
            print(*path)
            return
        if lever[-1] == n:
            lever.pop()
            used[path.pop()] = False
            continue
        to = path[-1] ^ (1 << lever[-1])
        lever[-1] += 1
        if not used[to] and (to != b or len(path) == total - 1):
            used[to] = True
            path.append(to)
            lever.append(0)
    print(-1)


main()
