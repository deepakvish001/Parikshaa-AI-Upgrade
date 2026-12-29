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


def fine(x):
    if isinstance(x, str):
        return len(x) <= 40
    return isinstance(x, dict) and 1 <= len(x) <= 4 and all(isinstance(v, (str, int)) and not isinstance(v, bool) for v in x.values())


for _ in range(t):
    c = json.loads(line())
    need(set(c) == {"kinds", "resumes"}, "kinds and resumes")
    need(1 <= len(c["kinds"]) <= 6 and set(c["kinds"].values()) <= {"set", "bag", "list"}, "1 to 6 kinds")
    ids = [r["id"] for r in c["resumes"]]
    need(len(ids) <= 40 and len(set(ids)) == len(ids) and all(1 <= i <= 9999 for i in ids), "at most 40 different ids")
    for r in c["resumes"]:
        need(set(r) == {"id", "key", "read"}, "id, key and read")
        for d in (r["key"], r["read"]):
            for v in d.values():
                need(v is None or len(v) <= 30 and all(fine(x) for x in v), "a list of texts and small records")

need(AT == len(DATA), "extra lines at the end")
