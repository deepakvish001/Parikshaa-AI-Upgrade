import sys


def main():
    rows = sys.stdin.read().split("\n")
    n, m = map(int, rows[0].split())

    def build(lines):
        path = []
        for row in lines:
            d, tag, key, value = row.split()
            node = (tag, key, value, [])
            del path[int(d):]
            if path:
                path[-1][3].append(node)
            path.append(node)
        return path[0]

    def names(kids):
        result = []
        for i, kid in enumerate(kids):
            if kid[1] == "-":
                result.append("#%d" % sum(1 for other in kids[:i] if other[1] == "-"))
            else:
                result.append(kid[1])
        return result

    out = []

    def compare(a, b, parts):
        path = "/" + "/".join(parts)
        if a[0] != b[0]:
            out.append("REPLACE " + path)
            return
        if a[2] != b[2]:
            out.append("TEXT %s %s" % (path, b[2]))
        olds, news = names(a[3]), names(b[3])
        present = set(news)
        for name in olds:
            if name not in present:
                out.append("REMOVE /" + "/".join(parts + [name]))
        where = {name: i for i, name in enumerate(olds)}
        highest = -1
        for i, name in enumerate(news):
            child = "/" + "/".join(parts + [name])
            if name not in where:
                out.append("INSERT %s %d" % (child, i))
                continue
            j = where[name]
            if j < highest:
                out.append("MOVE %s %d" % (child, i))
            highest = max(highest, j)
            compare(a[3][j], b[3][i], parts + [name])

    compare(build(rows[1:n + 1]), build(rows[n + 1:n + m + 1]), [])
    print("\n".join([str(len(out))] + out))


main()
