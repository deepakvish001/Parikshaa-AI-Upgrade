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


import json
t = ints(1, 1, 200)[0]
for _ in range(t):
    c = json.loads(line())
    need(set(c) == {"schools", "sections", "children", "known"}, "schools, sections, children and known")
    need(len(c["schools"]) <= 50 and len(c["sections"]) <= 200 and len(c["children"]) <= 400 and len(c["known"]) <= 300, "a list is too long")
    for s in c["sections"]:
        need(set(s) == {"row", "school", "section"}, "row, school and section")
    ids = [x["id"] for x in c["children"]]
    need(len(ids) == len(set(ids)), "the IDs of the children are different")
    for x in c["children"]:
        need(set(x) == {"row", "id", "school", "section", "sibling"} and x["sibling"] != x["id"], "row, id, school, section, and another child as sibling")

need(AT == len(DATA), "extra lines at the end")
