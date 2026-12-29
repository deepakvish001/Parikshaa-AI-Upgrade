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


q = ints(1, 1, 2000)[0]
cost, asked = {}, 0


def word(w):
    need(1 <= len(w) <= 10 and all("a" <= c <= "z" for c in w), f"{w!r} is not a name")
    return w


def number(w):
    need(w.isdigit() and str(int(w)) == w and int(w) <= 20, f"{w!r} is not a number from 0 to 20")
    return int(w)


def price(words):
    stack = [[1, 0]]
    at = 0
    while at < len(words):
        w = words[at]
        at += 1
        if w == "forward":
            need(at < len(words), "a number after forward")
            number(words[at])
            at += 1
            stack[-1][1] += 1
        elif w in ("left", "right"):
            stack[-1][1] += 1
        elif w == "repeat":
            need(at + 1 < len(words) and words[at + 1] == "{", "a number and a bracket after repeat")
            stack.append([number(words[at]), 0])
            at += 2
        else:
            need(w == "}" and len(stack) > 1, f"{w!r} in a text")
            times, inside = stack.pop()
            stack[-1][1] += times * (inside + 1)
    need(len(stack) == 1, "a bracket stays open")
    return stack[0][1]


for _ in range(q):
    name, *a = line().split(" ")
    if name == "read":
        need(2 <= len(a) <= 61, "a text")
        cost[word(a[0])] = price(a[1:])
    elif name == "hop":
        need(len(a) == 2, "hop")
        number(a[1])
        cost[word(a[0])] = 4
    elif name == "wrap":
        need(len(a) == 3 and a[2] in cost, "wrap of a known step")
        cost[word(a[0])] = number(a[1]) * (cost[a[2]] + 1)
    elif name in ("go", "log"):
        need(len(a) == 1 and a[0] in cost, "a known step")
        asked += 1
    else:
        need(name == "home" and not a, "a command")
    need(max(cost.values(), default=0) <= 500, "a run is too long")
need(asked > 0, "nothing is run")

need(AT == len(DATA), "extra lines at the end")
