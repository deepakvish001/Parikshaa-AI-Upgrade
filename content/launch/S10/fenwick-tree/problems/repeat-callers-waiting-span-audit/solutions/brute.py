import sys


def main():
    data = sys.stdin.read().split()
    n, q = int(data[0]), int(data[1])
    log = data[2:2 + n]
    out = []
    at = 2 + n
    for _ in range(q):
        l, r = int(data[at]), int(data[at + 1])
        at += 2
        first, last = {}, {}
        for i in range(l - 1, r):
            if log[i] not in first:
                first[log[i]] = i
            last[log[i]] = i
        out.append(sum(last[h] - first[h] for h in first))
    print(*out)


main()
