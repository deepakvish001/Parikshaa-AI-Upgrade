import sys


class Boom(Exception):
    pass


def main():
    rows = sys.stdin.read().split("\n")
    m, p = map(int, rows[0].split())
    counters = [(w[0], int(w[1])) for w in (row.split() for row in rows[1:m + 1])]
    out = []
    for start in map(int, rows[m + 1].split()):
        box = [start]
        notes = []

        def go(i):
            if i == m:
                return box[0]
            kind, v = counters[i]
            if kind == "log":
                notes.append("%d>" % v)
                r = go(i + 1)
                notes.append("%d<" % v)
                return r
            if kind == "add":
                box[0] += v
                return go(i + 1)
            if kind == "mul":
                return go(i + 1) * v % 1000003
            if kind == "stop":
                notes.append("%d!" % v)
                return box[0]
            if kind == "gate":
                if box[0] < v:
                    notes.append("shut")
                    return box[0]
                return go(i + 1)
            if kind == "wait":
                notes.append(str(v))
                return go(i + 1)
            if kind == "boom":
                if box[0] % v == 0:
                    raise Boom("boom%d" % i)
                return go(i + 1)
            if kind == "safe":
                try:
                    return go(i + 1)
                except Boom as error:
                    notes.append("caught:%s" % error)
                    return 0
            r = go(i + 1)
            notes.append("refused")
            return r

        try:
            result = str(go(0))
        except Boom as error:
            result = "error:%s" % error
        out.append(" ".join(notes + ["=>", result]))
    print("\n".join(out))


main()
