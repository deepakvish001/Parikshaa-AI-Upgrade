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


def value(v, d):
    need(d <= 8 and not isinstance(v, float), "too deep, or not a whole number")
    for x in v.values() if isinstance(v, dict) else v if isinstance(v, list) else []:
        value(x, d + 1)


def request(r):
    need(set(r) == {"method", "path", "query", "body"}, "method, path, query and body")
    need(r["method"] in ("GET", "POST", "PUT", "DELETE") and isinstance(r["path"], str) and isinstance(r["query"], dict), "method, path or query")
    value(r["query"], 0)
    value(r["body"], 0)


t = ints(1, 1, 200)[0]
for _ in range(t):
    c = json.loads(line())
    need(set(c) == {"tape", "ignore", "calls"}, "tape, ignore and calls")
    need(len(c["tape"]) <= 40 and len(c["calls"]) <= 40 and len(c["ignore"]) <= 5, "sizes")
    for e in c["tape"]:
        request(e["request"])
        need(isinstance(e["answer"], dict), "an answer is an object")
    for r in c["calls"]:
        request(r)

need(AT == len(DATA), "extra lines at the end")
