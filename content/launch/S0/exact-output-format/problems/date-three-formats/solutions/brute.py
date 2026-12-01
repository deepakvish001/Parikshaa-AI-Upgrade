# Builds each line one character at a time, once for every separator.
import sys

data = sys.stdin.read().split()
d, m, y = int(data[0]), int(data[1]), int(data[2])
out = []
for sep in ["/", "-", "."]:
    line = ""
    for piece in [str(d), sep, str(m), sep, str(y)]:
        for ch in piece:
            line += ch
    out.append(line)
sys.stdout.write("\n".join(out) + "\n")
