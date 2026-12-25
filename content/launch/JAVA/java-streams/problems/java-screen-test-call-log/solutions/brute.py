import sys


def main():
    d = list(map(int, sys.stdin.read().split()))
    n, q = d[0], d[1]
    a = d[2:2 + n]
    p = 2 + n
    for _ in range(q):
        kind, low, k = d[p:p + 3]
        p += 3
        log, got = [], []
        if kind == 2:
            for x in a:
                log.append("see %d" % x)
        for x in (a if kind == 1 else sorted(a)):
            if kind == 1:
                log.append("see %d" % x)
            if x >= low:
                log.append("call %d" % x)
                got.append(x)
                if len(got) == k:
                    break
        print(", ".join(log))
        print("picked:" + "".join(" %d" % x for x in got))


main()
