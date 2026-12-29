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
    p = json.loads(line())
    need(set(p) == {"voters", "per_call", "per_minute", "per_day", "opens", "closes", "start"}, "the seven parts of a plan")
    need(1 <= p["voters"] <= 200000 and 1 <= p["per_call"] <= 1000 and 1 <= p["per_minute"] <= 1000, "voters, per_call or per_minute out of range")
    need(50 <= p["per_day"] <= 1000000 and 0 <= p["start"] <= 1439, "per_day or start out of range")
    need(0 <= p["opens"] and p["opens"] + 60 <= p["closes"] <= 1440, "opens or closes out of range")

need(AT == len(DATA), "extra lines at the end")
