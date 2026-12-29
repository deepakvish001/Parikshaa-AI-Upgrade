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
import re
t = ints(1, 1, 200)[0]
for _ in range(t):
    r = json.loads(line())
    v = r.get("version", "1")
    need(isinstance(v, str) and re.fullmatch(r"[0-9]+(\.[0-9]+)?", v), "version")
    m = v.split(".")[0]
    if m == "1":
        need(isinstance(r["wagon"], str) and r["state"] in ("A", "M", "H"), "wagon and state")
        need(r.get("km_left") is None or type(r["km_left"]) is int and 0 <= r["km_left"] <= 4000, "km_left")
        need(r.get("eta") is None or re.fullmatch(r"([01][0-9]|2[0-3]):[0-5][0-9]", r["eta"]), "eta")
        need(r.get("seal") in (None, "OK", "CUT"), "seal")
    if m == "2":
        need(isinstance(r["wagon"]["no"], str) and r["status"] in ("ARRIVED", "MOVING", "HELD"), "wagon and status")
        need(r.get("left_m") is None or type(r["left_m"]) is int and 0 <= r["left_m"] <= 4000000, "left_m")
        need(r.get("eta_min") is None or type(r["eta_min"]) is int and 0 <= r["eta_min"] <= 1439, "eta_min")
        need(len(r.get("seals") or []) <= 10 and all(type(s["intact"]) is bool for s in r.get("seals") or []), "seals")

need(AT == len(DATA), "extra lines at the end")
