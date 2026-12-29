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
    need(set(c) == {"clients", "life", "needs", "opens", "mixed", "events"}, "the six parts of a case")
    ids = [x["id"] for x in c["clients"]]
    need(1 <= len(ids) <= 20 and len(set(ids)) == len(ids), "1 to 20 clients, each with its own ID")
    need(all(set(x) == {"id", "name"} and x["id"] and x["name"] for x in c["clients"]), "id and name")
    need(1 <= c["life"] <= 7200 and 1 <= len(c["events"]) <= 120, "life or events")
    need(set(c["mixed"]) <= set(c["needs"]) and set(c["opens"]) <= set(ids), "mixed or opens")
    last = 0
    for e in c["events"]:
        need(last <= e["at"] <= 100000 and 0 <= e["client"] < len(ids), "at or client")
        last = e["at"]
        need(e["do"] in ("fetch", "leave", "drop", "gone", "lock"), "do")
        need((e["do"] == "fetch") == ("path" in e and "scope" in e), "scope and path belong to a fetch")

need(AT == len(DATA), "extra lines at the end")
