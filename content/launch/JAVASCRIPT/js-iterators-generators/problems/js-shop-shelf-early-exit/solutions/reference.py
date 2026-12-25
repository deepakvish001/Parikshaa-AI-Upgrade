import sys


def main():
    lines = sys.stdin.read().split("\n")
    n, q = map(int, lines[0].split())
    items = list(map(int, lines[1].split()))
    prefix = [0]
    for x in items:
        prefix.append(prefix[-1] + x)
    first_at = {}
    for i, x in enumerate(items):
        first_at.setdefault(x, i)
    out = []

    def got(c, s):
        out.append("got %d %d" % (c, s))

    for j in range(q):
        p = lines[2 + j].split()
        cmd = p[0]
        k = int(p[1]) if len(p) > 1 else 0
        out.append("open")
        if cmd == "take" or cmd == "first":
            if k <= n:
                c = k
                out.append("stopped %d" % c)
            else:
                c = n
                out.append("finished %d" % n)
            got(c, prefix[c])
        elif cmd == "bad":
            if k in first_at:
                c = first_at[k] + 1
                out.append("stopped %d" % c)
            else:
                c = n
                out.append("finished %d" % n)
            got(c, prefix[c])
        elif cmd == "all":
            out.append("finished %d" % n)
            got(n, prefix[n])
        elif cmd == "hand":
            c = min(k, n)
            out.append("finished %d" % n if k > n else "stopped %d" % c)
            got(c, prefix[c])
        else:
            out.append("open")
            c = min(k, n)
            if k > n:
                out.append("finished %d" % n)
                out.append("finished %d" % n)
            else:
                out.append("stopped %d" % c)
                out.append("stopped %d" % c)
            got(2 * c, 2 * prefix[c])
    print("\n".join(out))


main()
