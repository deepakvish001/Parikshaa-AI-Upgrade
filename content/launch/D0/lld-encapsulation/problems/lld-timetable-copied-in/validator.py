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
size = {"put": 3, "edit": 3, "smudge": 3, "drop": 1, "at": 1, "draft": 0, "build": 0, "busy": 0, "periods": 0}
held, asked = 0, 0
for _ in range(q):
    name, *rest = line().split(" ")
    need(name in size and len(rest) == size[name], "a command and its parts")
    if name == "put":
        w = rest.pop(0)
        need(1 <= len(w) <= 20 and all(c in "abcdefghijklmnopqrstuvwxyz0123456789_-" for c in w), "a subject")
        need(w != "free", "free is not a subject")
        held += 1
        need(held <= 60, "the draft is too long")
    need(all(x.isdigit() and x == str(int(x)) for x in rest), "whole numbers")
    a = [int(x) for x in rest]
    if name in ("edit", "smudge", "drop"):
        need(1 <= a[0] <= 60, "a place")
        if name == "drop" and a[0] <= held:
            held -= 1
    need(all(0 <= x <= 1440 for x in a), "a time")
    asked += name in ("at", "draft", "build", "busy", "periods")
need(asked > 0, "nothing is asked")

need(AT == len(DATA), "extra lines at the end")
