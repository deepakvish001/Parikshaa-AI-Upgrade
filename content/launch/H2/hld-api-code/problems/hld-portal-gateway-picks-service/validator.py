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


q = ints(1, 2, 2000)[0]
verbs = {"GET", "POST", "PUT", "PATCH", "DELETE"}
seen, routes, asks = set(), 0, 0


def check_path(p):
    need(p.startswith("/") and len(p) <= 120, "a path starts with / and has at most 120 characters")
    head = p.split("?")[0]
    need("//" not in head and len([x for x in head.split("/") if x]) <= 12, "a double slash, or too many parts")
    return head.rstrip("/")


for _ in range(q):
    w = line().split(" ")
    if w[0] == "route":
        need(len(w) == 4 and asks == 0 and "?" not in w[1] and w[3].isalnum(), "route, a prefix, methods and a service, before all asks")
        routes += 1
        head = check_path(w[1])
        for m in w[2].split(","):
            need(m in verbs and (head, m) not in seen, "an unknown method, or one listed twice for a prefix")
            seen.add((head, m))
    else:
        need(len(w) == 3 and w[0] == "ask" and w[1] in verbs, "ask, a method and a path")
        asks += 1
        check_path(w[2])
need(routes >= 1 and asks >= 1, "at least one route and one ask")

need(AT == len(DATA), "extra lines at the end")
