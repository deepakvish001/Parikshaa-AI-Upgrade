import re
import sys


def fail(message):
    print(message, file=sys.stderr)
    sys.exit(1)


raw = sys.stdin.read()
if len(raw) > 900 * 1024:
    fail("input over 900 KB")
lines = raw.split("\n")
if lines and lines[-1] == "":
    lines.pop()
if not lines:
    fail("empty input")
q = int(lines[0])
if not 1 <= q <= 100000:
    fail(f"q = {q} is outside 1..100000")
if len(lines) != q + 1:
    fail(f"expected {q + 1} lines, got {len(lines)}")
NAME = re.compile(r"[a-z0-9]{1,10}")
# Replay the commands with frames to measure the printed length of every pwd.
plen = [1]  # printed length of the path of each frame; the root prints "/"
parent = [0]
cur = prev = 0
printed = 0
pwds = 0
for i in range(1, q + 1):
    line = lines[i]
    if line == "pwd":
        printed += plen[cur]
        pwds += 1
        continue
    if not line.startswith("cd ") or len(line) < 4:
        fail(f"line {i + 1}: expected 'pwd' or 'cd <path>'")
    path = line[3:]
    if path == "-":
        cur, prev = prev, cur
        continue
    if path != "/":
        body = path[1:] if path.startswith("/") else path
        parts = body.split("/")
        for part in parts:
            if part not in (".", "..") and not NAME.fullmatch(part):
                fail(f"line {i + 1}: bad folder name {part!r}")
    node = 0 if path.startswith("/") else cur
    for part in path.split("/"):
        if part in ("", "."):
            continue
        if part == "..":
            node = parent[node]
        else:
            plen.append((0 if node == 0 else plen[node]) + 1 + len(part))
            parent.append(node)
            node = len(parent) - 1
    prev, cur = cur, node
if pwds == 0:
    fail("no pwd command")
if printed > 500000:
    fail(f"pwd prints {printed} characters in all, more than 500000")
