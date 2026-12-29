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
    need(set(c) == {"parts", "words", "ink", "changes"}, "parts, words, ink and changes")
    need(1 <= len(c["parts"]) <= 30 and 1 <= len(c["words"]) <= 8 and len(c["changes"]) <= 12, "too many or too few parts, words or changes")
    need(not set(c["parts"]) & set(c["words"]), "a part has the name of a word")
    known, left = set(c["words"]), dict(c["parts"])
    for p in left.values():
        need(set(p) == {"kind", "of", "ink"} and p["kind"] in ("initials", "line", "caps", "plate") and 1 <= len(p["of"]) <= 4, "a bad part")
        need(type(p["ink"]) is bool, "ink is true or false")
    while left:
        ready = [name for name, p in left.items() if all(s in known for s in p["of"])]
        need(ready != [], "a part made from itself or from something unknown")
        known |= set(ready)
        for name in ready:
            del left[name]
    for x in c["changes"]:
        need(x != {} and set(x) <= {"words", "ink"} and set(x.get("words", {})) <= set(c["words"]), "a bad change")

need(AT == len(DATA), "extra lines at the end")
