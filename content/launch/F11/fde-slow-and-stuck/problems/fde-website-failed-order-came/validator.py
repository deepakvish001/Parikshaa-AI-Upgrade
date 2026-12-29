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
    need(set(c) == {"usual", "most", "save", "back", "requests"}, "five fields")
    need(1 <= c["save"] <= 5 and 1 <= c["back"] <= 5 and c["save"] + c["back"] + 2 <= c["usual"] <= 30 and 1 <= c["most"] <= 30, "usual, most, save or back out of range")
    rs = c["requests"]
    need(len(rs) <= 100 and len({r["id"] for r in rs}) == len(rs), "too many requests, or an id twice")
    need(all(a["at"] <= b["at"] for a, b in zip(rs, rs[1:])), "requests are not in order")
    for r in rs:
        need(set(r) == {"id", "at", "until", "paper", "press"} and 0 <= r["at"] < r["until"] <= 5000, "a bad request")
        need(all(1 <= x[0] <= 60 and x[1] in ("yes", "no") for x in (r["paper"], r["press"])), "a bad answer")

need(AT == len(DATA), "extra lines at the end")
