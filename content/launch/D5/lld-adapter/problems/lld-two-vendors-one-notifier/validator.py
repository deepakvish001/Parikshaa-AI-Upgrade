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
q = ints(1, 1, 2000)[0]
size = {"new": 0, "add": 1, "know": 2, "trouble": 3, "alert": 2, "log": 0}
added = asked = 0
for _ in range(q):
    name, *a = line().split(" ")
    need(name in size and len(a) == size[name], "a command and its words")
    if name == "new":
        added = 0
    elif name == "add":
        need(a[0] in ("sms", "chat", "letter"), "a kind of notifier")
        added += 1
        need(added <= 10, "too many notifiers")
    elif name == "know":
        need(a[0] in ("sms", "chat") and re.fullmatch(r"[0-9]{10}", a[1]), "a vendor and a number")
    elif name == "trouble":
        need(a[0] in ("sms", "chat") and a[1] in ("busy", "broken") and re.fullmatch(r"[1-5]", a[2]), "a trouble")
    elif name == "alert":
        need(re.fullmatch(r"[0-9]{10}", a[0]) and re.fullmatch(r"[a-z0-9_-]{1,20}", a[1]), "a number and a text")
    asked += name in ("alert", "log")
need(asked > 0, "nothing is asked")

need(AT == len(DATA), "extra lines at the end")
