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
import re
from datetime import date
t = ints(1, 1, 200)[0]


def real(text, near, step):
    need(re.fullmatch(r"\d\d/\d\d/(\d\d|\d{4})", text), "a date as dd/mm/yy or dd/mm/yyyy")
    d, m, y = text.split("/")
    if len(y) == 4:
        return date(int(y), int(m), int(d))
    y = near.year // 100 * 100 + int(y)
    if step * ((y, int(m), int(d)) > (near.year, near.month, near.day)) < 0 or (step > 0 and (y, int(m), int(d)) < (near.year, near.month, near.day)):
        y += step
    return date(y, int(m), int(d))


for _ in range(t):
    c = json.loads(line())
    need(set(c) == {"today", "machines"} and len(c["machines"]) <= 100, "today and at most 100 machines")
    today = date.fromisoformat(c["today"])
    need(2015 <= today.year <= 2035, "today out of range")
    for x in c["machines"]:
        need(set(x) == {"id", "bought", "insured_until"}, "id, bought and insured_until")
        b = real(x["bought"], today, -100)
        need(date(1900, 1, 1) <= b <= today, "bought after today")
        if x["insured_until"] is not None:
            need(real(x["insured_until"], b, 100) >= b, "the insurance ends before the purchase")

need(AT == len(DATA), "extra lines at the end")
