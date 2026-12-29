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
    need(set(c) == {"files", "steps"}, "files and steps")
    need(len(c["files"]) <= 30 and len(c["steps"]) <= 40, "too many files or steps")
    there = set()
    for f in c["files"] + [s["add"] for s in c["steps"] if "add" in s]:
        need(set(f) == {"id", "parts"} and 1 <= len(f["parts"]) <= 8, "an id and 1 to 8 parts")
        need(f["id"] not in there, "a new file has a new id")
        there.add(f["id"])
        need(all(1 <= len(p.split()) <= 8 and p == p.lower() for p in f["parts"]), "1 to 8 words in small letters")
    need(all(len(s) == 1 and set(s) <= {"find", "delete", "add"} for s in c["steps"]), "find, delete or add")

need(AT == len(DATA), "extra lines at the end")
