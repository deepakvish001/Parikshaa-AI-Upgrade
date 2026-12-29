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
    need(set(c) == {"url", "headers"}, "url and headers")
    url, headers = c["url"], c["headers"]
    need(isinstance(url, str) and url.startswith("https://") and len(url) <= 2000 and "#" not in url and " " not in url, "url")
    need(isinstance(headers, dict) and len(headers) <= 10, "0 to 10 headers")
    need(len({h.lower() for h in headers}) == len(headers), "a header twice")
    if "?" in url:
        pieces = url.split("?", 1)[1].split("&")
        need(all(pieces), "an empty field")
        need(sum(p.split("=")[0].lower() == "api_key" for p in pieces) <= 1, "the key twice")
        need(not any(p.lower() == "api_key" for p in pieces), "api_key without =")

need(AT == len(DATA), "extra lines at the end")
