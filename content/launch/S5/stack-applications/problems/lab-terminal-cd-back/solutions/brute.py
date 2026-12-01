import sys

# Brute force: keep the current directory as a list of names (a stack) and copy it into prev on
# every cd. Simple and clearly right, but each cd costs O(depth) for the copy.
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
            if new:
                new.pop()
        else:
            new.append(part)
    prev, cur = cur, new
print("\n".join(out))
