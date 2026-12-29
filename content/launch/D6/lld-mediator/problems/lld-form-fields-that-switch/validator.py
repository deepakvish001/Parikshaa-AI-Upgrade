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
size = {"form": 1, "field": 1, "is": 3, "not": 3, "filled": 2, "set": 2, "clear": 1, "show": 0,
        "probe_set": 1, "probe_clear": 0, "probe_on": 0, "probe_off": 0}
ok = set("abcdefghijklmnopqrstuvwxyz0123456789_-")
names, rules, k, prints = [set(), set()], [0, 0], 0, 0
for _ in range(q):
    c, *rest = line().split(" ")
    need(c in size and len(rest) == size[c], "a command and its words")
    need(all(1 <= len(w) <= 12 and set(w) <= ok and set(w) != {"-"} for w in rest), "a word")
    prints += c != "form"
    if c == "form":
        need(rest[0] in ("1", "2"), "form 1 or 2")
        k = int(rest[0]) - 1
    elif c == "field":
        names[k].add(rest[0])
    elif c in ("set", "clear"):
        need(rest[0] in names[k], "an unknown field")
    elif c in ("is", "not", "filled"):
        rules[k] += 1
need(prints > 0, "nothing is printed")
need(max(len(names[0]), len(names[1])) <= 12 and max(rules) <= 40, "too many fields or rules")

need(AT == len(DATA), "extra lines at the end")
