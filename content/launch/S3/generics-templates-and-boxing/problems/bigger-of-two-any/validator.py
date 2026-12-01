import re
import sys


def fail(message):
    print(message, file=sys.stderr)
    sys.exit(1)


NUM = re.compile(r"-?(0|[1-9][0-9]*)")
WORD = re.compile(r"[a-z]{1,20}")
data = sys.stdin.read().split()
if not data:
    fail("missing t")
t = int(data[0])
if not 1 <= t <= 10 ** 4:
    fail(f"t = {t} is outside 1..10^4")
if len(data) != 1 + 3 * t:
    fail(f"expected {1 + 3 * t} tokens, got {len(data)}")
for i in range(t):
    kind, x, y = data[1 + 3 * i: 4 + 3 * i]
    if kind == "num":
        for v in (x, y):
            if not NUM.fullmatch(v) or v == "-0":
                fail(f"chit {i + 1}: {v!r} is not a plain integer")
            if abs(int(v)) > 10 ** 18:
                fail(f"chit {i + 1}: {v} is outside -10^18..10^18")
    elif kind == "word":
        for v in (x, y):
            if not WORD.fullmatch(v):
                fail(f"chit {i + 1}: {v!r} is not 1 to 20 lowercase letters")
    else:
        fail(f"chit {i + 1}: kind {kind!r} is not num or word")
