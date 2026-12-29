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
    """One line of JSON; a text in it may hold two spaces together."""
    global AT
    need(AT < len(DATA), "a line is missing")
    AT += 1
    need(DATA[AT - 1] == DATA[AT - 1].strip(), "spaces at an end")
    return json.loads(DATA[AT - 1])


t = ints(1, 1, 200)[0]
def look(a):
    p = a.split(".")
    need(len(p) == 4 and all(x.isascii() and x.isdigit() and str(int(x)) == x and int(x) <= 255 for x in p), "no address: " + a)
for _ in range(t):
    c = record()
    need(set(c) == {"peer", "header", "proxies", "allow"}, "peer, header, proxies and allow")
    look(c["peer"][7:] if c["peer"].startswith("::ffff:") else c["peer"])
    need(len(c["proxies"]) <= 5 and len(c["allow"]) <= 10, "too many proxies or entries")
    for p in c["proxies"]:
        look(p)
    for e in c["allow"]:
        base, bar, n = e.partition("/")
        look(base)
        need(bar == "" or (n.isascii() and n.isdigit() and str(int(n)) == n and int(n) <= 32), "a wrong /n")
    h = c["header"]
    need(h is None or (type(h) is str and len(h) <= 300 and not any(x.isspace() and x != " " for x in h)), "a header of at most 300 letters, spaces only")

need(AT == len(DATA), "extra lines at the end")
