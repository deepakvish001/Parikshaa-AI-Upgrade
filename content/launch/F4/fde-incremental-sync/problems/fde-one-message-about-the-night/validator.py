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
    need(set(c) == {"read", "answers"}, "read and answers")
    need(len(c["read"]) <= 60 and len(set(c["read"])) == len(c["read"]), "read: up to 60 different lots")
    need(len(c["answers"]) <= 150, "up to 150 answers")
    for a in c["answers"]:
        need(set(a) in ({"lot", "did"}, {"lot", "did", "why"}), "lot, did and perhaps why")
        need(a["did"] in ("added", "updated", "same", "refused"), "an unknown did")
        need("why" not in a or (a["did"] == "refused" and (a["why"] is None or isinstance(a["why"], str))), "why only with refused")

need(AT == len(DATA), "extra lines at the end")
