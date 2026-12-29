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
good = lambda d: re.fullmatch(r"\d{4}-(0[1-9]|1[0-2])-(0[1-9]|[12]\d|3[01])", d) is not None
for _ in range(t):
    c = json.loads(line())
    need(set(c) == {"passages", "day"} and good(c["day"]), "passages and day")
    ps = c["passages"]
    need(len(ps) <= 300 and len({p["id"] for p in ps}) == len(ps), "up to 300 passages with different ids")
    for p in ps:
        need(set(p) == {"id", "topic", "issued", "starts", "ends", "text"}, "a passage's fields")
        need(good(p["issued"]) and good(p["starts"]) and (p["ends"] is None or good(p["ends"]) and p["starts"] <= p["ends"]), "dates")
        need(p["text"] is not None or p["topic"] is not None, "a passage without a topic has a text")

need(AT == len(DATA), "extra lines at the end")
