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
    need(set(c) == {"computers", "per", "files"}, "computers, per and files")
    need(1 <= c["per"] <= c["computers"] <= 16 and len(c["files"]) <= 3000, "computers, per or files out of range")
    for f in c["files"]:
        need(len(f) == 3 and f[0] != "" and 0 <= f[1] <= 100000 and 1 <= f[2] <= 5000, "a file is who, at and takes")
    need(all(a[1] <= b[1] for a, b in zip(c["files"], c["files"][1:])), "files are not ordered by at")

need(AT == len(DATA), "extra lines at the end")
