# Reads the line as plain text and builds the board one character at a time.
import sys

line_in = sys.stdin.readline().strip()
space_at = line_in.index(" ")
train_text = line_in[:space_at]
platform_text = line_in[space_at + 1:]
out = []
for ch in train_text:
    out.append(ch)
for ch in " Express arrives on platform ":
    out.append(ch)
for ch in platform_text:
    out.append(ch)
out.append(".")
sys.stdout.write("".join(out) + "\n")
