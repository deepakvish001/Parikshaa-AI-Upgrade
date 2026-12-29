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
    need(set(c) == {"fields", "services", "kinds", "allowed", "home"}, "the five parts")
    need(1 <= len(c["fields"]) <= 12 and len(set(c["fields"])) == len(c["fields"]), "1 to 12 different fields")
    need(all(k in c["allowed"] for k in c["kinds"].values()), "every kind has a rule")
    need(all("*" not in r or r == ["*"] for r in c["allowed"].values()), "* stands alone")
    need(len(c["services"]) <= 15 and len({s["name"] for s in c["services"]}) == len(c["services"]), "up to 15 services")
    for s in c["services"]:
        need(1 <= s["price"] <= 10000 and set(s) <= {"name", "price", "stores", "backups", "support"}, "a service's parts")
        for part in ("stores", "backups", "support"):
            need(not {"?", "*"} & set(s.get(part, [])), "country names only")

need(AT == len(DATA), "extra lines at the end")
