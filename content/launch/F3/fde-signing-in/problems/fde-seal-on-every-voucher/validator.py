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
    need(set(c) == {"time", "tick", "key_id", "secret", "request"}, "time, tick, key_id, secret and request")
    need(0 <= c["tick"] <= 60, "tick")
    need(1 <= c["time"] <= 2000000000 and 1 <= len(c["secret"]) <= 100 and 1 <= len(c["key_id"]) <= 40, "time, secret or key_id")
    r = c["request"]
    need(set(r) == {"method", "path", "record"}, "method, path and record")
    need(r["method"].isalpha() and r["path"].startswith("/") and "\n" not in r["path"], "method or path")
    need(r["record"] is None or (isinstance(r["record"], dict) and len(r["record"]) <= 30), "record")
    for v in (r["record"] or {}).values():
        need(v is None or isinstance(v, (int, str, bool)), "a value is text, a whole number, true, false or null")

need(AT == len(DATA), "extra lines at the end")
