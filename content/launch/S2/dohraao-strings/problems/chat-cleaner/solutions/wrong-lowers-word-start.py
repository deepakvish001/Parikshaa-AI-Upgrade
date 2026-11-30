import sys

# Wrong: makes only the first letter of each word small (like title case turned around),
# so "CLASS" becomes "cLASS" instead of "class".
line = sys.stdin.readline().rstrip("\n")
pieces = []
for w in line.split():
    first = w[0]
    if "A" <= first <= "Z":
        first = chr(ord(first) + 32)
    pieces.append(first + w[1:])
print(" ".join(pieces))
