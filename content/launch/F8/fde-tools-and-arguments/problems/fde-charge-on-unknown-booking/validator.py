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


import json, re
t = ints(1, 1, 200)[0]
def depth(x):
    parts = x.values() if isinstance(x, dict) else x if isinstance(x, list) else []
    return 1 + max([depth(p) for p in parts], default=0) if isinstance(x, (dict, list)) else 0
for _ in range(t):
    c = json.loads(line())
    need(set(c) == {"history", "args"} and len(c["history"]) <= 60 and len(c["args"]) <= 8, "history and args")
    for f, v in c["args"].items():
        need(not f.endswith("_id") or isinstance(v, str) and re.fullmatch(r"[A-Za-z0-9-]{1,20}", v), "an ID")
    for m in c["history"]:
        need(m["from"] in ("guest", "model", "tool"), "from")
        need(m["from"] != "guest" or isinstance(m["text"], str), "a guest's text")
        need(m["from"] != "tool" or isinstance(m["ok"], bool) and depth(m["data"]) <= 12, "a tool's answer")

need(AT == len(DATA), "extra lines at the end")
