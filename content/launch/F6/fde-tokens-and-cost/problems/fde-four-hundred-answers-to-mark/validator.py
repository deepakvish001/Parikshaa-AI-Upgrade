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
    need(set(c) == {"answers", "head", "max_input", "each_out", "max_output"}, "the five names of a case")
    need(0 <= c["head"] < c["max_input"] <= 10 ** 6, "head or max_input out of range")
    need(1 <= c["each_out"] <= c["max_output"] <= 10 ** 5, "each_out or max_output out of range")
    need(len(c["answers"]) <= 1000, "at most 1000 answers")
    need(len({a[0] for a in c["answers"]}) == len(c["answers"]), "ids differ")
    for _, k in c["answers"]:
        need(0 <= k <= 10 ** 6, "tokens out of range")

need(AT == len(DATA), "extra lines at the end")
