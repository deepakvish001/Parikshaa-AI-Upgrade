import sys

# Brute force: build the cleaned copy (letters and digits only, all small), then compare it with its reverse.
lines = sys.stdin.read().split("\n")
t = int(lines[0])
out = []
for k in range(t):
    clean = "".join(ch.lower() for ch in lines[1 + k].rstrip("\r") if ch.isascii() and ch.isalnum())
    out.append("YES" if clean == clean[::-1] else "NO")
print("\n".join(out))
