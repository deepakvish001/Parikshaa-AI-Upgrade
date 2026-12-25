import sys


def blank(line, i):
    j = i + 1
    while j < len(line) and "a" <= line[j] <= "z":
        j += 1
    if j == i + 1 or j == len(line):
        return None
    name = line[i + 1:j]
    if line[j] == "}":
        return name, None, j + 1
    if line[j] != ":":
        return None
    k = j + 1
    while k < len(line) and line[k] not in "{}":
        k += 1
    if k < len(line) and line[k] == "}":
        return name, line[j + 1:k], k + 1
    return None


def fill(line, values):
    out = []
    missing = 0
    i = 0
    while i < len(line):
        found = blank(line, i) if line[i] == "{" else None
        if found is None:
            out.append(line[i])
            i += 1
            continue
        name, default, end = found
        if name in values:
            out.append(values[name])
        elif default is not None:
            out.append(default)
        else:
            out.append(line[i:end])
            missing += 1
        i = end
    return "".join(out), missing


data = sys.stdin.read().split("\n")
k, n = map(int, data[0].split())
data += [""] * (k + n + 1)
values = dict(data[1 + i].split("=", 1) for i in range(k))
total = 0
for i in range(n):
    new, missing = fill(data[1 + k + i], values)
    total += missing
    print(f"[{new}]")
print(f"missing={total}")
