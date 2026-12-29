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
    need(set(c) == {"columns", "versions", "running", "plan"}, "columns, versions, running and plan")
    need(1 <= len(c["columns"]) <= 8 and all(type(x) is bool for x in c["columns"].values()), "columns")
    need(1 <= len(c["versions"]) <= 8 and len(c["plan"]) <= 40, "versions or plan")
    there, on = set(c["columns"]), set(c["running"])
    need(len(on) == len(c["running"]) and on <= set(c["versions"]), "running")
    for v in c["versions"].values():
        need(set(v) == {"reads", "writes"}, "a version")
    for v in on:
        need(set(c["versions"][v]["writes"]) == there and set(c["versions"][v]["reads"]) <= there, "today all is well")
    for s in c["plan"]:
        do = s["do"]
        if do in ("start", "stop"):
            need(set(s) == {"do", "version"} and s["version"] in c["versions"] and (s["version"] in on) == (do == "stop"), "start or stop")
            on ^= {s["version"]}
        elif do == "fill":
            need(set(s) == {"do", "column", "from"} and s["column"] in there and s["from"] in there and s["column"] != s["from"], "fill")
        else:
            need(do in ("add", "require", "free", "drop") and set(s) == {"do", "column"} and (s["column"] in there) == (do != "add"), "a column step")
            if do in ("add", "drop"):
                there ^= {s["column"]}

need(AT == len(DATA), "extra lines at the end")
