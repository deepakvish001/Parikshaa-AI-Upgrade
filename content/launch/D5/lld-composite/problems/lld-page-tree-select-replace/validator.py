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


q = ints(1, 1, 300)[0]
size = {"element": 5, "text": 4, "frame": 3, "render": 2, "select": 4, "mark": 5, "replace": 4}
nodes, tops = {}, []
asked = 0

def count(n):
    return 1 + sum(count(k) for k in n[1])

def twin(n):
    return [n[0], [twin(k) for k in n[1]]]

def swap(n, old, fresh):
    for i, k in enumerate(n[1]):
        if k is old:
            n[1][i] = twin(fresh)
            return True
        if swap(k, old, fresh):
            return True
    return False

def word(w):
    need(1 <= len(w) <= 10 and all(c in "abcdefghijklmnopqrstuvwxyz0123456789_" for c in w), "a word")

for _ in range(q):
    p = line().split(" ")
    name = p[0]
    need(name in size and len(p) == size[name], "a command and its words")
    word(p[1])
    if name in ("element", "text", "frame"):
        need(p[1] not in nodes, "a new id")
        node = [name, []]
        if p[2] == "-":
            tops.append(node)
        else:
            need(p[2] in nodes, "an unknown parent")
            parent = nodes[p[2]]
            need(parent[0] == "element" or (parent[0] == "frame" and not parent[1]), "no room in the parent")
            parent[1].append(node)
        nodes[p[1]] = node
        if len(p) > 3:
            word(p[3])
        if name == "element" and p[4] != "-":
            classes = p[4].split(",")
            need(len(set(classes)) == len(classes), "a class twice")
            for w in classes:
                word(w)
    else:
        asked += 1
        need(p[1] in nodes, "an unknown id")
        if name == "replace":
            need(p[2] in nodes and p[3] in nodes, "an unknown id")
            if swap(nodes[p[1]], nodes[p[2]], nodes[p[3]]):
                tops.append(nodes[p[2]])
        elif name != "render":
            for w in p[2:4]:
                if w != "*":
                    word(w)
            if name == "mark":
                word(p[4])
    need(all(count(t) <= 60 for t in tops), "too many nodes")
need(asked > 0, "nothing is asked")

need(AT == len(DATA), "extra lines at the end")
