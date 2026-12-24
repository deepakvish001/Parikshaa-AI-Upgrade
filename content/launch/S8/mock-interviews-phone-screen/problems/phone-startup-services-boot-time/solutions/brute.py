import sys


def main():
    data = sys.stdin.read().split()
    n, m = int(data[0]), int(data[1])
    t = [0] + [int(x) for x in data[2:n + 2]]
    need = [[] for _ in range(n + 1)]
    for i in range(m):
        need[int(data[n + 3 + 2 * i])].append(int(data[n + 2 + 2 * i]))
    done = {}
    changed = True
    while changed:
        changed = False
        for s in range(1, n + 1):
            if s not in done and all(a in done for a in need[s]):
                done[s] = max([done[a] for a in need[s]], default=0) + t[s]
                changed = True
    if len(done) == n:
        print(max(done.values()), 0)
    else:
        print(-1, n - len(done))


main()
