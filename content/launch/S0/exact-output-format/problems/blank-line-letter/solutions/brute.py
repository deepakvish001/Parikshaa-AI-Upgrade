# Keeps the 5 lines in a list (an empty string is a blank line), then writes each line and a newline.
import sys

name = sys.stdin.read().split()[0]
lines = []
lines.append("Dear " + name + ",")
lines.append("")
lines.append("Your result is ready.")
lines.append("")
lines.append("Principal")
for line in lines:
    sys.stdout.write(line)
    sys.stdout.write("\n")
