# Treats the number as text and simply drops a leading minus sign.
import sys

text = sys.stdin.read().split()[0]
if text.startswith("-"):
    text = text[1:]
print(int(text))
