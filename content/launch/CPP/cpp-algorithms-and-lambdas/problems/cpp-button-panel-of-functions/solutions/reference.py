import sys

M = 1000003


def main():
    data = sys.stdin.read().split("\n")
    n, q, v = map(int, data[0].split())
    panel = [None] * (n + 1)
    saved = [None] * (n + 1)
    for line in data[1:q + 1]:
        p = line.split()
        op = p[0]
        if op == "save":
            saved = panel[:]
        elif op == "restore":
            panel = saved[:]
        elif op == "copy":
            panel[int(p[2])] = panel[int(p[1])]
        else:
            b = int(p[1])
            if op == "add" or op == "mul":
                panel[b] = (op, int(p[2]))
            elif op == "neg":
                panel[b] = ("mul", M - 1)
            elif op == "count":
                panel[b] = ("count", 0)
            elif op == "clear":
                panel[b] = None
            elif panel[b] is None:
                print("empty")
            else:
                kind, x = panel[b]
                if kind == "add":
                    v = (v + x) % M
                elif kind == "mul":
                    v = v * x % M
                else:
                    v = (v + x + 1) % M
                    panel[b] = ("count", x + 1)
                print(v)
    print("final", v)


main()
