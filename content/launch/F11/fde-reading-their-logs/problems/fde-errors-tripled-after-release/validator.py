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
for _ in range(t):
    c = json.loads(line())
    need(set(c) == {"servers", "requests", "least"} and 1 <= c["least"] <= 100, "servers, requests, least")
    need(1 <= len(c["servers"]) <= 8 and len(c["requests"]) <= 6000, "1 to 8 servers, at most 6000 requests")
    for s in list(c["servers"].values()) + [r["at"] for r in c["requests"]]:
        need(s is None or re.fullmatch(r"([01]\d|2[0-3]):[0-5]\d:[0-5]\d", s) is not None, "a time HH:MM:SS")
    for r in c["requests"]:
        need(set(r) == {"at", "server", "code"} and r["at"] is not None and r["server"] in c["servers"], "a request")
        need(r["code"] is None or (isinstance(r["code"], str) and r["code"]), "a code or null")

need(AT == len(DATA), "extra lines at the end")
