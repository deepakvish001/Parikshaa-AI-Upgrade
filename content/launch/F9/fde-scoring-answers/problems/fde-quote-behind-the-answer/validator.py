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
t = ints(1, 1, 100)[0]
for _ in range(t):
    c = json.loads(line())
    need(set(c) == {"pages", "questions"}, "pages and questions")
    need(1 <= len(c["pages"]) <= 6 and all(isinstance(p, str) and len(p) <= 1200 for p in c["pages"]), "1 to 6 pages of at most 1200 characters")
    ids = [q["id"] for q in c["questions"]]
    need(len(ids) <= 20 and len(set(ids)) == len(ids) and all(type(i) is int for i in ids), "at most 20 different ids")
    for q in c["questions"]:
        k, r = q["key"], q["reply"]
        need(set(k) == {"answer", "pages"} and isinstance(k["answer"], str) and all(1 <= p <= len(c["pages"]) for p in k["pages"]), "key: answer and pages of this resume")
        need(set(r) == {"answer", "quote", "page"} and isinstance(r["answer"], str), "reply: answer, quote and page")
        need(r["quote"] is None or len(r["quote"]) <= 200, "a quote has at most 200 characters")
        need(r["page"] is None or 0 <= r["page"] <= 99, "page is null or 0 to 99")

need(AT == len(DATA), "extra lines at the end")
