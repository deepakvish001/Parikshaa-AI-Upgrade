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


import json, re
t = ints(1, 1, 200)[0]
stamp = re.compile(r"\d{4}-\d\d-\d\dT\d\d:\d\d")
for _ in range(t):
    c = json.loads(line())
    need(set(c) == {"chat", "now", "members", "files", "found"}, "chat, now, members, files and found")
    need(set(c["chat"]) == {"person", "login_groups", "turns"}, "a chat")
    need(stamp.fullmatch(c["now"]) is not None, "now is a time")
    need(len(c["members"]) <= 40 and len(c["files"]) <= 40 and len(c["chat"]["turns"]) <= 30, "too much of something")
    for r in c["members"]:
        need(stamp.fullmatch(r["from"]) and (r["to"] is None or stamp.fullmatch(r["to"]) and r["from"] < r["to"]), "from before to")
        need(r["group"].startswith("@") and not r["person"].startswith("@"), "a group begins with @")
    need([x["n"] for x in c["chat"]["turns"]] == list(range(1, len(c["chat"]["turns"]) + 1)), "turns are numbered from 1")
    need(len(set(c["found"])) == len(c["found"]), "each file is found once")

need(AT == len(DATA), "extra lines at the end")
