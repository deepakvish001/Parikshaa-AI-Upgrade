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


def rule(s, d):
    need(d <= 6, "too deep")
    need(s.get("type") in ("text", "whole", "yesno", "list", "object"), "an unknown type")
    need(set(s) <= {"type", "optional", "nullable", "items", "fields"}, "an unknown word in the schema")
    if s["type"] == "list":
        rule(s["items"], d + 1)
    if s["type"] == "object":
        need(len(s["fields"]) <= 8 and not any("." in x or "[" in x or not x for x in s["fields"]), "fields")
        for f in s["fields"].values():
            rule(f, d + 1)


def value(v, d):
    need(d <= 6 and not isinstance(v, float), "too deep, or not a whole number")
    if isinstance(v, list):
        need(len(v) <= 20, "a long list")
        for x in v:
            value(x, d + 1)
    if isinstance(v, dict):
        need(len(v) <= 8, "too many names")
        for x in v.values():
            value(x, d + 1)


t = ints(1, 1, 200)[0]
for _ in range(t):
    c = json.loads(line())
    need(set(c) == {"schema", "answer"}, "schema and answer")
    rule(c["schema"], 0)
    value(c["answer"], 0)

need(AT == len(DATA), "extra lines at the end")
