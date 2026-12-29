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
    need(set(c) == {"phrases", "replies"}, "phrases and replies")
    need(1 <= len(c["phrases"]) <= 8 and 1 <= len(c["replies"]) <= 30, "too many or too few")
    for p in c["phrases"]:
        need(p and p == " ".join(p.split(" ")).strip() and all(x in "abcdefghijklmnopqrstuvwxyz '" for x in p), "a phrase")
    for r in c["replies"]:
        need(set(r) <= {"stop", "text"} and r["stop"] in ("end", "refused"), "a reply")
        need(r.get("text") is None or isinstance(r["text"], str) and len(r["text"]) <= 300, "a text")

need(AT == len(DATA), "extra lines at the end")
