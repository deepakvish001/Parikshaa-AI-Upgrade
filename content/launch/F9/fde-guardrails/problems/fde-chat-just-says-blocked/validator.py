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
    need(set(c) == {"results", "texts", "lang", "ref"}, "results, texts, lang and ref")
    need(len(c["results"]) <= 12 and 2 <= len(c["texts"]) <= 12, "at most 12 results and 12 texts")
    need({"other", "busy"} <= set(c["texts"]), "other and busy are there")
    for e in c["texts"].values():
        need(1 <= e["rank"] <= 99 and e["say"].get("en"), "a rank from 1 to 99 and an English text")
    for r in c["results"]:
        need(set(r) == {"check", "verdict", "note"} and r["verdict"] in ("pass", "stop", "error"), "check, verdict, note")

need(AT == len(DATA), "extra lines at the end")
