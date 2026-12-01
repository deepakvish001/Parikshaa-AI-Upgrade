import sys

# SLOW (correct answers, too slow): keeps the path as a list of names and, on every cd, copies the
# whole list so that 'cd -' can go back. Each copy costs O(depth): with a path 40000 folders deep and
# 100000 short moves, that is about 4 * 10^9 names copied.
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
    new = [] if path.startswith("/") else [x for x in cur]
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
