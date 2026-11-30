import re
import sys


def fail(message):
    print(message, file=sys.stderr)
    sys.exit(1)


raw = sys.stdin.buffer.read()
if len(raw) > 10**6:
    fail(f"input has {len(raw)} bytes, more than 10^6")
try:
    data = raw.decode("ascii")
except UnicodeDecodeError:
    fail("input must be plain ASCII")
if "\r" in data or "\t" in data:
    fail("no carriage returns or tabs allowed")
if not data.endswith("\n"):
    fail("the input must end with a newline")
lines = data[:-1].split("\n")
if not re.fullmatch(r"[1-9][0-9]*", lines[0]):
    fail("line 1: m must be a positive integer alone on its line")
m = int(lines[0])
if m > 100000:
    fail(f"m = {m} is outside 1..100000")
NAME = re.compile(r"[a-z]{1,10}")
NUM = re.compile(r"0|-?[1-9][0-9]*")
TEXT = re.compile(r"[A-Za-z0-9.,\-'!?:/]([A-Za-z0-9.,\-'!?: /]*[A-Za-z0-9.,\-'!?:/])?")
count = 0
total_k = 0
queries = 0
for no, line in enumerate(lines[1:], 2):
    if line.strip(" ") == "":
        continue
    count += 1
    if line != line.strip(" "):
        fail(f"line {no}: a command line must not start or end with a space")
    cmd, _, rest = line.partition(" ")
    if cmd == "note":
        name, _, text = rest.partition(" ")
        if not NAME.fullmatch(name):
            fail(f"line {no}: bad name {name!r}")
        if not 1 <= len(text) <= 100 or not TEXT.fullmatch(text):
            fail(f"line {no}: the note text must be 1..100 allowed characters")
    elif cmd in ("sum", "max", "show"):
        queries += 1
        if not NAME.fullmatch(rest):
            fail(f"line {no}: bad name {rest!r}")
    elif cmd == "add":
        parts = rest.split(" ")
        if len(parts) < 2 or not NAME.fullmatch(parts[0]) or not re.fullmatch(r"0|[1-9][0-9]*", parts[1]):
            fail(f"line {no}: add needs a name and a count k")
        k = int(parts[1])
        if len(parts) != 2 + k:
            fail(f"line {no}: add says k = {k} but holds {len(parts) - 2} numbers")
        total_k += k
        for s in parts[2:]:
            if not NUM.fullmatch(s) or not -10**9 <= int(s) <= 10**9:
                fail(f"line {no}: bad number {s!r}")
    else:
        fail(f"line {no}: unknown command {cmd!r}")
if count != m:
    fail(f"expected {m} command lines, got {count}")
if total_k > 200000:
    fail(f"the add lines hold {total_k} numbers, more than 2 * 10^5")
if queries == 0:
    fail("there must be at least 1 sum, max or show command")
