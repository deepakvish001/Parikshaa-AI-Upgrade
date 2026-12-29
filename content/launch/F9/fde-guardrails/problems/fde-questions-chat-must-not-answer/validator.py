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
    need(set(c) == {"message", "blocked", "allowed"}, "message, blocked and allowed")
    need(len(c["message"]) <= 600 and len(c["blocked"]) <= 6 and len(c["allowed"]) <= 20, "sizes")
    every = list(c["allowed"])
    for ps in c["blocked"].values():
        need(1 <= len(ps) <= 10, "1 to 10 phrases in a topic")
        every += ps
    need(len(every) == len(set(every)), "a phrase stands only once")
    for p in every:
        need(1 <= len(p.split(" ")) <= 6 and all(w.isalnum() and w == w.lower() for w in p.split(" ")), "words with single spaces")

need(AT == len(DATA), "extra lines at the end")
