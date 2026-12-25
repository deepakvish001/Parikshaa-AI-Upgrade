import sys


class Missing(Exception):
    pass


def main():
    lines = sys.stdin.read().split("\n")
    r = int(lines[0])
    register = {}
    for i in range(1, r + 1):
        k, v = map(int, lines[i].split())
        register[k] = v
    m = int(lines[r + 1])
    jobs = [None]
    for i in range(m):
        p = lines[r + 2 + i].split()
        f, s = int(p[0]), int(p[1])
        steps = []
        at = 2
        for _ in range(s):
            if p[at] == "stop":
                steps.append(("stop", 0))
                at += 1
            else:
                steps.append((p[at], int(p[at + 1])))
                at += 2
        jobs.append((f, steps))
    sys.setrecursionlimit(5000)
    out = []

    def ask(k):
        out.append("ask %d" % k)
        if k not in register:
            raise Missing(k)
        return register[k]

    def do(j):
        f, steps = jobs[j]
        total = 0
        try:
            for name, x in steps:
                if name == "add":
                    total += ask(x)
                elif name == "try":
                    try:
                        total += ask(x)
                    except Missing:
                        out.append("lost %d" % x)
                        total -= 1
                elif name == "call":
                    total += do(x)
                elif name == "safe":
                    try:
                        total += do(x)
                    except Missing:
                        out.append("failed %d" % x)
                else:
                    break
        finally:
            if f:
                out.append("receipt %d" % ask(f))
        return total

    try:
        out.append("result %d" % do(1))
    except Missing as e:
        out.append("error no %d" % e.args[0])
    print("\n".join(out))


main()
