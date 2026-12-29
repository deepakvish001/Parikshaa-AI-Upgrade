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
clock = re.compile(r"([01][0-9]|2[0-3]):[0-5][0-9]")
for _ in range(t):
    c = json.loads(line())
    need(set(c) == {"goal", "question", "trace", "now", "room"}, "goal, question, trace, now and room")
    need(0 <= c["room"] <= 2000 and len(c["trace"]) <= 100 and clock.fullmatch(c["now"]), "room, trace or now out of range")
    texts = [c["goal"], c["question"]]
    for e in c["trace"]:
        need(set(e) == ({"tool", "ok", "say", "until"} if e["ok"] else {"tool", "ok", "why"}), "wrong fields in a call")
        texts += [e["tool"], e["say"] if e["ok"] else e["why"]]
        need(not e["ok"] or e["until"] is None or clock.fullmatch(e["until"]), "until is HH:MM or null")
    need(all(1 <= len(x) <= 60 for x in texts), "every text has 1 to 60 characters")

need(AT == len(DATA), "extra lines at the end")
