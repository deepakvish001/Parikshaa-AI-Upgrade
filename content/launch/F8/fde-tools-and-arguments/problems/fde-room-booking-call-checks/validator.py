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
    need(set(c) == {"schema", "args"}, "schema and args")
    need(len(c["schema"]) <= 20 and len(c["args"]) <= 20, "too many fields")
    for r in c["schema"].values():
        need(r["type"] in ("string", "integer", "boolean") and set(r) <= {"type", "required", "allowed", "min", "max"}, "a rule")
        need(r["type"] == "integer" or not ("min" in r or "max" in r), "min and max are for integers")
        need(all(type(v) is {"string": str, "integer": int}.get(r["type"]) for v in r.get("allowed", [])), "allowed values of the field's type")

need(AT == len(DATA), "extra lines at the end")
