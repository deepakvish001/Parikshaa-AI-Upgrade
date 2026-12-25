import sys


def longest_chit(n, to):
    # to[i] is the student who gets the chit from i. Return (run, student).
    run = [0] * (n + 1)
    pos = [0] * (n + 1)
    for s in range(1, n + 1):
        path = []
        u = s
        while not run[u] and not pos[u]:
            path.append(u)
            pos[u] = len(path)
            u = to[u]
        if not run[u]:
            first = pos[u]
            size = len(path) - first + 1
            while len(path) >= first:
                v = path.pop()
                run[v] = size  # viz: loop
        while path:
            v = path.pop()
            run[v] = run[to[v]] + 1  # viz: tail
    best = max(run)
    return best, run.index(best)


def main():
    data = list(map(int, sys.stdin.read().split()))
    n = data[0]
    to = [0] + data[1:]
    print(*longest_chit(n, to))


main()
