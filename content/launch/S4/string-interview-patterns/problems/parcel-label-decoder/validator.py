import sys


def fail(message):
    print(message, file=sys.stderr)
    sys.exit(1)


text = sys.stdin.read()
if not text.endswith("\n") or text.count("\n") != 1:
    fail("the input must be exactly 1 line ending with a newline")
s = text[:-1]
n = len(s)
if not 2 <= n <= 300000:
    fail(f"length {n} is outside 2..300000")
for idx, ch in enumerate(s):
    if not 33 <= ord(ch) <= 126:
        fail(f"character {idx + 1} has code {ord(ch)}, outside 33..126")
i, k = 0, 0
while i < n:
    j = i
    while j < n and s[j].isdigit():
        j += 1
    if j == i:
        fail(f"piece {k + 1} at index {i}: no length digits")
    digits = s[i:j]
    if len(digits) > 1 and digits[0] == "0":
        fail(f"piece {k + 1}: length {digits} has a leading zero")
    if j >= n or s[j] != "#":
        fail(f"piece {k + 1}: no '#' after the length")
    length = int(digits)
    if j + 1 + length > n:
        fail(f"piece {k + 1}: length {length} runs past the end")
    i = j + 1 + length
    k += 1
if k < 1:
    fail("no word")
