import sys


def main():
    data = list(map(int, sys.stdin.read().split()))
    n, m, deadline = data[:3]
    roads = [data[3 + 5 * i:8 + 5 * i] for i in range(m)]
    late = [-1] * (n + 1)
    late[n] = deadline
    changed = True
    while changed:
        changed = False
        for u, v, length, opens, closes in roads:
            for a, b in ((u, v), (v, u)):
                if late[b] < 0:
                    continue
                s = min(closes, late[b]) - length
                if s >= opens and s > late[a]:
                    late[a] = s
                    changed = True
    print(late[1])


main()
