import sys

# Bug: treats a name as 1 word. split() cuts the line at the spaces and only the first word is
# kept, so "Asha Rao" becomes "Asha": the groups use first names and the full names are lost.
lines = sys.stdin.read().split("\n")
n = int(lines[0])
groups = {}
for i in range(1, n + 1):
    name = lines[i].split()[0]
    surname = name.split(" ")[-1]
    groups.setdefault(surname, []).append(name)
out = []
for surname in sorted(groups):
    out.append(f"{surname} {len(groups[surname])}")
    out.extend(groups[surname])
sys.stdout.write("\n".join(out) + "\n")
