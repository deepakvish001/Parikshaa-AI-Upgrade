import string
import sys


def fail(message):
    print(message, file=sys.stderr)
    sys.exit(1)


data = sys.stdin.read().split()
if len(data) < 2:
    fail("missing alphabet or n")
alphabet = data[0]
if len(alphabet) != 26 or sorted(alphabet) != list(string.ascii_lowercase):
    fail(f"alphabet {alphabet!r} is not a permutation of the 26 lowercase letters")
n = int(data[1])
if not 1 <= n <= 20000:
    fail(f"n = {n} is outside 1..20000")
if len(data) != 2 + n:
    fail(f"expected {2 + n} tokens, got {len(data)}")
for i, w in enumerate(data[2:]):
    if not 1 <= len(w) <= 20 or any(c < "a" or c > "z" for c in w):
        fail(f"word {i + 1}: {w!r} is not 1..20 lowercase letters")
