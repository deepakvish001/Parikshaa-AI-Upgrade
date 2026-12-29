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


def raw():
    global AT
    need(AT < len(DATA), "a line is missing")
    AT += 1
    return DATA[AT - 1]


t = ints(1, 1, 200)[0]
for _ in range(t):
    c = json.loads(raw())
    text = c["text"]
    need(set(c) == {"text"} and len(text) <= 5000, "text")
    need("\r" not in text.replace("\r\n", ""), "a lone \\r")
    fresh, width, i = True, 1, 0
    while i < len(text):
        if fresh and text[i] == '"':
            i += 1
            while i < len(text) and (text[i] != '"' or text[i + 1:i + 2] == '"'):
                i += 2 if text[i] == '"' else 1
            if i >= len(text):
                width = 2
                break
            need(i + 1 == len(text) or text[i + 1] in ",\r\n", "something behind a closing quote")
            fresh = False
        elif text[i] == ",":
            fresh, width = True, width + 1
        elif text[i] == "\n":
            need(width > 1 or fresh, "a record of one cell")
            fresh, width = True, 1
        elif text[i] != "\r":
            fresh = False
        i += 1
    need(width > 1 or fresh, "a record of one cell")

need(AT == len(DATA), "extra lines at the end")
