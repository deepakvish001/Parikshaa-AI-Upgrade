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
    s = c["stores"]
    need(set(c) == {"card", "stores", "staff_only"} and set(s) == {"patients", "reports", "bills", "messages"}, "the parts of a case")
    into = {p["id"]: p["merged_into"] for p in s["patients"]}
    need(1 <= len(into) == len(s["patients"]) <= 40 and all(len(v) <= 40 for v in s.values()), "sizes, and different cards")
    need(c["card"] in into, "a known card")
    for x in into:
        steps = 0
        while into[x] is not None:
            x, steps = into[x], steps + 1
            need(x in into and steps <= 40, "merged_into names a known card, no circle")
    need(all(p["phone"] is None or (len(p["phone"]) == 10 and p["phone"].isdigit()) for p in s["patients"]), "phones of 10 digits")
    need(all(r["patient"] in into for r in s["reports"]), "a report's card is known")
    for b in s["bills"]:
        need(1 <= len(b["lines"]) <= 6 and all(x["patient"] in into and 0 <= x["paise"] <= 1000000 for x in b["lines"]), "a bill's lines")
        need(b["total"] == sum(x["paise"] for x in b["lines"]), "the total is the sum")
    need(all(m["about"] is None or m["about"] in into for m in s["messages"]), "a message's card is known")
    named = {"id", "name", "phone", "merged_into", "patient", "lines", "paise", "total", "about"}
    need(not named & set(c["staff_only"]), "staff_only names other fields")

need(AT == len(DATA), "extra lines at the end")
