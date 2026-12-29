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


def record():
    """A JSON line as it is: two spaces together are part of the data here."""
    global AT
    need(AT < len(DATA), "a line is missing")
    AT += 1
    need(DATA[AT - 1] == DATA[AT - 1].strip(), "spaces at an end")
    return json.loads(DATA[AT - 1])


t = ints(1, 1, 200)[0]
import re
for _ in range(t):
    c = record()
    need(set(c) == {"quotes"} and 1 <= len(c["quotes"]) <= 100, "1 to 100 quotes")
    for q in c["quotes"]:
        need(set(q) == {"supplier", "pack", "price"}, "supplier, pack and price")
        a = re.fullmatch(r"(\d{1,7}) *(?:g|gm|gms|gram|grams)", q["pack"], re.I)
        b = re.fullmatch(r"(\d{1,4}(?:\.\d{1,3})?) *kgs?", q["pack"], re.I)
        need(a is not None or b is not None, "a pack nobody can read")
        g = int(a.group(1)) if a else round(float(b.group(1)) * 1000)
        need(1 <= g <= 10 ** 6, "a pack from 1 g to 1000 kg")
        a = re.fullmatch(r"(\d{1,9}) *paise", q["price"], re.I)
        b = re.fullmatch(r"(?:₹|rs) *(\d{1,7}(?:\.\d{1,2})?)", q["price"], re.I)
        need(a is not None or b is not None, "a price nobody can read")
        p = int(a.group(1)) if a else round(float(b.group(1)) * 100)
        need(1 <= p <= 10 ** 8, "a price from 1 paisa to 10^6 rupees")
    need(len({q["supplier"] for q in c["quotes"]}) == len(c["quotes"]), "a supplier twice")

need(AT == len(DATA), "extra lines at the end")
