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
def look(d, depth):
    need(depth <= 4, "a path of more than 4 names")
    k = 0
    for name, v in d.items():
        need(name != "" and "." not in name, "a name with a dot")
        if type(v) is dict:
            need(len(v) > 0, "an empty section")
            k += look(v, depth + 1)
        else:
            need(v is None or type(v) in (int, bool, str, list), "a value of an unknown type")
            if type(v) is list:
                need(all(type(x) in (int, bool, str) for x in v), "a list of something unknown")
            k += 1
    return k
for _ in range(t):
    c = json.loads(line())
    need(set(c) == {"trial", "live", "may_differ", "must_differ"}, "four names")
    need(look(c["trial"], 1) <= 40 and look(c["live"], 1) <= 40, "at most 40 settings")
    need(len(c["may_differ"]) <= 10 and len(c["must_differ"]) <= 10, "at most 10 paths")
    need(all(type(p) is str and p for p in c["may_differ"] + c["must_differ"]), "an empty path")

need(AT == len(DATA), "extra lines at the end")
