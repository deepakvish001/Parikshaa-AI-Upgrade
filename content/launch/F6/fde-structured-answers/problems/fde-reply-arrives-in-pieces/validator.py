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
    need(set(c) == {"lines", "lost", "cuts"} and len(c["lines"]) <= 60 and len(c["cuts"]) <= 80, "lines, lost and cuts")
    ended, size = set(), 0
    for x in c["lines"]:
        size += len((("" if x is None else json.dumps(x, ensure_ascii=False)) + "\n").encode("utf-8"))
        if x is None:
            continue
        need(set(x) in ({"part", "text"}, {"part", "end"}) and x.get("end", True) is True, "part with text or with end")
        need(len(x.get("text", "")) <= 60 and x["part"] not in ended, "a part writes nothing after its end")
        if "end" in x:
            ended.add(x["part"])
    size -= c["lost"]
    need(c["lost"] >= 0 and size >= 0, "lost is at most the number of bytes")
    need(all(a <= b for a, b in zip([0] + c["cuts"], c["cuts"] + [size])), "cuts grow and stay inside")

need(AT == len(DATA), "extra lines at the end")
