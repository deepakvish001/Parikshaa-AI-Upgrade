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
size = {"disk": 2, "change": 2, "ask": 1, "kept": 1, "made": 0, "reset": 0, "reads": 0, "keep": 0, "same": 0}
asked, kept = 0, False
for _ in range(q):
    name, *rest = line().split(" ")
    need(name in size and len(rest) == size[name], "a command and its words")
    if rest:
        need(1 <= len(rest[0]) <= 12 and all(c in "abcdefghijklmnopqrstuvwxyz0123456789_-" for c in rest[0]), "an item")
    if len(rest) == 2:
        need(rest[1].isdigit() and 1 <= int(rest[1]) <= 10000, "a rate")
    kept = kept or name == "keep"
    need(kept or name not in ("kept", "same"), "nothing is kept yet")
    asked += name in ("ask", "kept", "made", "reads", "same")
need(asked > 0, "nothing is asked")

need(AT == len(DATA), "extra lines at the end")
