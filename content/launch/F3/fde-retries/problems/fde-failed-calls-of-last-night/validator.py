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
for _ in range(ints(1, 1, 200)[0]):
    calls = json.loads(line())
    need(isinstance(calls, list) and len(calls) <= 100, "a list of at most 100 calls")
    need(len({c["id"] for c in calls}) == len(calls), "the ids differ")
    for c in calls:
        need(set(c) <= {"id", "method", "error", "status", "idem_key"} and ("error" in c) != ("status" in c), "id, method, one of error and status, maybe idem_key")
        need(c["method"] in ("GET", "POST", "PUT", "PATCH", "DELETE"), "method")
        need(c.get("error", "timeout") in ("timeout", "refused") and 400 <= c.get("status", 400) <= 599, "error or status")
        need(c.get("idem_key") is None or isinstance(c["idem_key"], str), "idem_key is text or null")

need(AT == len(DATA), "extra lines at the end")
