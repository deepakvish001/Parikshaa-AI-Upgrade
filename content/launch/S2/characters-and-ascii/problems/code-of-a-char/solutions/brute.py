import sys

# Brute force: look the letter up in a written-out alphabet instead of using arithmetic.
ALPHABET = "abcdefghijklmnopqrstuvwxyz"
data = sys.stdin.read().split()
t = int(data[0])
out = []
for k in range(t):
    c = data[1 + k]
    pos = ALPHABET.find(c.lower()) + 1
    out.append(str(ord(c)) + " " + (str(pos) if pos > 0 else "-"))
print("\n".join(out))
