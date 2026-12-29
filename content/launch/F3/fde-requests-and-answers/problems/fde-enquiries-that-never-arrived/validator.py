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
    need(set(c) == {"status", "body"} and isinstance(c["body"], str), "status and body")
    need(200 <= c["status"] <= 599, "status out of range")
    if c["status"] != 200:
        continue
    d = json.loads(c["body"])
    need(isinstance(d, dict), "a 200 has an object")
    need("success" not in d or isinstance(d["success"], (bool, str)), "success")
    need(d.get("errors") is None or len(d["errors"]) <= 10, "errors")
    for e in d.get("errors") or []:
        need(1 <= len(e["message"]) <= 60, "a message")
    k = d.get("enquiry_id")
    need(k is None or (type(k) is int and 0 <= k <= 10 ** 9), "enquiry_id")

need(AT == len(DATA), "extra lines at the end")
