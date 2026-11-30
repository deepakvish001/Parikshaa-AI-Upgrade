import re
import sys


def fail(message):
    print(message, file=sys.stderr)
    sys.exit(1)


INT = re.compile(r"-?[1-9]\d*|0")
POS = re.compile(r"[1-9]\d*")
text = sys.stdin.read()
bad = set(text) - set("0123456789- \n")
if bad:
    fail(f"unexpected characters {sorted(bad)!r}: only digits, '-', spaces and line breaks")
lines = text.split("\n")
if not POS.fullmatch(lines[0]) or int(lines[0]) > 200000:
    fail(f"line 1 must be n alone, 1..200000; got {lines[0]!r}")
n = int(lines[0])
tokens = text.split()[1:]
if len(tokens) != n:
    fail(f"expected {n} numbers after n, got {len(tokens)}")
for i, t in enumerate(tokens):
    if not INT.fullmatch(t) or abs(int(t)) > 10**9:
        fail(f"number {i + 1}: {t!r} is not an integer from -10^9 to 10^9")
