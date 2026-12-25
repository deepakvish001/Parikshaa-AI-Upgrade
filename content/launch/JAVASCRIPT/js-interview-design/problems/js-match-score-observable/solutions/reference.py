import sys


def main():
    rows = sys.stdin.read().split("\n")
    q = int(rows[0].split()[1])
    past = list(map(int, rows[1].split()))
    views = {"past": ("past", []), "live": ("live", [])}
    out = []
    live = {}
    done_or_off = set()
    teardown = {}
    starts = pushed = 0

    def close(name):
        done_or_off.add(name)
        live.pop(name, None)
        out.append(f"stop {teardown[name]}")

    def feed(name, stages, v):
        over = False
        for stage in stages:
            op, a = stage[0], stage[1]
            if op == "map":
                v += a
            elif op == "filter":
                if v % a:
                    v = None
                    break
            else:
                stage[2] += 1
                if stage[2] == a:
                    over = True
        # a take that was reached lets this value finish its way first
        if v is not None:
            out.append(f"{name} {v}")
        return over

    for row in rows[2:2 + q]:
        w = row.split()
        if w[0] == "make":
            src, ops = views[w[2]]
            views[w[1]] = (src, ops + [(w[i], int(w[i + 1])) for i in range(3, len(w), 2)])
            out.append(f"made {w[1]} starts {starts}")
        elif w[0] == "sub":
            name = w[1]
            src, ops = views[w[2]]
            if ("take", 0) in ops:
                out.append(f"{name} done")
                done_or_off.add(name)
            else:
                stages = [[op, a, 0] for op, a in ops]
                starts += 1
                teardown[name] = starts
                if src == "live":
                    live[name] = stages
                else:
                    over = False
                    for x in past:
                        pushed += 1
                        if feed(name, stages, x):
                            over = True
                            break
                    out.append(f"{name} done")
                    close(name)
            out.append(f"sub {name} starts {starts} pushed {pushed}")
        elif w[0] == "off":
            if w[1] in live:
                close(w[1])
        elif w[0] == "ball":
            for name, stages in list(live.items()):
                if feed(name, stages, int(w[1])):
                    out.append(f"{name} done")
                    close(name)
        elif w[0] == "over":
            for name in list(live):
                out.append(f"{name} done")
                close(name)
        else:
            out.append(f"starts {starts} pushed {pushed}")
    print("\n".join(out))


def run():
    main()


run()
