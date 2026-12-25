import sys


def main():
    lines = sys.stdin.read().split("\n")
    a, q = map(int, lines[0].split())
    people = [[name, 0] for name in lines[1].split()]
    funcs = [(None, [])]
    out = []

    def run(who, load):
        who[1] += len(load)
        return "%s %d %s" % (who[0], who[1], "+".join(load) or "-")

    for i in range(q):
        w = lines[2 + i].split()
        cmd = w[0]
        lead = 1 if cmd in ("plain", "new") else 2
        items = w[2 + lead:]
        if cmd == "bind":
            ctx, preset = funcs[int(w[1])]
            if ctx is None:
                ctx = int(w[2])
            funcs.append((ctx, preset + items))
            continue
        f = int(w[2]) if cmd in ("method", "call") else int(w[1])
        ctx, preset = funcs[f]
        load = preset + items
        if cmd == "new":
            if load[:1] == ["depot"]:
                out.append("depot")
                continue
            people.append(["n%d" % len(people), len(load)])
            out.append("new %d %d %s courier" % (len(people) - 1, len(load), "+".join(load) or "-"))
        elif ctx is not None:
            out.append(run(people[ctx], load))
        elif cmd == "plain":
            out.append("nobody " + ("+".join(load) or "-"))
        else:
            out.append(run(people[int(w[1])], load))
    print("\n".join(out))


main()
