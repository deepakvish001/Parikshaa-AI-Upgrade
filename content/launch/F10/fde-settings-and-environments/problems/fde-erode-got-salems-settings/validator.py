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
def look(d, depth, null):
    need(depth <= 4 and len(d) <= 8, "too deep or too many names")
    for v in d.values():
        if type(v) is dict:
            look(v, depth + 1, null)
        else:
            need((v is None and null) or type(v) in (int, bool, str, list), "a value of an unknown type")
            if type(v) is list:
                need(all(type(x) in (int, bool, str) for x in v), "a list of something unknown")
for _ in range(t):
    c = json.loads(line())
    need(set(c) == {"common", "hospitals"} and 1 <= len(c["hospitals"]) <= 8, "common and 1 to 8 hospitals")
    names = [h["name"] for h in c["hospitals"]]
    need(len(set(names)) == len(names), "two hospitals with one name")
    look(c["common"], 1, False)
    for h in c["hospitals"]:
        look(h["own"], 1, True)

need(AT == len(DATA), "extra lines at the end")
