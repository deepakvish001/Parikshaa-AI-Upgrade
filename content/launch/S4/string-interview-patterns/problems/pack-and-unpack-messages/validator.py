import sys


def fail(message):
    print(message, file=sys.stderr)
    sys.exit(1)


raw = sys.stdin.buffer.read()
if len(raw) > 400000:
    fail(f"input has {len(raw)} characters, more than 400000")
try:
    text = raw.decode("ascii")
except UnicodeDecodeError:
    fail("input is not ASCII")
if not text.endswith("\n"):
    fail("input must end with a newline")
lines = text[:-1].split("\n")
if not lines[0].isdigit() or lines[0] != str(int(lines[0])):
    fail("first line must be q")
q = int(lines[0])
if not 1 <= q <= 100000:
    fail(f"q = {q} is outside 1..100000")
if len(lines) != q + 1:
    fail(f"expected {q} query lines, got {len(lines) - 1}")


def is_word(w):
    return len(w) >= 1 and all(33 <= ord(c) <= 126 for c in w)


def is_count(t):
    return t.isdigit() and t == str(int(t)) and int(t) >= 1


for n, line in enumerate(lines[1:], 1):
    parts = line.split(" ")
    if parts[0] == "ENCODE":
        if len(parts) < 3 or not is_count(parts[1]):
            fail(f"line {n}: ENCODE needs k >= 1 and the words")
        k = int(parts[1])
        if len(parts) != 2 + k:
            fail(f"line {n}: ENCODE says {k} words, has {len(parts) - 2}")
        for w in parts[2:]:
            if not is_word(w):
                fail(f"line {n}: bad word {w!r}")
    elif parts[0] == "DECODE":
        if len(parts) != 2 or not is_word(parts[1]):
            fail(f"line {n}: DECODE needs exactly 1 packed string")
        s = parts[1]
        i = 0
        while i < len(s):
            j = s.find("#", i)
            if j < 0 or not is_count(s[i:j]):
                fail(f"line {n}: bad length at index {i}")
            length = int(s[i:j])
            if j + 1 + length > len(s):
                fail(f"line {n}: word at index {j + 1} runs past the end")
            i = j + 1 + length
    else:
        fail(f"line {n}: unknown query {parts[0]!r}")
