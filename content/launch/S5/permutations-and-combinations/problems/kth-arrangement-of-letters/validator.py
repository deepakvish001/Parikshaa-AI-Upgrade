import re
import sys
from math import factorial


def fail(message):
    print(message, file=sys.stderr)
    sys.exit(1)


lines = sys.stdin.read().split("\n")
if lines and lines[-1] == "":
    lines.pop()
if not lines or not re.fullmatch(r"[1-9][0-9]*", lines[0]):
    fail("line 1: expected t")
t = int(lines[0])
if not 1 <= t <= 10000:
    fail(f"t = {t} is outside 1..10000")
if len(lines) != t + 1:
    fail(f"expected {t + 1} lines, got {len(lines)}")
for q in range(t):
    parts = lines[1 + q].split(" ")
    if len(parts) != 2:
        fail(f"query {q + 1}: expected a word and k")
    s, k = parts
    if not re.fullmatch(r"[a-z]{1,20}", s) or len(set(s)) != len(s):
        fail(f"query {q + 1}: the word must be 1 to 20 different lowercase letters")
    if not re.fullmatch(r"[1-9][0-9]*", k):
        fail(f"query {q + 1}: bad k")
    if not 1 <= int(k) <= factorial(len(s)):
        fail(f"query {q + 1}: k = {k} is outside 1..{len(s)}!")
