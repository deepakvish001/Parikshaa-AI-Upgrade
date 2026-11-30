# Keeps the token as text (never turns it into a number) and builds the call one character at a time.
import sys

token_text = sys.stdin.read().split()[0]
out = []
for ch in "Token ":
    out.append(ch)
for ch in token_text:
    out.append(ch)
for ch in ", please come to counter 1.":
    out.append(ch)
sys.stdout.write("".join(out) + "\n")
