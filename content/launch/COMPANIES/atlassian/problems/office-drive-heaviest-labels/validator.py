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


def number(text, lo, hi):
    need(text.isdigit() and str(int(text)) == text, f"{text!r} is not a plain integer")
    need(lo <= int(text) <= hi, f"{text} is out of range")
    return int(text)


head = line().split(" ")
need(len(head) == 2, "expected n and k")
n = number(head[0], 1, 30000)
number(head[1], 1, 1000)
for _ in range(n):
    part = line().split(" ")
    need(len(part) == 2, "a file has a size and a label")
    number(part[0], 0, 10**9)
    names = part[1].split("/")
    need(1 <= len(names) <= 3, "a label has 1 to 3 parts")
    need(all(1 <= len(x) <= 6 and x.isascii() and x.isalpha() and x.islower() for x in names), "bad label")

need(AT == len(DATA), "extra lines at the end")
