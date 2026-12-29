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
    need(set(c) == {"day", "pages"} and len(c["day"]) == 10, "day and pages")
    need("first" in c["pages"] and len(c["pages"]) <= 40, "1 to 40 pages")
    kinds = {}
    for answers in c["pages"].values():
        need(1 <= len(answers) <= 8, "1 to 8 answers")
        for a in answers:
            need(1 <= a.get("retry_after", 1) <= 600, "retry_after")
            if a["status"] == 200:
                need(len(a["items"]) <= 50 and (a["next"] is None or a["next"] in c["pages"]), "items or next")
                for x in a["items"]:
                    need(1 <= x["version"] <= 1000 and (x["test_by"] is None or len(x["test_by"]) == 10), "an item")
                    need(kinds.setdefault((x["id"], x["version"]), x) == x, "one version with two contents")

need(AT == len(DATA), "extra lines at the end")
