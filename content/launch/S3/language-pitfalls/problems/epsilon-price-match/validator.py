import re
import sys


def fail(message):
    print(message, file=sys.stderr)
    sys.exit(1)


PRICE = re.compile(r"(0|[1-9]\d{0,4})(\.\d{1,2})?")


def paise(s):
    whole, _, frac = s.partition(".")
    return int(whole) * 100 + (int((frac + "0")[:2]) if frac else 0)


lines = sys.stdin.read().split("\n")
if lines and lines[-1] == "":
    lines.pop()
if len(lines) != 2:
    fail(f"expected 2 lines, got {len(lines)}")
head = lines[0].split(" ")
if len(head) != 2 or not re.fullmatch(r"[1-9]\d*", head[0]):
    fail(f"line 1 must be 'n T', got {lines[0]!r}")
n = int(head[0])
if not 2 <= n <= 100000:
    fail(f"n = {n} is outside 2..100000")
if not PRICE.fullmatch(head[1]) or not 1 <= paise(head[1]) <= 2000000:
    fail(f"T = {head[1]!r} is not a price from 0.01 to 20000")
a = lines[1].split(" ")
if len(a) != n:
    fail(f"expected {n} prices, got {len(a)}")
for i, s in enumerate(a):
    if not PRICE.fullmatch(s) or not 1 <= paise(s) <= 999999:
        fail(f"price {i + 1} = {s!r} is not a price from 0.01 to 9999.99")
