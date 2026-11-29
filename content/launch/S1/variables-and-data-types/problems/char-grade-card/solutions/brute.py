# The slow, careful way: build the line one character at a time.
import sys

data = sys.stdin.read().split()
name, grade = data[0], data[1]
out = []
for ch in name:
    out.append(ch)
for ch in " got grade ":
    out.append(ch)
out.append(grade[0])
sys.stdout.write("".join(out) + "\n")
