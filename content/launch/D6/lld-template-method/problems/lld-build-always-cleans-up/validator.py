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
steps = {"fetch", "compile", "test", "pack", "clean"}
size = {"library": 0, "quick": 0, "again": 0, "changed": 1, "script": 2}
for i in range(q):
    name, *rest = line().split(" ")
    need(name in size and len(rest) == size[name], "a command and its words")
    need(i > 0 or name != "again", "again comes first")
    need(name != "changed" or rest[0] in ("0", "1"), "changed takes 0 or 1")
    if name == "script":
        for text in rest:
            names = text.split(",")
            need(text == "-" or (set(names) <= steps and len(set(names)) == len(names)), "a list of steps")

need(AT == len(DATA), "extra lines at the end")
