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
    need(set(c) == {"per_minute", "jobs"} and 1 <= c["per_minute"] <= 1000 and len(c["jobs"]) <= 60, "per_minute or number of jobs out of range")
    for j in c["jobs"]:
        need(j["kind"] in ("status", "text", "voice"), "an unknown kind")
        need(set(j) == {"status": {"kind"}, "text": {"kind", "text"}, "voice": {"kind", "seconds"}}[j["kind"]], "wrong fields")
        need(1 <= len(j.get("text", "x")) <= 1000 and 1 <= j.get("seconds", 1) <= 600, "a text or a call out of range")
        need(all(ord(ch) <= 0xFFFF for ch in j.get("text", "")), "no characters beyond the first 65536")

need(AT == len(DATA), "extra lines at the end")
