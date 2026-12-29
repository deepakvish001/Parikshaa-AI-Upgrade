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


def good(v):
    return isinstance(v, int) or (isinstance(v, str) and len(v) <= 40)


for _ in range(t):
    c = json.loads(line())
    need(set(c) == {"base", "path", "params"}, "base, path and params")
    need(c["base"].startswith("http") and not c["base"].endswith("//"), "base ends with one slash at most")
    need(1 <= len(c["path"]) <= 6 and all(p not in ("", ".", "..") and len(p) <= 40 for p in c["path"]), "path")
    need(len(c["params"]) <= 12, "at most 12 params")
    for name, v in c["params"]:
        need(1 <= len(name) <= 40, "a name")
        if isinstance(v, list):
            need(len(v) <= 6 and all(good(x) and not isinstance(x, bool) for x in v), "a list of texts and numbers")
        else:
            need(v is None or good(v), "a value")

need(AT == len(DATA), "extra lines at the end")
