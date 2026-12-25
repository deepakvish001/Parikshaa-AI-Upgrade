import json
import sys


def main():
    data = sys.stdin.read().split("\n")
    n = int(data[0])
    rows = [data[1 + i].split() for i in range(n)]
    opened = [False] * n
    out = []

    def value(tok):
        if tok == "u":
            out.append('"[Missing]"')
        elif tok == "z":
            out.append("null")
        elif tok[0] == "n":
            out.append(str(int(tok[1:])))
        elif tok[0] == "s":
            out.append(json.dumps(tok[1:], ensure_ascii=False))
        else:
            node(int(tok[1:]))

    def node(i):
        if opened[i]:
            out.append('"[Circular]"')
            return
        opened[i] = True
        r = rows[i]
        is_list = r[0] == "a"
        out.append("[" if is_list else "{")
        for j in range(int(r[1])):
            if j:
                out.append(",")
            if is_list:
                value(r[2 + j])
            else:
                out.append(json.dumps(r[2 + 2 * j], ensure_ascii=False) + ":")
                value(r[3 + 2 * j])
        out.append("]" if is_list else "}")
        opened[i] = False

    sys.setrecursionlimit(5000)
    node(0)
    print("".join(out))


main()
