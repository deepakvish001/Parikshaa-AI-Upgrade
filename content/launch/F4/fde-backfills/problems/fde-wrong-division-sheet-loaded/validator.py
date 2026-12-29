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
    need(set(c) == {"log", "bad"} and len(c["log"]) <= 100, "log and bad, at most 100 entries")
    need(1 <= len(c["bad"]) <= 4 and len(set(c["bad"])) == len(c["bad"]), "1 to 4 different bad batches")
    state = {}
    for w in c["log"]:
        need(set(w) == {"batch", "meter", "day", "old", "new"}, "a bad entry")
        need(all(v is None or 0 <= v <= 999999 for v in (w["old"], w["new"])), "a reading is out of range")
        need(w["old"] is not None or w["new"] is not None, "a write that does nothing to no row")
        key = (w["meter"], w["day"])
        need(state.get(key, w["old"]) == w["old"], "old is not what the write before it left")
        state[key] = w["new"]

need(AT == len(DATA), "extra lines at the end")
