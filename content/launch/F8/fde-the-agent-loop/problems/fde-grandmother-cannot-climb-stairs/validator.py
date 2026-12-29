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
    need(set(c) == {"chat", "limit", "keep", "words"} and 1 <= len(c["chat"]) <= 80, "chat, limit, keep and words")
    need(0 <= c["limit"] <= 2000 and 1 <= c["keep"] <= 80 and 0 <= c["words"] <= 10, "a number out of range")
    before = "none"
    for m in c["chat"]:
        need(m["from"] in ("customer", "model", "tool", "summary") and isinstance(m["text"], str) and m["text"] != "", "a message")
        need(m["from"] != "tool" or before in ("model", "tool"), "a tool's answer stands after its call")
        before = m["from"]

need(AT == len(DATA), "extra lines at the end")
