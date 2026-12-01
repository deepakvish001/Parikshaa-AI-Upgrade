import sys

# WRONG: keeps the path as a list of names and pops it for every "..", without checking that the
# list is empty. ".." at the root raises IndexError instead of staying at the root.
data = sys.stdin.read().split("\n")
q = int(data[0])
cur, prev = [], []
out = []
for i in range(1, q + 1):
    line = data[i]
    if line == "pwd":
        out.append("/" + "/".join(cur))
        continue
    path = line[3:]
    if path == "-":
        cur, prev = prev, cur
        continue
    new = [] if path.startswith("/") else list(cur)
    for part in path.split("/"):
        if part in ("", "."):
            continue
        if part == "..":
            new.pop()  # BUG: crashes on an empty path
        else:
            new.append(part)
    prev, cur = cur, new
print("\n".join(out))
