import sys


def fail(message):
    print(message, file=sys.stderr)
    sys.exit(1)


text = sys.stdin.read()
if any(ch not in "0123456789 \n" for ch in text):
    fail("only digits, spaces and newlines are allowed")
if not text.endswith("\n"):
    fail("the input must end with a newline")
tokens = text.split()
if len(tokens) != 4:
    fail(f"expected exactly 4 numbers, got {len(tokens)}")
for t in tokens:
    if len(t) > 1 and t[0] == "0":
        fail(f"leading zero in {t!r}")
    if not 0 <= int(t) <= 10 ** 6:
        fail(f"reading {t} is outside 0..10^6")
