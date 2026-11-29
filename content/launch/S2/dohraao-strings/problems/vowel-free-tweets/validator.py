import sys


def fail(message):
    print(message, file=sys.stderr)
    sys.exit(1)


data = sys.stdin.read()
if not data.endswith("\n"):
    fail("the input must end with a newline")
lines = data[:-1].split("\n")
if len(lines) != 1:
    fail(f"expected exactly 1 line, got {len(lines)}")
tweet = lines[0]
if not 1 <= len(tweet) <= 200000:
    fail(f"length {len(tweet)} is outside 1..200000")
if any(not 32 <= ord(c) <= 126 for c in tweet):
    fail("only printable ASCII characters are allowed")
for c in (tweet[0], tweet[-1]):
    if c == " " or c in "aeiouAEIOU":
        fail("the tweet must start and end with a character that is not a space and not a vowel")
