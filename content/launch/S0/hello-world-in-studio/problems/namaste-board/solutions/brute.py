# Builds the greeting one character at a time, the slow and careful way.
import sys

name = sys.stdin.read().split()[0]
out = []
for ch in "Namaste, ":
    out.append(ch)
for ch in name:
    out.append(ch)
out.append("!")
sys.stdout.write("".join(out) + "\n")
