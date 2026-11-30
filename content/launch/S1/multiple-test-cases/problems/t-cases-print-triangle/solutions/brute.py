# Builds every triangle as one block of text with string repetition, then joins the blocks with an empty line.
import sys

data = sys.stdin.read().split()
t = int(data[0])
blocks = []
for tc in range(1, t + 1):
    n = int(data[tc])
    blocks.append("\n".join("*" * i for i in range(1, n + 1)))
print("\n\n".join(blocks))
