import sys


def fail(message):
    print(message, file=sys.stderr)
    sys.exit(1)


text = sys.stdin.read()
if not text.endswith("\n"):
    fail("input must end with a new line")
lines = text[:-1].split("\n")
if not lines[0].isdigit():
    fail("line 1 must be one integer t")
t = int(lines[0])
if not 1 <= t <= 10000:
    fail(f"t = {t} is outside 1..10000")
if len(lines) != t + 1:
    fail(f"expected {t + 1} lines, got {len(lines)}")
total = 0
for q in range(1, t + 1):
    parts = lines[q].split(" ")
    if len(parts) != 2:
        fail(f"line {q + 1}: expected 'w k' with one space")
    w, k = parts
    if not 1 <= len(w) <= 10 or not all("a" <= ch <= "z" for ch in w):
        fail(f"line {q + 1}: w must be 1..10 small letters")
    if not k.isdigit() or k[0] == "0":
        fail(f"line {q + 1}: k must be a positive integer")
    k = int(k)
    if not 1 <= k <= 100000:
        fail(f"line {q + 1}: k = {k} is outside 1..100000")
    total += k * (len(w) + 1)
if total > 800000:
    fail(f"total output size {total} is more than 800000")
