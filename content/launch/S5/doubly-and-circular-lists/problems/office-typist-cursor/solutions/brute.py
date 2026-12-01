import sys

# Brute force: the text is a Python list and the cursor is an index (the number of
# letters left of it). insert and pop shift the letters on the right, O(length) each.
data = sys.stdin.read().split()
n = int(data[0])
text = []
c = 0
pos = 1
for _ in range(n):
    cmd = data[pos]
    pos += 1
    if cmd == "I":
        text.insert(c, data[pos])
        pos += 1
        c += 1
    elif cmd == "B":
        if c > 0:
            text.pop(c - 1)
            c -= 1
    elif cmd == "L":
        if c > 0:
            c -= 1
    else:
        if c < len(text):
            c += 1
print("".join(text) if text else "EMPTY")
