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
KIND = {"name": str, "phone": str, "upi": str, "rate": int, "nights": bool, "skills": list}
def fields(r):
    for f, v in r.items():
        need(f in KIND and (v is None or type(v) is KIND[f]), "a field and its type")
        need(f != "rate" or v is None or 0 <= v <= 10**6, "rate out of range")
        need(f != "skills" or v is None or (len(set(v)) == len(v) and all(isinstance(s, str) for s in v)), "skills")
for _ in range(t):
    c = json.loads(line())
    need(set(c) == {"saved", "tonight"} and len(c["saved"]) <= 60 and len(c["tonight"]) <= 60, "saved and tonight")
    for r in c["saved"].values():
        fields(r)
    for r in c["tonight"]:
        fields({k: v for k, v in r.items() if k != "code"})
    need(len({r["code"] for r in c["tonight"]}) == len(c["tonight"]), "a code comes twice")

need(AT == len(DATA), "extra lines at the end")
