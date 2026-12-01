# Builds the line one character at a time, quote marks included.
import sys

name = sys.stdin.read().split()[0]
out = []
for ch in name:
    out.append(ch)
for ch in " said ":
    out.append(ch)
out.append(chr(34))            # chr(34) is the double quote character
for ch in "We will win":
    out.append(ch)
out.append(chr(34))
sys.stdout.write("".join(out) + "\n")
