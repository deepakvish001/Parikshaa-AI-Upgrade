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


q = ints(1, 1, 2000)[0]
for _ in range(q):
    words = line().split()
    need(words and words[0] in ("issue", "renew"), "unknown call")
    order = ["member", "book", "days"]
    seen = []
    named = False
    for w in words[1:]:
        if "=" in w:
            key, value = w.split("=", 1)
            named = True
        else:
            need(not named and len(seen) < 3, "positional after named")
            key, value = order[len(seen)], w
        need(key in order and key not in seen, "bad argument name")
        need(value != "" and len(value) <= 12, "bad value")
        seen.append(key)
    need("member" in seen and "book" in seen, "missing argument")
    need(words[0] == "renew" or "days" not in seen, "issue has no days")

need(AT == len(DATA), "extra lines at the end")
