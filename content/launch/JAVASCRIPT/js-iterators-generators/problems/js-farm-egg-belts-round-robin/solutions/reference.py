import sys


def main():
    lines = sys.stdin.read().split("\n")
    pos = 1
    out = []
    for _ in range(int(lines[0])):
        k, want = map(int, lines[pos].split())
        pos += 1
        belts = []
        for _ in range(k):
            p = lines[pos].split()
            pos += 1
            if p[0] == "endless":
                belts.append((p[0], int(p[1]), int(p[2])))
            else:
                belts.append((p[0], [int(v) for v in p[2:]], 0))
        calls = [0] * k
        eggs = []
        closed = []
        opened = 0
        jammed = None
        if want > 0:
            opened = k
            alive = [True] * k
            ring = list(range(k))
            while ring and len(eggs) < want and jammed is None:
                for b in ring:
                    kind, first, step = belts[b]
                    got = calls[b]
                    calls[b] += 1
                    if kind == "endless":
                        eggs.append(first + got * step)
                    elif got < len(first):
                        eggs.append(first[got])
                    else:
                        alive[b] = False
                        if kind == "jam":
                            jammed = b
                            break
                        continue
                    if len(eggs) == want:
                        break
                ring = [b for b in ring if alive[b]]
            closed = [b + 1 for b in range(k) if alive[b]]
        out.append(" ".join(["eggs"] + [str(v) for v in eggs]))
        out.append(" ".join(["calls"] + [str(v) for v in calls]))
        out.append("opened %d" % opened)
        out.append(" ".join(["closed"] + [str(v) for v in closed]))
        out.append("ok" if jammed is None else "jam %d" % (jammed + 1))
    print("\n".join(out))


main()
