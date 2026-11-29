import sys

# Brute force: walk every character, find the two spaces by hand, and change the case
# one letter at a time with character codes.
lines = sys.stdin.read().split("\n")
n = int(lines[0])
out = []
for k in range(n):
    line = lines[1 + k]
    s1 = line.index(" ")
    s2 = line.index(" ", s1 + 1)
    first, last, city = line[:s1], line[s1 + 1:s2], line[s2 + 1:]
    card = ""
    for ch in last:
        card += chr(ord(ch) - 32) if "a" <= ch <= "z" else ch
    card += ", "
    for i, ch in enumerate(first):
        if i == 0:
            card += chr(ord(ch) - 32) if "a" <= ch <= "z" else ch
        else:
            card += chr(ord(ch) + 32) if "A" <= ch <= "Z" else ch
    card += " (" + city + ")"
    out.append(card)
print("\n".join(out))
