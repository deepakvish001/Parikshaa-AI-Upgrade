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
    need(set(c) == {"base", "customers"} and 1 <= len(c["base"]) <= 10 and 1 <= len(c["customers"]) <= 6, "base and customers")
    for r in c["base"].values():
        need(set(r) == {"level", "locked", "words"} and r["level"] in ("off", "warn", "stop") and isinstance(r["locked"], bool), "a base rule")
        need(len(r["words"]) <= 20 and len(set(r["words"])) == len(r["words"]), "words stand once")
    for layers in c["customers"]:
        need(len(layers) <= 5, "at most 5 layers")
        for l in layers:
            for wish in l["rules"].values():
                need(set(wish) <= {"level", "drop", "add"} and wish.get("level") in (None, "off", "warn", "stop"), "a wish")
                need(all(len(set(wish.get(k, []))) == len(wish.get(k, [])) for k in ("drop", "add")), "a wish names a word once")

need(AT == len(DATA), "extra lines at the end")
