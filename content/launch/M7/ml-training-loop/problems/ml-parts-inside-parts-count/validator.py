import sys

DATA = sys.stdin.read().split("\n")
if DATA and DATA[-1] == "":
    DATA.pop()
AT = 0


def need(ok, message):
    if not ok:
        print(f"line {AT}: {message}", file=sys.stderr)
        sys.exit(1)


def line():
    global AT
    need(AT < len(DATA), "a line is missing")
    AT += 1
    text = DATA[AT - 1]
    need(text == text.strip() and "  " not in text, "spaces at an end, or two together")
    return text


def ints(count=None, lo=None, hi=None):
    out = []
    for x in line().split(" "):
        need(x.lstrip("-").isdigit() and str(int(x)) == x, f"{x!r} is not a plain integer")
        out.append(int(x))
    need(count is None or len(out) == count, f"expected {count} numbers, found {len(out)}")
    need(lo is None or min(out) >= lo, f"a number is below {lo}")
    need(hi is None or max(out) <= hi, f"a number is above {hi}")
    return out


t = ints(1, 1, 60)[0]
total = 0
for _ in range(t):
    s, p, m = ints(3, 1, 1000)
    for _ in range(s):
        dims = [int(v) for v in line().split()]
        need(0 <= dims[0] <= 4 and len(dims) == dims[0] + 1 and all(1 <= v <= 4096 for v in dims[1:]), "a shape of 0 to 4 dimensions")
    ints(p, 0, 1)
    names = [set() for _ in range(p)]
    things, kids, used = [0] * p, [[] for _ in range(p)], {}
    for _ in range(m):
        row = line().split()
        need(len(row) == 4 and row[0] in ("weight", "note", "inner"), "weight, note or inner with three more words")
        owner, name, what = int(row[1]), row[2], int(row[3])
        need(0 <= owner < p and 1 <= len(name) <= 8 and all("a" <= c <= "z" for c in name), "a part and a name of small letters")
        need(name not in names[owner], "names differ inside a part")
        names[owner].add(name)
        if row[0] == "inner":
            need(owner < what < p, "an inner part has a larger number")
            kids[owner].append(what)
        else:
            need(0 <= what < s and used.setdefault(what, row[0]) == row[0], "a sheet is a weight or a note")
            things[owner] += 1
    ways, depth = [1] + [0] * (p - 1), [1] * p
    for q in range(p):
        need(ways[q] > 0, "every part is reached")
        total += ways[q] * things[q]
        for k in kids[q]:
            ways[k] += ways[q]
            depth[k] = max(depth[k], depth[q] + 1)
    need(max(depth) <= 30, "at most 30 parts deep")
need(total <= 5000, "at most 5000 names in all")

need(AT == len(DATA), "extra lines at the end")
