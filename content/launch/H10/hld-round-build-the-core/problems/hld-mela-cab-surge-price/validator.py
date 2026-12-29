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
q = ints(1, 2, 3000)[0]
s = json.loads(line())
need(set(s) == {"window", "hold", "step", "cap", "near"}, "the five settings")
for key, lo, hi in (("window", 1, 3600), ("hold", 1, 3600), ("step", 1, 400), ("cap", 100, 500)):
    need(type(s[key]) is int and lo <= s[key] <= hi, key)
near = s["near"]
need(1 <= len(near) <= 20, "areas")
for a, others in near.items():
    need(a.isalnum() and len(set(others)) == len(others) and a not in others, "neighbours")
    need(all(b in near and a in near[b] for b in others), "near goes both ways")
last = 0
for _ in range(q - 1):
    w = line().split(" ")
    need(len(w) == {"ping": 5, "ask": 4, "tick": 2}.get(w[0], 0) and w[1].isdigit(), "ping, ask or tick")
    need(last <= int(w[1]) <= 10**6, "the time goes back or is too large")
    last = int(w[1])
    if w[0] == "ping":
        need(w[2].isdigit() and int(w[2]) <= last and w[3].isalnum() and (w[4] == "-" or w[4] in near), "a ping")
    if w[0] == "ask":
        need(w[2] in near and w[3].isalnum(), "an ask")

need(AT == len(DATA), "extra lines at the end")
