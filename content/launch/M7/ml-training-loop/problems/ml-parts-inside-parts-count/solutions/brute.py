import sys


def places(case, part, path, frozen):
    frozen = frozen or case["cold"][part]
    found = []
    for kind in ("weight", "note"):
        for k, owner, name, what in case["lines"]:
            if k == kind and owner == part:
                found.append((".".join(path + [name]), kind, what, frozen))
    for k, owner, name, what in case["lines"]:
        if k == "inner" and owner == part:
            found += places(case, what, path + [name], frozen)
    return found


def main():
    rows = [r.split() for r in sys.stdin.read().split("\n")]
    at = 1
    for _ in range(int(rows[0][0])):
        s, p, m = (int(v) for v in rows[at])
        at += 1
        sizes = []
        for r in rows[at:at + s]:
            size = 1
            for v in r[1:]:
                size *= int(v)
            sizes.append(size)
        at += s
        cold = [v == "1" for v in rows[at]]
        at += 1
        lines = [(r[0], int(r[1]), r[2], int(r[3])) for r in rows[at:at + m]]
        at += m
        every = places({"cold": cold, "lines": lines}, 0, [], False)
        once, learning = [], 0
        for i, (name, kind, what, _) in enumerate(every):
            if kind != "weight" or any(e[1] == "weight" and e[2] == what for e in every[:i]):
                continue
            once.append((name, sizes[what]))
            if not any(e[2] == what and e[3] for e in every):
                learning += sizes[what]
        print(len(once), sum(c for _, c in once), learning)
        for name, count in once:
            print(name, count)
        print(len(every))
        for e in every:
            print(e[0])


main()
