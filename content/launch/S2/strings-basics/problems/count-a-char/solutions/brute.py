import sys

# Brute force: cut out every substring of length 1 with a slice and compare it with c.
lines = sys.stdin.read().split("\n")
text = lines[0]
c = lines[1].strip()
count = 0
for i in range(len(text)):
    if text[i:i + 1] == c:
        count += 1
print(count)
