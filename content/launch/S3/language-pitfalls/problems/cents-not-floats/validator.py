import re
import sys


def fail(message):
    print(message, file=sys.stderr)
    sys.exit(1)


AMOUNT = re.compile(r"-?(0|[1-9][0-9]*)(\.[0-9]{1,2})?")


def paise(tok, where, limit):
    if not AMOUNT.fullmatch(tok):
        fail(f"{where}: {tok!r} is not an amount like 12, 12.5, 12.05 or -0.50")
    neg = tok.startswith("-")
    whole, _, frac = tok.lstrip("-").partition(".")
    v = int(whole) * 100 + int((frac + "00")[:2])
    if neg and v == 0:
        fail(f"{where}: {tok!r}: a minus sign only goes on a nonzero amount")
    if v > limit:
        fail(f"{where}: {tok!r} is outside the allowed range")
    return -v if neg else v


lines = sys.stdin.read().split("\n")
if lines and lines[-1] == "":
    lines.pop()
if not lines:
    fail("empty input")
head = lines[0].split()
if len(head) != 2 or not all(re.fullmatch(r"[1-9][0-9]*", s) for s in head):
    fail("line 1: expected 2 positive integers n and q")
n, q = int(head[0]), int(head[1])
if not 1 <= n <= 100000:
    fail(f"n = {n} is outside 1..100000")
if not 1 <= q <= 100000:
    fail(f"q = {q} is outside 1..100000")
if len(lines) != 1 + n + q:
    fail(f"expected {1 + n + q} lines, got {len(lines)}")
total = 0
for i in range(1, n + 1):
    v = lines[i].split()
    if len(v) != 1:
        fail(f"line {i + 1}: expected 1 amount, got {len(v)} tokens")
    total += abs(paise(v[0], f"line {i + 1}", 10**14))
if total > 10**17:
    fail(f"the sum of |amounts| is {total} paise, over 10^15 rupees")
for i in range(n + 1, n + q + 1):
    v = lines[i].split()
    if not v:
        fail(f"line {i + 1}: empty question")
    if v[0] == "1":
        if len(v) != 3 or not all(re.fullmatch(r"[1-9][0-9]*", s) for s in v[1:]):
            fail(f"line {i + 1}: a type 1 question is 1 l r")
        l, r = int(v[1]), int(v[2])
        if not 1 <= l <= r <= n:
            fail(f"line {i + 1}: need 1 <= l <= r <= n, got l = {l}, r = {r}")
    elif v[0] == "2":
        if len(v) != 2:
            fail(f"line {i + 1}: a type 2 question is 2 x, got {len(v)} tokens")
        paise(v[1], f"line {i + 1}", 10**17)
    else:
        fail(f"line {i + 1}: question type {v[0]!r} is not 1 or 2")
