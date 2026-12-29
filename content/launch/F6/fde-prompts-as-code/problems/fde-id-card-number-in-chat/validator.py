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
import re
t = ints(1, 1, 200)[0]
for _ in range(t):
    c = json.loads(line())
    need(set(c) == {"may_go", "steps"} and 1 <= len(c["steps"]) <= 40, "may_go and 1 to 40 steps")
    for s in c["steps"]:
        need((s[0] == "prompt" and len(s) == 3) or (s[0] == "answer" and len(s) == 2), "an unknown step")
        need(len(s[-1]) <= 500, "a text is too long")
        if s[0] == "prompt":
            need("[" not in s[2] + "".join(k + str(v) for k, v in s[1].items()), "no [ in a message or a booking")
            for v in s[1].values():
                need(v is None or type(v) in (int, str), "a value is a text, a whole number or null")
        else:
            need(re.fullmatch(r"(?:[^\[]|\[(?:card|id|phone) [1-9][0-9]*\])*", s[1]) is not None, "a [ begins a stand-in")

need(AT == len(DATA), "extra lines at the end")
