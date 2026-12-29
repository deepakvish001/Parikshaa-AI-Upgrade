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
KEYS = {"add": {"file", "readers", "parts"}, "delete": {"file"}, "edit": {"file", "part", "text"}, "cut": {"file", "part"}, "share": {"file", "with"}, "unshare": {"file", "with"}, "join": {"group", "who"}, "leave": {"group", "who"}}
t = ints(1, 1, 200)[0]
for _ in range(t):
    c = json.loads(line())
    need(set(c) == {"person", "then", "log", "sources"} and set(c["then"]) == {"groups", "files"}, "person, then, log and sources")
    files, groups, who = c["then"]["files"], c["then"]["groups"], c["person"]
    need(len(files) <= 30 and len(c["log"]) <= 200 and len(c["sources"]) <= 10, "a size out of range")
    need(all(set(f["parts"]) <= set("123456789") for f in files.values()), "parts are 1 to 9")
    for e in c["log"]:
        need(set(e) == KEYS.get(e.get("do"), set()) | {"do"}, "a line of the log")
        need(e.get("part", "1") in set("123456789") and set(e.get("parts", {})) <= set("123456789"), "parts are 1 to 9")
    for i, p in c["sources"]:
        need(p in files[i]["parts"] and any(r == who or who in groups.get(r, []) for r in files[i]["readers"]), "a source that the person could open")

need(AT == len(DATA), "extra lines at the end")
