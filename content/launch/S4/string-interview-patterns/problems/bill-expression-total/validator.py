import re
import sys


def fail(message):
    print(message, file=sys.stderr)
    sys.exit(1)


text = sys.stdin.read()
if not text.endswith("\n"):
    fail("input must end with a newline")
lines = text[:-1].split("\n")
if not re.fullmatch(r"[1-9][0-9]*", lines[0]):
    fail("first line must be t")
t = int(lines[0])
if not 1 <= t <= 10000:
    fail(f"t = {t} is outside 1..10000")
if len(lines) != t + 1:
    fail(f"expected {t} bill lines, got {len(lines) - 1}")
total_chars = 0
TOK = re.compile(r" *(0|[1-9][0-9]*)( *[-+*] *(0|[1-9][0-9]*))* *")
for i in range(1, t + 1):
    s = lines[i]
    total_chars += len(s)
    if not 1 <= len(s) <= 600000:
        fail(f"line {i} has length {len(s)}")
    if not TOK.fullmatch(s):
        fail(f"line {i} is not numbers joined by + - * with optional spaces: {s[:40]!r}")
    toks = re.findall(r"[0-9]+|[-+*]", s)
    nums = [int(x) for x in toks[0::2]]
    ops = toks[1::2]
    used = 0
    prod = 1
    for j, x in enumerate(nums):
        if x > 10**9:
            fail(f"line {i}: number {x} > 10^9")
        if j > 0 and ops[j - 1] != "*":
            prod = 1
        if x:
            prod *= x
            if prod > 10**18:
                fail(f"line {i}: a term's product of nonzero numbers passes 10^18")
    # values of all terms without signs
    term = None
    for j, x in enumerate(nums):
        if j == 0 or ops[j - 1] != "*":
            if term is not None:
                used += term
            term = x
        else:
            term *= x
    used += term
    if used > 4 * 10**18:
        fail(f"line {i}: the terms add up to {used} > 4 * 10^18 without signs")
if total_chars > 600000:
    fail(f"all lines together have {total_chars} characters > 600000")
