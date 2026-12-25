import sys


def main():
    data = sys.stdin.read().split()
    n, m = int(data[0]), int(data[1])
    out = [[] for _ in range(n + 1)]
    for i in range(m):
        out[int(data[2 + 2 * i])].append(int(data[3 + 2 * i]))
    safe = [False] * (n + 1)
    changed = True
    while changed:
        changed = False
        for j in range(1, n + 1):
            if not safe[j]:
                ok = True
                for v in out[j]:
                    if not safe[v]:
                        ok = False
                        break
                if ok:
                    safe[j] = True
                    changed = True
    found = [j for j in range(1, n + 1) if safe[j]]
    print(len(found))
    print(*found)


main()
