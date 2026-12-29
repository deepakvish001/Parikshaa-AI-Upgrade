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


q = ints(1, 1, 500)[0]
size = {"table": 2, "column": 2, "where": 3, "order": 2, "limit": 2, "top": 1, "build": 2, "show": 1, "scribble": 1, "edit": 2}
shown = 0
for _ in range(q):
    name, *rest = line().split(" ")
    need(name in size and len(rest) == size[name], "a command and its words")
    need(all(1 <= len(w) <= 12 and all(c in "abcdefghijklmnopqrstuvwxyz0123456789_-" for c in w) for w in rest), "a word")
    if name == "edit":
        need(rest[1] in ("a", "b", "c"), "the builder")
    elif name not in ("show", "scribble"):
        need(rest[0] in ("a", "b", "c"), "the builder")
    need(name != "limit" or (rest[1].isdigit() and 1 <= int(rest[1]) <= 1000), "the limit")
    shown += name == "show"
need(shown > 0, "nothing is shown")

need(AT == len(DATA), "extra lines at the end")
