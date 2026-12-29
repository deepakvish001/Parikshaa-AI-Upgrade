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
    need(set(c) == {"parts", "trace"} and 1 <= len(c["parts"]) <= 12 and len(c["trace"]) <= 100, "parts and trace")
    need(len(set(c["parts"])) == len(c["parts"]), "different parts")
    for e in c["trace"]:
        need(e["from"] in ("model", "tool"), "from")
        if e["from"] == "tool":
            need(e["part"] in c["parts"] and e["did"] in ("search", "hold", "book", "cancel") and isinstance(e["ok"], bool), "a tool's result")
            need(e["ok"] or isinstance(e["error"], str), "an error")
            need(not e["ok"] or e["did"] not in ("hold", "book") or isinstance(e["ref"], str), "a reference")
            need(not e["ok"] or e["did"] != "hold" or isinstance(e["until"], str), "until")

need(AT == len(DATA), "extra lines at the end")
