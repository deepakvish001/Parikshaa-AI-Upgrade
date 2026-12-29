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
import unicodedata
t = ints(1, 1, 200)[0]
for _ in range(t):
    c = json.loads(line())
    need(set(c) == {"answers"} and len(c["answers"]) <= 60, "answers, at most 60")
    ids = [a["id"] for a in c["answers"]]
    need(len(set(ids)) == len(ids) and all(1 <= i <= 9999 for i in ids), "ids are different, 1 to 9999")
    for a in c["answers"]:
        need(set(a) == {"id", "read", "accepted"} and len(a["accepted"]) <= 4, "id, read and at most 4 accepted")
        need(a["read"] is None or isinstance(a["read"], str) and len(a["read"]) <= 60, "read is a text or null")
        for x in a["accepted"]:
            need(isinstance(x, str) and len(x) <= 60 and " ".join(unicodedata.normalize("NFKC", x).split()).rstrip(" .,;:") != "", "an accepted text is not empty")

need(AT == len(DATA), "extra lines at the end")
