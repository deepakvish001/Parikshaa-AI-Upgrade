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


import re
q = ints(1, 1, 500)[0]
agents, robots, asked = set(), set(), 0


def number(text, lo, hi):
    need(text.isdigit() and str(int(text)) == text and lo <= int(text) <= hi, "a number out of range")


size = {"robot": 2, "time": 1, "route": 3, "close": 1, "retry": 0, "waiting": 0, "load": 1, "offers": 1}
for _ in range(q):
    word, *a = line().split(" ")
    need(word == "agent" or word in size, "a command")
    need(5 <= len(a) <= 8 if word == "agent" else len(a) == size[word], "its words")
    need(all(re.fullmatch(r"[a-z0-9_-]{1,12}", x) for x in a), "words of small letters, digits, _ and -")
    if word in ("agent", "robot"):
        need(a[0] not in agents | robots | {"rest", "none", "again"}, "a new name")
        (agents if word == "agent" else robots).add(a[0])
    if word == "agent":
        number(a[1], 0, 23)
        number(a[2], 0, 23)
        number(a[3], 1, 100)
        need(len(set(a[4:])) == len(a) - 4, "different topics")
    elif word == "robot":
        number(a[1], 1, 9)
    elif word == "time":
        number(a[0], 0, 23)
    elif word == "route":
        number(a[2], 1, 9)
    elif word == "load":
        need(a[0] in agents, "a known agent")
    elif word == "offers":
        need(a[0] in robots, "a known robot")
    asked += word not in ("agent", "robot", "time")
need(len(agents) + len(robots) <= 20, "at most 20 desks")
need(asked > 0, "nothing is asked")

need(AT == len(DATA), "extra lines at the end")
