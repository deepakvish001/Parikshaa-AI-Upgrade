import sys

lines = sys.stdin.read().split("\n")
home, old, new = lines[0], lines[1], lines[2]
for s in lines[4:4 + int(lines[3])]:
    out = ""
    i = 0
    while i < len(s):
        if s[i:i + len(old)] == old:
            out += new
            i += len(old)
        else:
            out += s[i]
            i += 1
    last = max(i for i, ch in enumerate(out) if ch == "-")
    city = ""
    for ch in out:
        if ch == ",":
            break
        city += ch
    order = "SAME" if city == home else ("BEFORE" if city < home else "AFTER")
    print(out + "|" + str(int(out[last + 1:])) + "|" + order)
