import sys


def main():
    data = list(map(int, sys.stdin.read().split()))
    n, m, q = data[:3]
    load = data[3:3 + n]
    at = 3 + n
    changes = [None]
    for _ in range(m):
        changes.append(data[at:at + 3])
        at += 3
    out = []
    for _ in range(q):
        v, l, r = data[at:at + 3]
        at += 3
        chain = []
        while v:
            chain.append(v)
            v = changes[v][0]
        now = load[:]
        for k in reversed(chain):
            now[changes[k][1] - 1] = changes[k][2]
        out.append(sum(now[l - 1:r]))
    print(*out)


main()
