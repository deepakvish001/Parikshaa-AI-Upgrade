# Builds both lines one character at a time, the slow and careful way.
import sys

first, surname = sys.stdin.read().split()[:2]
out = []
for ch in surname:
    out.append(ch)
out.append(",")
out.append(" ")
for ch in first:
    out.append(ch)
out.append("\n")
for ch in first:
    out.append(ch)
out.append(" ")
for ch in surname:
    out.append(ch)
out.append("\n")
sys.stdout.write("".join(out))
