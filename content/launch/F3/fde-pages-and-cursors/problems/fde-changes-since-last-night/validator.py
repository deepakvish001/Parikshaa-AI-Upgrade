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
for _ in range(t):
    c = json.loads(line())
    need(set(c) == {"mark", "size", "objects"} and set(c["mark"]) == {"time", "nos"}, "mark, size and objects")
    need(1 <= c["size"] <= 20 and len(c["objects"]) <= 300, "size or objects out of range")
    nos, times = [o["no"] for o in c["objects"]], [o["updated_at"] for o in c["objects"]]
    need(len(nos) == len(set(nos)), "each object once")
    need(all(re.fullmatch(r"\d{4}-\d\d-\d\dT\d\d:\d\d:\d\dZ", x) for x in times + [c["mark"]["time"]]), "a time")
    need(all(times.count(x) <= 50 for x in set(times)), "at most 50 objects at one time")
    old = c["mark"]["nos"]
    need(len(old) <= 50 and len(set(old)) == len(old), "nos of the mark")
    at = dict(zip(nos, times))
    need(all(at.get(no, "") >= c["mark"]["time"] for no in old), "an object of the mark is at its time or later")

need(AT == len(DATA), "extra lines at the end")
