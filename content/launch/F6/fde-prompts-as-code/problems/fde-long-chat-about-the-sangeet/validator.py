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
    need(set(c) == {"system", "turns", "limit"} and 1 <= c["limit"] <= 10000 and len(c["system"]) <= 400, "system, turns and limit")
    need(1 <= len(c["turns"]) <= 101 and len(c["turns"]) % 2 == 1, "an odd number of turns")
    for i, x in enumerate(c["turns"]):
        need(set(x) == {"role", "content", "facts"} and x["role"] == ("assistant" if i % 2 else "user"), "roles turn by turn")
        need(len(x["content"]) <= 400 and len(x["facts"]) <= 5, "a turn is too long")
        for k, v in x["facts"].items():
            need(isinstance(v, str) and 1 <= len(k) <= 20 and 1 <= len(v) <= 60, "a bad fact")

need(AT == len(DATA), "extra lines at the end")
