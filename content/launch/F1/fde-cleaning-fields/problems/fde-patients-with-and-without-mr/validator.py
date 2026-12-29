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
for _ in range(t):
    c = record()
    need(set(c) == {"names"} and len(c["names"]) <= 200, "0 to 200 names")
    for x in c["names"]:
        need(1 <= len(x) <= 60, "1 to 60 letters")
        need(all(ch.isalpha() or ch in " .'-" for ch in x), "only letters, spaces, dots, ' and -")
        words = x.replace(".", " ").lower().split()
        need(any(w not in ("mr", "mrs", "ms", "miss", "dr", "smt", "shri") for w in words), "a word that is not a title")

need(AT == len(DATA), "extra lines at the end")
