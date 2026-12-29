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
    need(set(c) == {"message", "answer", "required"} and len(c["message"]) <= 1000, "message, answer and required")
    need(len(c["answer"]) <= 12 and len(c["required"]) <= 12 and len(set(c["required"])) == len(c["required"]), "at most 12 fields, none twice")
    for got in c["answer"].values():
        need(set(got) == {"value", "quote"} and (got["quote"] is None or isinstance(got["quote"], str)), "value and quote")
        need(got["value"] is None or isinstance(got["value"], (str, int)), "a value is a text, a whole number, true, false or null")

need(AT == len(DATA), "extra lines at the end")
