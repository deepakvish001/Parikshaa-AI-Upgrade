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
    need(set(c) == {"replies"} and 1 <= len(c["replies"]) <= 40, "1 to 40 replies")
    for r in c["replies"]:
        need(set(r) == {"status", "headers", "got_at"}, "status, headers and got_at")
        need(100 <= r["status"] <= 599 and 0 <= r["got_at"] <= 2000000000, "status or got_at out of range")
        low = [k.lower() for k in r["headers"]]
        need(len(low) == len(set(low)), "a header name twice")
        for k, v in r["headers"].items():
            top = {"retry-after": 100000, "ratelimit-remaining": 100000, "ratelimit-reset": 2000000000, "server-time": 2000000000}.get(k.lower())
            need(isinstance(v, str), "values are texts")
            if top is not None:
                need(v.strip(" ").isdigit() and v.isascii() and int(v) <= top, "not a whole number in range")

need(AT == len(DATA), "extra lines at the end")
