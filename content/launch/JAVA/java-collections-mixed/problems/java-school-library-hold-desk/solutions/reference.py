import sys
from collections import OrderedDict


def main():
    lines = sys.stdin.read().split("\n")
    free, line_of, held, used, out = {}, {}, {}, {}, []

    def pass_on(t):
        q = line_of.get(t)
        if q:
            m = next(iter(q))
            del q[m]
            held.setdefault(m, set()).add(t)
            return m
        free[t] = free.get(t, 0) + 1
        return "shelf"

    for text in lines[1:int(lines[0]) + 1]:
        p = text.split()
        op = p[0]
        if op == "c":
            out.append(pass_on(p[1]))
        elif op == "b":
            m, t = p[1], p[2]
            if t in held.get(m, ()) or m in line_of.get(t, ()) or used.get(m, 0) == 3:
                out.append("no")
                continue
            used[m] = used.get(m, 0) + 1
            if free.get(t, 0):
                free[t] -= 1
                held.setdefault(m, set()).add(t)
                out.append("got")
            else:
                line_of.setdefault(t, OrderedDict())[m] = True
                out.append("wait")
        elif op == "r":
            m, t = p[1], p[2]
            if t not in held.get(m, ()):
                out.append("no")
                continue
            held[m].remove(t)
            used[m] -= 1
            out.append(pass_on(t))
        elif op == "x":
            m, t = p[1], p[2]
            if m in line_of.get(t, ()):
                del line_of[t][m]
                used[m] -= 1
                out.append("yes")
            else:
                out.append("no")
        elif op == "l":
            out.append(" ".join(sorted(held.get(p[1], ()))) or "-")
        else:
            q = line_of.get(p[1])
            out.append(f"{len(q)} {next(iter(q))}" if q else "0 -")
    print("\n".join(out))


main()
