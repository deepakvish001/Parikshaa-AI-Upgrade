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
    need(set(c) == {"limit", "files", "questions"} and 1 <= c["limit"] <= 100000, "limit, files and questions")
    need(len(c["files"]) <= 80 and 1 <= len(c["questions"]) <= 80, "a size out of range")
    need(len({(f["client"], f["name"]) for f in c["files"]}) == len(c["files"]), "no owner has two files of one name")
    need(all(1 <= f["words"] <= 100000 for f in c["files"]), "words out of range")
    need(all(isinstance(q["client"], str) and 1 <= len(q["files"]) <= 6 for q in c["questions"]), "a client and 1 to 6 files")
    need(len({(q["client"], q["id"]) for q in c["questions"]}) == len(c["questions"]), "a client uses a number once")

need(AT == len(DATA), "extra lines at the end")
