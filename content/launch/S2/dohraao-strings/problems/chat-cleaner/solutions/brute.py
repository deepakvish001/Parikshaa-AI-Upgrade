import sys

# Brute force: replace two spaces by one again and again until no double space is left,
# then lowercase every capital letter.
s = sys.stdin.readline().rstrip("\n")
while "  " in s:
    s = s.replace("  ", " ")
print("".join(chr(ord(c) + 32) if "A" <= c <= "Z" else c for c in s))
